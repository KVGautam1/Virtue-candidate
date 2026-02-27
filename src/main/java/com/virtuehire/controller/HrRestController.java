package com.virtuehire.controller;

import com.virtuehire.model.Candidate;
import com.virtuehire.model.Hr;
import com.virtuehire.service.CandidateService;
import com.virtuehire.service.HrService;
import jakarta.servlet.http.HttpSession;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.*;

@RestController
@RequestMapping("/api/hrs")
public class HrRestController {

    private final HrService hrService;
    private final CandidateService candidateService;
    private final Path uploadDir;

    public HrRestController(HrService hrService, CandidateService candidateService,
            @Value("${file.upload-dir}") String uploadDirPath) {
        this.hrService = hrService;
        this.candidateService = candidateService;
        this.uploadDir = Paths.get(uploadDirPath);
    }

    // ------------------ REGISTER HR ------------------
    @PostMapping(value = "/register", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> registerHr(
            @ModelAttribute Hr hr,
            @RequestParam("idProof") MultipartFile idProofFile) throws IOException {

        if (!hr.getPassword().equals(hr.getConfirmPassword()))
            return ResponseEntity.badRequest().body(Map.of("error", "Passwords do not match"));

        if (hrService.findByEmail(hr.getEmail()).isPresent())
            return ResponseEntity.badRequest().body(Map.of("error", "Email already registered"));

        if (!Files.exists(uploadDir))
            Files.createDirectories(uploadDir);

        if (idProofFile != null && !idProofFile.isEmpty()) {
            String fileName = System.currentTimeMillis() + "_" + idProofFile.getOriginalFilename();
            Path path = uploadDir.resolve(fileName);
            idProofFile.transferTo(path.toFile());
            hr.setIdProofPath(fileName);
        } else {
            return ResponseEntity.badRequest().body(Map.of("error", "ID proof is required"));
        }

        hrService.save(hr);
        return ResponseEntity.ok(Map.of("message", "Registration successful! Waiting for verification"));
    }

    // ------------------ LOGIN HR ------------------
    @PostMapping("/login")
    public ResponseEntity<?> loginHr(@RequestParam String email,
            @RequestParam String password,
            HttpSession session) {

        Hr hr = hrService.login(email, password);
        if (hr == null)
            return ResponseEntity.status(401).body(Map.of("error", "Invalid email or password"));

        if (!hr.getVerified())
            return ResponseEntity.status(403)
                    .body(Map.of("error", "Your account is not verified yet. Please wait for admin approval."));

        // Store HR in session
        session.setAttribute("hr", hr);

        return ResponseEntity.ok(Map.of(
                "message", "Login successful",
                "hr", hr));
    }

    // ------------------ HR DASHBOARD ------------------
    @GetMapping("/dashboard")
    public ResponseEntity<?> hrDashboard(HttpSession session) {
        Hr hr = (Hr) session.getAttribute("hr");
        if (hr == null)
            return ResponseEntity.status(401).body(Map.of("error", "Not logged in"));

        hr = hrService.findById(hr.getId()).orElse(null);
        session.setAttribute("hr", hr);

        return ResponseEntity.ok(Map.of(
                "hr", hr,
                "planDisplay", hrService.getPlanDisplayName(hr)));
    }

    // ------------------ GET ALL CANDIDATES ------------------
    @GetMapping("/candidates")
    public ResponseEntity<?> getCandidates(HttpSession session) {
        Hr hr = (Hr) session.getAttribute("hr");
        if (hr == null)
            return ResponseEntity.status(401).body(Map.of("error", "Not logged in"));

        List<Candidate> candidates = candidateService.findAll();
        return ResponseEntity.ok(Map.of(
                "hr", hr,
                "candidates", candidates));
    }

    // ------------------ VIEW SINGLE CANDIDATE ------------------
    @GetMapping("/candidates/{candidateId}")
    public ResponseEntity<?> viewCandidate(@PathVariable Long candidateId, HttpSession session) {
        Hr hr = (Hr) session.getAttribute("hr");
        if (hr == null)
            return ResponseEntity.status(401).body(Map.of("error", "Not logged in"));

        if (!hrService.canViewCandidateDetails(hr)) {
            session.setAttribute("pendingCandidateId", candidateId);
            return ResponseEntity.status(403).body(Map.of(
                    "error", "Active plan required",
                    "redirectTo", "/payments/plans"));
        }

        hrService.consumeView(hr);
        session.setAttribute("hr", hr);

        Candidate candidate = candidateService.findById(candidateId).orElse(null);
        if (candidate == null)
            return ResponseEntity.status(404).body(Map.of("error", "Candidate not found"));

        return ResponseEntity.ok(Map.of(
                "candidate", candidate,
                "canView", true));
    }

    // ------------------ DOWNLOAD RESUME ------------------
    @GetMapping("/candidates/{candidateId}/resume")
    public ResponseEntity<Resource> downloadResume(@PathVariable Long candidateId, HttpSession session) {
        Hr hr = (Hr) session.getAttribute("hr");
        if (hr == null || !hrService.canViewCandidateDetails(hr))
            return ResponseEntity.status(401).build();

        Candidate candidate = candidateService.findById(candidateId).orElse(null);
        if (candidate == null || candidate.getResumePath() == null)
            return ResponseEntity.notFound().build();

        try {
            Path filePath = uploadDir.resolve(candidate.getResumePath()).normalize();
            Resource resource = new UrlResource(filePath.toUri());
            if (!resource.exists())
                return ResponseEntity.notFound().build();

            hrService.consumeView(hr);
            session.setAttribute("hr", hr);

            return ResponseEntity.ok()
                    .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + resource.getFilename() + "\"")
                    .body(resource);

        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    // ------------------ SEARCH / FILTER CANDIDATES ------------------
    @GetMapping("/candidates/search")
    public ResponseEntity<?> searchCandidates(
            @RequestParam(required = false) String skills,
            @RequestParam(required = false) String experienceLevel,
            @RequestParam(required = false) Integer minScore,
            HttpSession session) {

        Hr hr = (Hr) session.getAttribute("hr");
        if (hr == null) {
            return ResponseEntity.status(401).body(Map.of("error", "Not logged in"));
        }

        // Call CandidateService to get filtered candidates
        List<Candidate> candidates = candidateService.searchCandidates(skills, experienceLevel, minScore);

        // Return filtered candidates along with search params for frontend reference
        return ResponseEntity.ok(Map.of(
                "hr", hr,
                "candidates", candidates,
                "filters", Map.of(
                        "skills", skills,
                        "experienceLevel", experienceLevel,
                        "minScore", minScore)));
    }

    // ------------------ LOGOUT ------------------
    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpSession session) {
        session.invalidate();
        return ResponseEntity.ok(Map.of("message", "Logged out"));
    }

    // ------------------ SERVE FILE ------------------
    @GetMapping("/file/{filename:.+}")
    public ResponseEntity<Resource> serveFile(@PathVariable String filename) {
        try {
            Path filePath = uploadDir.resolve(filename).normalize();
            Resource resource = new UrlResource(filePath.toUri());
            if (!resource.exists())
                return ResponseEntity.notFound().build();

            String contentType = Files.probeContentType(filePath);
            if (contentType == null)
                contentType = "application/octet-stream";

            return ResponseEntity.ok()
                    .contentType(MediaType.parseMediaType(contentType))
                    .header(HttpHeaders.CONTENT_DISPOSITION,
                            "inline; filename=\"" + resource.getFilename() + "\"")
                    .body(resource);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }
}
