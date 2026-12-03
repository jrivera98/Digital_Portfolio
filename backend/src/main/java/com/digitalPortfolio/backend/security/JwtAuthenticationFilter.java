package com.digitalPortfolio.backend.security;

import java.io.IOException;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.web.filter.OncePerRequestFilter;

import com.digitalPortfolio.backend.services.AuthService;
import com.digitalPortfolio.backend.services.JwtUtilsService;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

// @Component
public class JwtAuthenticationFilter extends OncePerRequestFilter
{
    // @Value("${app.storage.admin-auth-json-path}")
    // private String adminAuthJsonPath;
    
    private final JwtUtilsService jwtUtils;
    private final AuthService adminDetailService;

    public JwtAuthenticationFilter(JwtUtilsService jwtUtils,AuthService adminDetailService) 
    {
        this.jwtUtils = jwtUtils;
        this.adminDetailService = adminDetailService;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain) throws ServletException, IOException 
    {
        //extract Authorization Header
        String authHeader = request.getHeader("Authorization");
        String token = null;
        String email = null;

        //check if the header contains a Bearer Token
        if (authHeader != null && authHeader.startsWith("Bearer"))
        {
            token = authHeader.substring(7);

            try 
            {
                email = jwtUtils.getEmailFromToken(token);
            } 
            catch (Exception e) 
            {
                logger.error("Failed to parse email from token: " + e.getMessage());
            }
        }

        //if a valid email is found and user is not already authenticated in this request thread
        if (email != null && SecurityContextHolder.getContext().getAuthentication() == null) 
        {
            //UserDetails adminDetails = this.userDetailsService.loadUserByUsername(email);
            // LoginRequest adminDetails = adminJsonFileService.findOneByField(this.adminAuthJsonPath, new TypeReference<List<LoginRequest>>(){}, "email",email).orElseThrow(() -> new RuntimeException("Invalid email or password1"));

            UserDetails adminDetails = adminDetailService.loadUserByUsername(email);

            //validate token signature and expiration
            if (jwtUtils.validateToken(token)) 
            {
                UsernamePasswordAuthenticationToken authentication = new UsernamePasswordAuthenticationToken(
                        adminDetails, null, adminDetails.getAuthorities());
                
                authentication.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                
                // 5. Lock authentication into context for the remainder of this HTTP request life cycle
                SecurityContextHolder.getContext().setAuthentication(authentication);
            }
        }

        // Pass control to the next filter in the chain
        filterChain.doFilter(request, response);
    }

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) 
    {
        String path = request.getServletPath();
        String method = request.getMethod();
        boolean isGet = method.equalsIgnoreCase("GET");
        boolean isHead = method.equalsIgnoreCase("HEAD");

        return method.equalsIgnoreCase("OPTIONS")
            || (method.equalsIgnoreCase("POST") && path.equals("/api/auth/login"))
            || (isGet && path.startsWith("/api/personal-info/"))
            || (isGet && path.startsWith("/api/projects"))
            || (isGet && path.startsWith("/api/experience/"))
            || (method.equalsIgnoreCase("POST") && path.startsWith("/api/submit-form/"))
            || ((isGet || isHead) && (
                path.startsWith("/images/")
                || path.startsWith("/videos/")
                || path.startsWith("/documents/")
            ));
    }

}
