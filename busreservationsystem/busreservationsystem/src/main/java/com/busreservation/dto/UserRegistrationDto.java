package com.busreservation.dto;

import lombok.Data;

@Data
public class UserRegistrationDto {
    private String username;
    private String password;
    private String email;
    private String fullName;
    private String phoneNumber;
    private String adminCode;

    // Add this role field
    private String role;
}
