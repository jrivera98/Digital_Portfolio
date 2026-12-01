package com.digitalPortfolio.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class BackendApplication 
{

	public static void main(String[] args) 
	{
		SpringApplication.run(BackendApplication.class, args);

		// Admin adminUser = new Admin();
		// adminUser.setId("admin1");
		// adminUser.setEmail("test123@gmail.com");
        // String encodedPassword = passwordEncoder.encode("sssssss2");
		// adminUser.setPassword(encodedPassword);


		System.out.println("Hello world");
	}

}
