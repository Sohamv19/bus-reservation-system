package com.busreservation.service;

import com.busreservation.dto.UserRegistrationDto;
import com.busreservation.model.User;

public interface UserService {
    User registerUser(UserRegistrationDto dto);
    User findByUsername(String username);
    boolean checkPassword(String raw, String encoded);

    // --- ADDED THIS METHOD ---
    User findUserByEmail(String email);
}