package com.virtuehire.service;

import com.virtuehire.model.AssessmentResult;
import com.virtuehire.model.Candidate;
import com.virtuehire.repository.AssessmentResultRepository;
import com.virtuehire.repository.CandidateRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class AssessmentResultService {

    @Autowired
    private AssessmentResultRepository resultRepo;

    @Autowired
    private CandidateRepository candidateRepo;

    @Value("${assessment.pass.percent:60}")
    private double passPercentage;

    private static final int LOCK_DURATION_MINUTES = 3; // 3 min lock for failed level

    // Save percentage score
    public AssessmentResult saveResult(Long candidateId, String subject, int level, int score) {
        Candidate candidate = candidateRepo.findById(candidateId)
                .orElseThrow(() -> new RuntimeException("Candidate not found"));

        // We now always create a NEW result to allow multiple attempts
        AssessmentResult result = new AssessmentResult(candidate, subject, level, score);

        // Set lockedAt if failed, clear if passed
        if (score < passPercentage) {
            result.setLockedAt(LocalDateTime.now());
        } else {
            result.setLockedAt(null);
        }

        return resultRepo.save(result);
    }

    public boolean hasAttempted(Long candidateId, String subject, int level) {
        return !resultRepo.findByCandidateIdAndSubjectIgnoreCaseAndLevel(candidateId, subject, level).isEmpty();
    }

    public boolean hasPassed(Long candidateId, String subject, int level) {
        return resultRepo.findByCandidateIdAndSubjectIgnoreCaseAndLevel(candidateId, subject, level).stream()
                .anyMatch(r -> r.getScore() >= passPercentage);
    }

    // Check if candidate can attempt this level
    public boolean canAttemptLevel(Long candidateId, String subject, int requestedLevel) {
        if (requestedLevel == 1)
            return true;

        List<AssessmentResult> prevResults = resultRepo.findByCandidateIdAndSubjectIgnoreCaseAndLevel(candidateId,
                subject,
                requestedLevel - 1);

        if (prevResults.isEmpty())
            return false;

        // If any previous attempt at the previous level passed, they can proceed
        if (prevResults.stream().anyMatch(r -> r.getScore() >= passPercentage))
            return true;

        // Otherwise, check the LATEST attempt for the lock duration
        AssessmentResult latestPrev = prevResults.stream()
                .max(Comparator.comparing(AssessmentResult::getAttemptedAt))
                .get();

        if (latestPrev.getLockedAt() != null) {
            LocalDateTime unlockTime = latestPrev.getLockedAt().plusMinutes(LOCK_DURATION_MINUTES);
            return LocalDateTime.now().isAfter(unlockTime);
        }

        return false;
    }

    public List<AssessmentResult> getResults(Long candidateId, String subject) {
        return resultRepo.findByCandidateIdAndSubjectIgnoreCase(candidateId, subject);
    }

    public List<AssessmentResult> getCandidateResults(Long candidateId) {
        return resultRepo.findByCandidateId(candidateId);
    }

    public List<AssessmentResult> getCandidateResults(Long candidateId, String subject) {
        return getResults(candidateId, subject);
    }

    public Map<Integer, String> getLevelStatus(Long candidateId, String subject) {
        Map<Integer, String> status = new HashMap<>();

        for (int level = 1; level <= 3; level++) {
            List<AssessmentResult> results = resultRepo.findByCandidateIdAndSubjectIgnoreCaseAndLevel(candidateId,
                    subject,
                    level);

            if (results.isEmpty()) {
                if (canAttemptLevel(candidateId, subject, level)) {
                    status.put(level, "available");
                } else {
                    status.put(level, "locked");
                }
            } else {
                boolean passed = results.stream().anyMatch(r -> r.getScore() >= passPercentage);
                if (passed) {
                    status.put(level, "passed");
                } else {
                    // Get latest failed attempt
                    AssessmentResult latest = results.stream()
                            .max(Comparator.comparing(AssessmentResult::getAttemptedAt))
                            .get();
                    if (latest.getLockedAt() != null
                            && LocalDateTime.now().isBefore(latest.getLockedAt().plusMinutes(LOCK_DURATION_MINUTES))) {
                        status.put(level, "locked");
                    } else {
                        status.put(level, "failed");
                    }
                }
            }
        }

        return status;
    }

    // --------------------------
    // CUMULATIVE RESULTS METHOD
    // --------------------------
    public List<Map<String, Object>> getCandidateCumulativeResults(Long candidateId) {
        List<AssessmentResult> results = resultRepo.findByCandidateId(candidateId);

        // Group results by subject
        Map<String, List<AssessmentResult>> grouped = results.stream()
                .collect(Collectors.groupingBy(AssessmentResult::getSubject));

        List<Map<String, Object>> finalResults = new ArrayList<>();

        for (String subject : grouped.keySet()) {
            List<AssessmentResult> subjectResults = grouped.get(subject);

            // Calculate cumulative percentage
            double totalScore = subjectResults.stream()
                    .mapToDouble(AssessmentResult::getScore)
                    .sum();
            double maxScore = subjectResults.size() * 100;
            double percentage = Math.round((totalScore / maxScore) * 100);

            // Determine badge
            String badge = percentage > 95 ? subject + " Expert" : "No Badge";

            // Temporary map to return
            Map<String, Object> subjectResult = new HashMap<>();
            subjectResult.put("subject", subject);
            subjectResult.put("cumulativePercentage", percentage);
            subjectResult.put("badge", badge);
            subjectResult.put("candidateId", candidateId);

            finalResults.add(subjectResult);
        }

        return finalResults;
    }
}
