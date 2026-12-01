package com.digitalPortfolio.backend.services;

// import java.io.InputStream;
import java.util.List;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.digitalPortfolio.backend.dto.LoginRequest;
import com.digitalPortfolio.backend.models.Admin;
import com.fasterxml.jackson.core.type.TypeReference;


@Service
public class AuthService implements UserDetailsService
{
    @Value("${app.storage.admin-auth-json-path}")
    private String adminAuthJsonPath;
    
    // private final ObjectMapper objectMapper;
    
    private final PasswordEncoder passwordEncoder;
    private final JwtUtilsService jwtUtilsService;
    private final JsonFileStorageService adminJsonFileService;

    public AuthService(PasswordEncoder passwordEncoder,JwtUtilsService jwtUtilsService,JsonFileStorageService adminJsonFileService)
    {
        // this.authenticationManager = authenticationManager;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtilsService = jwtUtilsService;
        this.adminJsonFileService = adminJsonFileService;
        // this.objectMapper =  new ObjectMapper();
    }

    public String login(LoginRequest loginRequest) 
    {
        try
        {
            // //authenticate using Spring Security
            // Authentication authentication = authenticationManager.authenticate(
            //     new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
            // );
            
            // Admin adminUser = this.findByEmail(loginRequest.getEmail()).orElseThrow(() -> new RuntimeException("Invalid email or password"));
            LoginRequest cred = adminJsonFileService.findOneByField(this.adminAuthJsonPath, new TypeReference<List<LoginRequest >>(){}, "email", loginRequest.getEmail()).orElseThrow(() -> new RuntimeException("Invalid email or password1"));

            if (!passwordEncoder.matches(loginRequest.getPassword(), cred.getPassword())) 
            {
                throw new RuntimeException("Invalid email or password2");
            }

            //Generate and return a JWT or session token here
            return jwtUtilsService.generateToken(loginRequest.getEmail());//"Generated_Token_Here";
        }
        catch(RuntimeException e)
        {
            return "Login Failed"+ e.getMessage();
        }
        
    }

    public String updateAdmin(LoginRequest request) 
    {
        try
        {
            //encrypt password before saving to database
            String encodedPassword = passwordEncoder.encode(request.getPassword());
            Admin adminUser = new Admin();
            // adminUser.setId(request.getId());
            adminUser.setEmail(request.getEmail());
            adminUser.setPassword(encodedPassword);

            //add to authService
            return adminJsonFileService.updateAdmin(adminUser);
        }
        catch(Exception e)
        {
            return "Failed to update info: "+ e.getMessage();
        }
    }

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException 
    {
        try 
        {
            // InputStream inputStream = new ClassPathResource("users.json").getInputStream();
            // List<JsonUser> users = objectMapper.readValue(inputStream, new TypeReference<List<JsonUser>>() {});

            // //find the user matching the provided email
            // JsonUser foundUser = users.stream()
            //         .filter(user -> user.getEmail().equalsIgnoreCase(email))
            //         .findFirst()
            //         .orElseThrow(() -> new UsernameNotFoundException("User not found with email: " + email));
            LoginRequest adminDetails = adminJsonFileService.findOneByField(this.adminAuthJsonPath, new TypeReference<List<LoginRequest>>(){}, "email",email).orElseThrow(() -> new RuntimeException("Invalid email or password3"));

            //convert your file model into Spring Security's UserDetails wrapper object
            return User.builder()
                    .username(adminDetails.getEmail())
                    .password(adminDetails.getPassword()) // Loaded from JSON hash
                    .roles("admin")       // Injects roles/authorities
                    .build();

        } 
        catch (Exception e) 
        {
            throw new UsernameNotFoundException("Failed to read user data from file data source", e);
        }
    }
}
