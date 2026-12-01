package com.digitalPortfolio.backend.models;

import lombok.Data;

@Data
public class Admin 
{
    private String id;
    private String email;
    private String password; // This will hold the encrypted string
}
