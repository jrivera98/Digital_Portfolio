package com.digitalPortfolio.backend.controllers;

// import java.util.List;

import org.springframework.http.ResponseEntity;
// import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.digitalPortfolio.backend.dto.LoginRequest;
import com.digitalPortfolio.backend.dto.LoginResponse;
// import com.digitalPortfolio.backend.models.Admin;
import com.digitalPortfolio.backend.services.AuthService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/auth")
public class AuthController 
{
    private final AuthService authService;

    // @Value("${app.storage.admin-auth-json-path}")
    // private String adminAuthJsonPath;

    public AuthController(AuthService authService) 
    {
        this.authService = authService;
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@Valid @RequestBody LoginRequest loginRequest) 
    {
        String token = authService.login(loginRequest);
        return ResponseEntity.ok(new LoginResponse(token));
    }

    @PostMapping("/update")
    public ResponseEntity<String> updateCred(@Valid @RequestBody LoginRequest updateRequest) 
    {
        String response = authService.updateAdmin(updateRequest);
        return ResponseEntity.ok(response);
    }

    // @GetMapping("/test")
    // public ResponseEntity<List<Admin>> test()
    // {
    //     List<Admin> cred = authService.getLogin();
    //     return ResponseEntity.ok(cred);
    // }

}