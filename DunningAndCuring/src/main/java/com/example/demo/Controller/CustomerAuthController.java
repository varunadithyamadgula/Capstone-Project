package com.example.demo.Controller;

import com.example.demo.Model.Customer;
import com.example.demo.Repo.CustomerRepository;
import com.example.demo.Service.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/auth/customer")
@CrossOrigin(origins = "http://localhost:5173")
public class CustomerAuthController {

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private JwtUtil jwtUtil;

    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    @PostMapping("/register")
    public ResponseEntity<String> register(@RequestBody Customer customer) {
        if (customerRepository.findByEmail(customer.getEmail()) != null) {
            return ResponseEntity.status(400).body("Email already exists");
        }
        customer.setPassword(passwordEncoder.encode(customer.getPassword()));
        customerRepository.save(customer);
        return ResponseEntity.ok("Registration successful!");
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> loginRequest) {
        String email = loginRequest.get("email");
        String password = loginRequest.get("password");

        if (email == null || password == null)
            return ResponseEntity.status(400).body("Email and password required");

        Customer customer = customerRepository.findByEmail(email);
        if (customer == null) {
            return ResponseEntity.status(401).body("Invalid email or password");
        }

        if (passwordEncoder.matches(password, customer.getPassword())) {
            String token = jwtUtil.generateToken(customer.getEmail());
            Map<String, Object> response = new HashMap<>();
            response.put("token", token);
            response.put("role", "CUSTOMER");
            response.put("name", customer.getName());
            response.put("email", customer.getEmail());
            response.put("id", customer.getId()); // ✅ ADDED: Return customer ID
            return ResponseEntity.ok(response);
        } else {
            return ResponseEntity.status(401).body("Invalid email or password");
        }
    }
}