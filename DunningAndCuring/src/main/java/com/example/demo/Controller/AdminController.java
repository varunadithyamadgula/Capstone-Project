package com.example.demo.Controller;

import com.example.demo.Model.Admin;
import com.example.demo.Repo.AdminRepository;
import com.example.demo.Service.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/auth/admin")
@CrossOrigin(origins = "http://localhost:5173")
public class AdminController {

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private JwtUtil jwtUtil;

    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    @PostMapping("/register")
    public ResponseEntity<String> register(@RequestBody Admin admin) {
        if (adminRepository.findByEmail(admin.getEmail()) != null) {
            return ResponseEntity.status(400).body("Email already exists");
        }
        admin.setPassword(passwordEncoder.encode(admin.getPassword()));
        adminRepository.save(admin);
        return ResponseEntity.ok("Admin registration successful!");
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestParam String username, @RequestParam String password) {
        try {
            Admin admin = adminRepository.findByUsername(username);
            if (admin == null) {
                return ResponseEntity.status(401).body("Invalid credentials");
            }
            if (passwordEncoder.matches(password, admin.getPassword())) {
                String token = jwtUtil.generateToken(username);
                Map<String, Object> response = new HashMap<>();
                response.put("token", token);
                response.put("username", admin.getUsername());
                response.put("role", "ADMIN");
                response.put("email", admin.getEmail());
                return ResponseEntity.ok(response);
            } else {
                return ResponseEntity.status(401).body("Invalid credentials");
            }
        } catch (Exception e) {
            e.printStackTrace(); 
            return ResponseEntity.status(500).body("Internal Server Error: " + e.getMessage());
        }
    }
}