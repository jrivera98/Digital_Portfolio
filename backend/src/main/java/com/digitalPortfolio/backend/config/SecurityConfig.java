package com.digitalPortfolio.backend.config;

import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import com.digitalPortfolio.backend.security.JwtAuthenticationFilter;
import com.digitalPortfolio.backend.services.AuthService;
import com.digitalPortfolio.backend.services.JwtUtilsService;

@Configuration
public class SecurityConfig 
{
    // private final JwtAuthenticationFilter jwtAuthenticationFilter;
    // private final UserDetailsService userDetailsService;
    private final AuthService adminDetailService;
    private final JwtUtilsService jwtUtils;

    
    public SecurityConfig(AuthService adminDetailService,JwtUtilsService jwtUtils) 
    {
        // this.jwtAuthenticationFilter = jwtAuthenticationFilter;
        this.adminDetailService = adminDetailService;
        this.jwtUtils = jwtUtils;

    }

    @Bean
    public JwtAuthenticationFilter jwtAuthenticationFilter() 
    {
        return new JwtAuthenticationFilter(this.jwtUtils, this.adminDetailService);
    }

    // @Bean
    // public PasswordEncoder passwordEncoder() 
    // {
    //     return new BCryptPasswordEncoder();
    // }

    // @Bean
    // public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception
    // {
    //     return config.getAuthenticationManager();
    // }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception 
    {
        http
            .csrf(csrf -> csrf.disable()) // Disabled for stateless/REST demo API use
            // .cors(cors -> cors.disable())
            .cors(Customizer.withDefaults()) //enable CORS, do not disable it
            .formLogin(form -> form.disable())
            .httpBasic(basic -> basic.disable())
            .logout(logout -> logout.disable())

            .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))

            .authorizeHttpRequests(auth -> auth
                // Browser preflight requests
                .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()
                .requestMatchers(HttpMethod.GET, "/images/**", "/videos/**", "/documents/**").permitAll()
                .requestMatchers(HttpMethod.HEAD, "/images/**", "/videos/**", "/documents/**").permitAll()

                //auth endpoints should be public
                .requestMatchers(HttpMethod.POST,"/api/auth/login").permitAll()
                .requestMatchers(HttpMethod.POST,"/api/auth/update").permitAll()

                // Public portfolio data endpoints
                .requestMatchers(HttpMethod.GET, "/api/personal-info/**").permitAll()
                .requestMatchers(HttpMethod.POST, "/api/personal-info/**").permitAll()

                .requestMatchers(HttpMethod.GET, "/api/projects/**").permitAll()
                .requestMatchers(HttpMethod.POST, "/api/projects/**").permitAll()
                .requestMatchers(HttpMethod.PUT, "/api/projects/**").permitAll()

                .requestMatchers(HttpMethod.POST, "/api/files/**").permitAll()
                .requestMatchers(HttpMethod.DELETE, "/api/files/**").permitAll()             

                .requestMatchers(HttpMethod.GET, "/api/experience/**").permitAll()
                .requestMatchers(HttpMethod.PUT, "/api/experience/**").permitAll()
                .requestMatchers(HttpMethod.POST, "/api/experience/**").permitAll()
                .requestMatchers(HttpMethod.DELETE, "/api/experience/**").permitAll()

                // Contact form can also be public
                .requestMatchers(HttpMethod.POST, "/api/submit-form/**").permitAll()

                // Anything admin-related should be protected later
                // .requestMatchers("/api/auth/**").authenticated()
                // .requestMatchers("/api/auth/update").authenticated()

                // For now, block/protect everything else
                .anyRequest().authenticated()
            );
            //Add our custom JWT filter before the standard login filter
            
            http.addFilterBefore(jwtAuthenticationFilter(), UsernamePasswordAuthenticationFilter.class);
        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() 
    {
        CorsConfiguration config = new CorsConfiguration();

        config.setAllowedOrigins(List.of(
            "http://localhost:4200"
        ));

        config.setAllowedMethods(List.of(
            "GET",
            "POST",
            "PUT",
            "PATCH",
            "DELETE",
            "OPTIONS"
        ));

        config.setAllowedHeaders(List.of(
                "Authorization",
                "Content-Type",
                "Accept",
                "Origin",
                "X-Requested-With"
        ));

        config.setExposedHeaders(List.of(
            "Authorization"
        ));

        // Keep false if you are using localStorage/JWT header.
        // Only set true if Angular is sending cookies with withCredentials: true.
        config.setAllowCredentials(false);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);

        return source;
    }

}
