package com.busreservation.controller;

import com.busreservation.dto.JwtResponse;
import com.busreservation.dto.LoginDto;
import com.busreservation.dto.UserRegistrationDto;
import com.busreservation.model.User;
import com.busreservation.security.JwtUtils;
import com.busreservation.security.services.UserDetailsImpl;
import com.busreservation.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    @Autowired
    AuthenticationManager authenticationManager;

    @Autowired
    UserService userService;

    @Autowired
    PasswordEncoder encoder;

    @Autowired
    JwtUtils jwtUtils;

    @PostMapping("/login")
    public ResponseEntity<?> authenticateUser(@RequestBody LoginDto loginRequest) {

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequest.getUsername(), loginRequest.getPassword()));

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = jwtUtils.generateJwtToken(authentication);

        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        String role = userDetails.getAuthorities().stream()
                .findFirst()
                .map(item -> item.getAuthority())
                .orElse("ROLE_USER");

        return ResponseEntity.ok(new JwtResponse(jwt,
                userDetails.getId(),
                userDetails.getUsername(),
                userDetails.getEmail(),
                userDetails.getFullName(),
                role));
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody UserRegistrationDto dto) {
        try {
            if (userService.findByUsername(dto.getUsername()) != null) {
                return ResponseEntity.badRequest().body("Error: Username is already taken!");
            }

            dto.setRole("ROLE_USER");
            User user = userService.registerUser(dto);
            return ResponseEntity.ok(user);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("User registration failed: " + e.getMessage());
        }
    }

    @PostMapping("/admin-register")
    public ResponseEntity<?> registerAdmin(@RequestBody UserRegistrationDto dto) {
        String requiredAdminCode = "SECRET-123";
        if (dto.getAdminCode() == null || !dto.getAdminCode().equals(requiredAdminCode)) {
            return ResponseEntity.status(403).body("Invalid admin verification code");
        }
        dto.setRole("ROLE_ADMIN");
        User admin = userService.registerUser(dto);
        return ResponseEntity.ok(admin);
    }
}