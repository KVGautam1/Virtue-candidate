package com.virtuehire.controller;

import com.virtuehire.model.AssessmentResult;
import com.virtuehire.model.Candidate;
import com.virtuehire.service.AssessmentResultService;
import com.virtuehire.service.CandidateService;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import jakarta.servlet.http.HttpSession;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.*;

@RestController
@RequestMapping("/api/candidates")
public class CandidateRestController {

    private final CandidateService candidateService;
    private final AssessmentResultService assessmentResultService;
    private final Path uploadDir;

    public CandidateRestController(CandidateService candidateService,
            AssessmentResultService assessmentResultService,
            @Value("${file.upload-dir}") String uploadDirPath) {
        this.candidateService = candidateService;
        this.assessmentResultService = assessmentResultService;
        this.uploadDir = Paths.get(uploadDirPath);
    }

    // ---------------------------
    // Candidate Registration
    // ---------------------------
    @PostMapping(value = "/register", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> register(@ModelAttribute Candidate candidate,
            @RequestParam("resumeFile") MultipartFile resumeFile,
            @RequestParam("profilePicFile") MultipartFile profilePicFile) throws IOException {

        if (!Files.exists(uploadDir))
            Files.createDirectories(uploadDir);

        if (!resumeFile.isEmpty()) {
            String resumeFileName = System.currentTimeMillis() + "_" + resumeFile.getOriginalFilename();
            Path resumePath = uploadDir.resolve(resumeFileName);
            resumeFile.transferTo(resumePath.toFile());
            candidate.setResumePath(resumeFileName);
        }

        if (!profilePicFile.isEmpty()) {
            String profileFileName = System.currentTimeMillis() + "_" + profilePicFile.getOriginalFilename();
            Path profilePath = uploadDir.resolve(profileFileName);
            profilePicFile.transferTo(profilePath.toFile());
            candidate.setProfilePic(profileFileName);
        }

        candidateService.save(candidate);

        return ResponseEntity.ok(Map.of(
                "message", "Candidate registered successfully!",
                "candidate", candidate));
    }

    // ---------------------------
    // Serve uploaded files
    // ---------------------------
    @GetMapping("/file/{filename}")
    public ResponseEntity<Resource> serveFile(@PathVariable String filename) throws IOException {
        Path path = uploadDir.resolve(filename).normalize();
        Resource resource = new UrlResource(path.toUri());
        if (!resource.exists())
            return ResponseEntity.notFound().build();
        String contentType = Files.probeContentType(path);
        if (contentType == null)
            contentType = "application/octet-stream";
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + resource.getFilename() + "\"")
                .header(HttpHeaders.CONTENT_TYPE, contentType)
                .body(resource);
    }

    // ---------------------------
    // Candidate Login
    // ---------------------------
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestParam String email,
            @RequestParam String password,
            HttpSession session) {

        Candidate candidate = candidateService.login(email, password);
        if (candidate != null) {
            session.setAttribute("candidate", candidate);

            // Load assessment results by subject
            List<AssessmentResult> results = assessmentResultService.getCandidateResults(candidate.getId());

            Map<String, Map<Integer, Boolean>> subjectLevelResults = new HashMap<>();
            Map<String, List<Integer>> subjectAttemptedLevels = new HashMap<>();

            // Process results per subject
            for (AssessmentResult r : results) {
                subjectLevelResults.putIfAbsent(r.getSubject(), new HashMap<>());
                subjectLevelResults.get(r.getSubject()).put(r.getLevel(), r.getScore() >= 50);

                subjectAttemptedLevels.putIfAbsent(r.getSubject(), new ArrayList<>());
                subjectAttemptedLevels.get(r.getSubject()).add(r.getLevel());
            }

            return ResponseEntity.ok(Map.of(
                    "message", "Login successful",
                    "candidate", candidate,
                    "results", results,
                    "subjectLevelResults", subjectLevelResults,
                    "subjectAttemptedLevels", subjectAttemptedLevels));
        } else {
            return ResponseEntity.status(401).body(Map.of("error", "Invalid credentials"));
        }
    }

    // ---------------------------
    // Recommended & All Courses
    // ---------------------------
    @GetMapping("/recommended-courses")
    public ResponseEntity<?> getRecommendedCourses(HttpSession session) {
        Candidate candidate = (Candidate) session.getAttribute("candidate");
        if (candidate == null)
            return ResponseEntity.status(401).body(Map.of("error", "Not logged in"));

        String skillsStr = candidate.getSkills(); // e.g., "C,Java"
        List<String> recommendedCourses = new ArrayList<>();
        if (skillsStr != null && !skillsStr.isBlank()) {
            recommendedCourses = Arrays.asList(skillsStr.split(","));
        }

        List<String> allCourses = Arrays.asList("C", "C++", "Java", "Python", "SQL", "JavaScript", "React", "Node.js");

        return ResponseEntity.ok(Map.of(
                "recommended", recommendedCourses,
                "allCourses", allCourses));
    }

    // ---------------------------
    // Logout
    // ---------------------------
    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpSession session) {
        session.invalidate();
        return ResponseEntity.ok(Map.of("message", "Logged out successfully"));
    }

    // ---------------------------
    // Forgot Password
    // ---------------------------
    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgotPassword(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        candidateService.sendResetMail(email);
        return ResponseEntity.ok(Map.of("message", "Reset email sent successfully!"));
    }

    // ---------------------------
    // Reset Password
    // ---------------------------
    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        String code = request.get("code");
        String newPassword = request.get("newPassword");
        candidateService.resetPassword(email, code, newPassword);
        return ResponseEntity.ok(Map.of("message", "Password reset successful!"));
    }

    // ---------------------------
    // Get Candidate Results by Subject
    // ---------------------------
    @GetMapping("/results/{subject}")
    public ResponseEntity<?> getCandidateResultsBySubject(@PathVariable String subject, HttpSession session) {
        Candidate candidate = (Candidate) session.getAttribute("candidate");
        if (candidate == null) {
            return ResponseEntity.status(401).body(Map.of("error", "Not logged in"));
        }

        try {
            List<AssessmentResult> results = assessmentResultService.getCandidateResults(candidate.getId(), subject);
            return ResponseEntity.ok(results);
        } catch (Exception e) {
            return ResponseEntity.status(500).body(Map.of("error", "Failed to fetch results for subject"));
        }
    }

    // ---------------------------
    // Get All Candidate Results
    // ---------------------------
    @GetMapping("/results")
    public ResponseEntity<?> getCandidateResults(HttpSession session) {
        Candidate candidate = (Candidate) session.getAttribute("candidate");
        if (candidate == null) {
            return ResponseEntity.status(401).body(Map.of("error", "Not logged in"));
        }

        try {
            List<AssessmentResult> results = assessmentResultService.getCandidateResults(candidate.getId());
            return ResponseEntity.ok(results);
        } catch (Exception e) {
            return ResponseEntity.status(500).body(Map.of("error", "Failed to fetch results"));
        }
    }

    // ---------------------------
    // NEW: Get Cumulative Results with Badges
    // ---------------------------
    @GetMapping("/{id}/cumulative-results")
    public ResponseEntity<?> getCumulativeResults(@PathVariable Long id) {
        try {
            List<Map<String, Object>> results = assessmentResultService.getCandidateCumulativeResults(id);
            return ResponseEntity.ok(results);
        } catch (Exception e) {
            return ResponseEntity.status(500)
                    .body(Map.of("error", "Failed to fetch cumulative results"));
        }
    }
}
