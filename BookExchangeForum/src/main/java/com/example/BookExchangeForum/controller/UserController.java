package com.example.BookExchangeForum.controller;

import com.example.BookExchangeForum.model.User;
import com.example.BookExchangeForum.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    @Autowired
    private UserService userService;

    // ---------------- Register ----------------
    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody User user) {
        System.out.println("[UserController] Register endpoint hit");

        if (userService.findByEmail(user.getEmail()).isPresent()) {
            System.out.println("[UserController] Email already registered: " + user.getEmail());
            return ResponseEntity.badRequest().body("Email is already registered.");
        }

        if (userService.findByUsername(user.getUsername()).isPresent()) {
            System.out.println("[UserController] Username already taken: " + user.getUsername());
            return ResponseEntity.badRequest().body("Username is already taken.");
        }

        User savedUser = userService.registerUser(user);
        System.out.println("[UserController] User registered: " + savedUser.getUsername());
        return ResponseEntity.ok(savedUser);
    }

    // ---------------- Login ----------------
    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody User loginRequest) {
        System.out.println("[UserController] Login endpoint hit: " + loginRequest.getEmail());
        Optional<User> optionalUser = userService.findByEmail(loginRequest.getEmail());

        if (optionalUser.isEmpty()) {
            System.out.println("[UserController] Login failed, email not found: " + loginRequest.getEmail());
            return ResponseEntity.badRequest().body("Invalid email or password.");
        }

        User user = optionalUser.get();

        if (!userService.checkPassword(user, loginRequest.getPassword())) {
            System.out.println("[UserController] Login failed, wrong password for: " + loginRequest.getEmail());
            return ResponseEntity.badRequest().body("Invalid email or password.");
        }

        System.out.println("[UserController] Login successful: " + user.getUsername());
        return ResponseEntity.ok(user);
    }
}