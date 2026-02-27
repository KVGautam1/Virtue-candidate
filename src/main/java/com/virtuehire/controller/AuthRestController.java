package com.virtuehire.controller;

import com.virtuehire.model.Candidate;
import com.virtuehire.model.Hr;
import com.virtuehire.service.CandidateService;
import com.virtuehire.service.HrService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.HttpSession;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
public class AuthRestController {

    private final CandidateService candidateService;
    private final HrService hrService;

    public AuthRestController(CandidateService candidateService,
                              HrService hrService) {
        this.candidateService = candidateService;
        this.hrService = hrService;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> request,
                                   HttpSession session) {

        String email = request.get("email");
        String password = request.get("password");
        String role = request.get("role");

        if (email == null || password == null || role == null) {
            return ResponseEntity.status(400).body(Map.of("error", "Email, password, and role are required"));
        }

        switch (role.toUpperCase()) {

            case "CANDIDATE":
                Candidate candidate = candidateService.login(email, password);
                if (candidate != null) {
                    session.setAttribute("user", candidate);
                    session.setAttribute("role", "CANDIDATE");
                    return ResponseEntity.ok(Map.of(
                            "message", "Candidate login successful",
                            "role", "CANDIDATE",
                            "user", candidate
                    ));
                }
                return ResponseEntity.status(401).body(Map.of("error", "Invalid Candidate credentials"));

            case "HR":
                Hr hr = hrService.login(email, password);
                if (hr != null) {
                    session.setAttribute("user", hr);
                    session.setAttribute("role", "HR");
                    return ResponseEntity.ok(Map.of(
                            "message", "HR login successful",
                            "role", "HR",
                            "user", hr
                    ));
                }
                return ResponseEntity.status(401).body(Map.of("error", "Invalid HR credentials"));

            case "ADMIN":
                if ("admin@virtuehire.com".equalsIgnoreCase(email.trim())
                    && "admin123".equals(password.trim())) {
                    session.setAttribute("role", "ADMIN");
                    return ResponseEntity.ok(Map.of(
                            "message", "Admin login successful",
                            "role", "ADMIN",
                            "user", Map.of("email", email.trim())
                    ));
                }
                return ResponseEntity.status(401).body(Map.of("error", "Invalid Admin credentials"));

            default:
                return ResponseEntity.status(400).body(Map.of("error", "Unknown role"));
        }
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpSession session) {
        session.invalidate();
        return ResponseEntity.ok(Map.of("message", "Logged out successfully"));
    }
}
