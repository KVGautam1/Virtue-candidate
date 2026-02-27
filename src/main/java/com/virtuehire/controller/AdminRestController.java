package com.virtuehire.controller;

import com.virtuehire.model.*;
import com.virtuehire.service.*;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.*;

import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminRestController {

    private final HrService hrService;
    private final PaymentService paymentService;
    private final CandidateService candidateService;
    private final QuestionService questionService;
    private final AssessmentResultService assessmentResultService;
    private final Path uploadDir;

    public AdminRestController(HrService hrService, PaymentService paymentService,
            CandidateService candidateService, QuestionService questionService,
            AssessmentResultService assessmentResultService,
            @Value("${file.upload-dir}") String uploadDirPath) {
        this.hrService = hrService;
        this.paymentService = paymentService;
        this.candidateService = candidateService;
        this.questionService = questionService;
        this.assessmentResultService = assessmentResultService;
        this.uploadDir = Paths.get(uploadDirPath);
    }

    // ---------------------- DASHBOARD ------------------------
    @GetMapping("/dashboard")
    public ResponseEntity<?> adminDashboard() {

        List<Hr> allHrs = hrService.findAll();
        List<Candidate> allCandidates = candidateService.findAll();
        List<Payment> allPayments = paymentService.getAllPayments();

        long totalHrs = allHrs.size();
        long verifiedHrs = allHrs.stream().filter(hr -> Boolean.TRUE.equals(hr.getVerified())).count();
        long unverifiedHrs = allHrs.stream().filter(hr -> !Boolean.TRUE.equals(hr.getVerified())).count();

        long totalCandidates = allCandidates.size();
        long candidatesWithTest = allCandidates.stream()
                .filter(c -> Boolean.TRUE.equals(c.getAssessmentTaken()))
                .count();

        long pendingCandidates = allCandidates.stream()
                .filter(c -> Boolean.FALSE.equals(c.getApproved()))
                .count();

        Map<String, Object> paymentStats = paymentService.getPaymentStatistics();

        double totalRevenue = allPayments.stream()
                .filter(p -> p.getStatus() == PaymentStatus.SUCCESS)
                .mapToDouble(Payment::getAmount)
                .sum();

        Map<String, Object> response = new HashMap<>();
        response.put("hrs", allHrs);
        response.put("candidates", allCandidates);
        response.put("payments", allPayments);
        response.put("totalHrs", totalHrs);
        response.put("verifiedHrs", verifiedHrs);
        response.put("unverifiedHrs", unverifiedHrs);
        response.put("totalCandidates", totalCandidates);
        response.put("candidatesWithTest", candidatesWithTest);
        response.put("pendingCandidates", pendingCandidates);
        response.put("paymentStats", paymentStats);
        response.put("totalRevenue", totalRevenue);

        return ResponseEntity.ok(response);
    }

    // ---------------------- HR LIST ------------------------
    @GetMapping("/hrs")
    public ResponseEntity<?> showAllHrs(@RequestParam(required = false, defaultValue = "all") String filter) {

        List<Hr> hrs;

        if ("verified".equals(filter)) {
            hrs = hrService.findAll().stream()
                    .filter(hr -> Boolean.TRUE.equals(hr.getVerified()))
                    .toList();
        } else if ("unverified".equals(filter)) {
            hrs = hrService.findAll().stream()
                    .filter(hr -> !Boolean.TRUE.equals(hr.getVerified()))
                    .toList();
        } else {
            hrs = hrService.findAll();
        }

        Map<String, Object> response = new HashMap<>();
        response.put("hrs", hrs);
        response.put("filter", filter);

        return ResponseEntity.ok(response);
    }

    // ---------------------- PENDING CANDIDATES ------------------------
    @GetMapping("/candidates/pending")
    public ResponseEntity<?> showPendingCandidates() {
        List<Candidate> pendingCandidates = candidateService.findAll().stream()
                .filter(c -> Boolean.FALSE.equals(c.getApproved()))
                .toList();
        return ResponseEntity.ok(Map.of("candidates", pendingCandidates));
    }

    // ---------------------- APPROVE CANDIDATE ------------------------
    @PostMapping("/candidates/approve/{id}")
    public ResponseEntity<?> approveCandidate(@PathVariable Long id) {

        Candidate candidate = candidateService.findById(id).orElse(null);
        if (candidate != null) {
            int currentYear = java.time.Year.now().getValue();
            if (candidate.getYearOfGraduation() != null && candidate.getYearOfGraduation() <= currentYear + 1) {
                candidate.setApproved(true);
                candidateService.save(candidate);
            }
        }

        return ResponseEntity.ok(Map.of("message", "Candidate approved"));
    }

    // ---------------------- REJECT CANDIDATE ------------------------
    @PostMapping("/candidates/reject/{id}")
    public ResponseEntity<?> rejectCandidate(@PathVariable Long id,
            @RequestParam String reason) {

        Candidate candidate = candidateService.findById(id).orElse(null);
        if (candidate != null) {
            candidate.setRejectionReason(reason);
            candidate.setApproved(false);
            candidateService.save(candidate);
        }

        return ResponseEntity.ok(Map.of("message", "Candidate rejected"));
    }

    // ---------------------- VERIFY HR ------------------------
    @PostMapping("/verify/{id}")
    public ResponseEntity<?> verifyHr(@PathVariable Long id) {
        Hr hr = hrService.findById(id).orElse(null);
        if (hr != null) {
            hr.setVerified(true);
            hrService.save(hr);
        }
        return ResponseEntity.ok(Map.of("message", "HR verified"));
    }

    // ---------------------- UNVERIFY HR ------------------------
    @PostMapping("/unverify/{id}")
    public ResponseEntity<?> unverifyHr(@PathVariable Long id) {
        Hr hr = hrService.findById(id).orElse(null);
        if (hr != null) {
            hr.setVerified(false);
            hrService.save(hr);
        }
        return ResponseEntity.ok(Map.of("message", "HR unverified"));
    }

    // ---------------------- QUESTIONS ------------------------
    @GetMapping("/questions")
    public ResponseEntity<?> questionManagement(@RequestParam(required = false) String subject) {

        List<Question> questions = (subject != null && !subject.trim().isEmpty())
                ? questionService.getQuestionsBySubject(subject)
                : questionService.getAllQuestionsFromRepository();

        List<String> subjects = questionService.getAllSubjects();

        Map<String, Object> response = new HashMap<>();
        response.put("questions", questions);
        response.put("subjects", subjects);
        response.put("selectedSubject", subject);

        return ResponseEntity.ok(response);
    }

    @PostMapping("/questions/add")
    public ResponseEntity<?> addQuestion(@RequestBody Question question) {
        questionService.saveQuestionViaRepository(question);
        return ResponseEntity.ok(Map.of("message", "Question added"));
    }

    @GetMapping("/questions/edit/{id}")
    public ResponseEntity<?> getQuestion(@PathVariable Long id) {
        Question question = questionService.getQuestionByIdFromRepository(id);
        if (question != null)
            return ResponseEntity.ok(question);
        return ResponseEntity.notFound().build();
    }

    @PostMapping("/questions/update/{id}")
    public ResponseEntity<?> updateQuestion(@PathVariable Long id,
            @RequestBody Question updatedData) {
        Question existing = questionService.getQuestionByIdFromRepository(id);
        if (existing != null) {
            existing.setSubject(updatedData.getSubject());
            existing.setLevel(updatedData.getLevel());
            existing.setText(updatedData.getText());
            existing.setOptions(updatedData.getOptions());
            existing.setCorrectAnswer(updatedData.getCorrectAnswer());
            questionService.saveQuestionViaRepository(existing);
        }
        return ResponseEntity.ok(Map.of("message", "Question updated"));
    }

    @PostMapping("/questions/delete/{id}")
    public ResponseEntity<?> deleteQuestion(@PathVariable Long id) {
        questionService.deleteQuestionViaRepository(id);
        return ResponseEntity.ok(Map.of("message", "Question deleted"));
    }

    // ---------------------- CANDIDATE DETAILS ------------------------
    @GetMapping("/candidates/{id}")
    public ResponseEntity<?> viewCandidate(@PathVariable Long id) {
        Candidate candidate = candidateService.findById(id).orElse(null);
        if (candidate == null)
            return ResponseEntity.notFound().build();

        List<AssessmentResult> results = assessmentResultService.getCandidateResults(id);

        return ResponseEntity.ok(Map.of(
                "candidate", candidate,
                "results", results));
    }

    @GetMapping("/candidates")
    public ResponseEntity<?> getAllCandidates() {
        return ResponseEntity.ok(Map.of("candidates", candidateService.findAll()));
    }

    // ---------------------- HR DETAILS ------------------------
    @GetMapping("/hrs/{id}")
    public ResponseEntity<?> viewHrDetails(@PathVariable Long id) {

        Hr hr = hrService.findById(id).orElse(null);
        if (hr == null)
            return ResponseEntity.notFound().build();

        return ResponseEntity.ok(Map.of(
                "hr", hr,
                "payments", paymentService.getPaymentsByHr(id)));
    }

    // ---------------------- DOWNLOAD RESUME ------------------------
    @GetMapping("/download/resume/{candidateId}")
    public ResponseEntity<Resource> downloadResume(@PathVariable Long candidateId) {

        Candidate candidate = candidateService.findById(candidateId).orElse(null);
        if (candidate == null || candidate.getResumePath() == null)
            return ResponseEntity.notFound().build();

        try {
            Path filePath = uploadDir.resolve(candidate.getResumePath()).normalize();

            Resource resource = new UrlResource(filePath.toUri());

            if (!resource.exists() || !resource.isReadable())
                return ResponseEntity.notFound().build();

            return ResponseEntity.ok()
                    .header(HttpHeaders.CONTENT_DISPOSITION,
                            "attachment; filename=\"" + resource.getFilename() + "\"")
                    .body(resource);

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().build();
        }
    }

    // ---------------------- PAYMENTS ------------------------
    @GetMapping("/payments")
    public ResponseEntity<?> showAllPayments() {

        List<Payment> allPayments = paymentService.getAllPayments();

        double totalRevenue = allPayments.stream()
                .filter(p -> p.getStatus() == PaymentStatus.SUCCESS)
                .mapToDouble(Payment::getAmount)
                .sum();

        long successfulPayments = allPayments.stream()
                .filter(p -> p.getStatus() == PaymentStatus.SUCCESS)
                .count();

        return ResponseEntity.ok(Map.of(
                "payments", allPayments,
                "totalRevenue", totalRevenue,
                "successfulPayments", successfulPayments,
                "totalPayments", allPayments.size()));
    }

    @GetMapping("/payments/{id}")
    public ResponseEntity<?> viewPaymentDetails(@PathVariable Long id) {
        Payment payment = paymentService.getPaymentById(id);
        if (payment != null)
            return ResponseEntity.ok(payment);
        return ResponseEntity.notFound().build();
    }
}
