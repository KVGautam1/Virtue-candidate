package com.virtuehire.controller;

import com.virtuehire.model.Candidate;
import com.virtuehire.model.Question;
import com.virtuehire.model.AssessmentResult;
import com.virtuehire.service.AssessmentResultService;
import com.virtuehire.service.QuestionService;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.HttpSession;
import java.util.*;
import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/assessment")
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
public class AssessmentRestController {

    private final QuestionService questionService;
    private final AssessmentResultService resultService;

    public AssessmentRestController(QuestionService questionService,
            AssessmentResultService resultService) {
        this.questionService = questionService;
        this.resultService = resultService;
    }

    // STATUS ENDPOINT
    @GetMapping("/status/{subject}")
    public Map<String, Object> getStatus(@PathVariable String subject, HttpSession session) {

        Candidate candidate = (Candidate) session.getAttribute("candidate");
        if (candidate == null)
            return Map.of("error", "Not logged in");

        String normalizedSubject = questionService.normalizeSubject(subject);
        List<AssessmentResult> results = resultService.getResults(candidate.getId(), normalizedSubject);

        int nextLevel = 1;

        for (int lvl = 1; lvl <= 3; lvl++) {

            final int levelToCheck = lvl;

            boolean attempted = results.stream()
                    .anyMatch(r -> r.getLevel() == levelToCheck);

            boolean passed = results.stream()
                    .filter(r -> r.getLevel() == levelToCheck)
                    .anyMatch(r -> r.getScore() >= 60); // Assuming 60% as standard pass here, or fetch from service

            if (!attempted || !passed) {
                nextLevel = lvl;
                break;
            }
        }

        return Map.of(
                "results", results,
                "nextLevel", nextLevel);
    }

    // FETCH QUESTIONS
    @GetMapping("/{subject}/level/{level}")
    public Map<String, Object> getLevelQuestions(@PathVariable String subject,
            @PathVariable int level,
            HttpSession session) {

        Candidate candidate = (Candidate) session.getAttribute("candidate");
        if (candidate == null)
            return Map.of("error", "Not logged in");

        String normalizedSubject = questionService.normalizeSubject(subject);
        if (resultService.hasAttempted(candidate.getId(), normalizedSubject, level)) {
            return Map.of("error", "Level already attempted");
        }

        Optional<AssessmentResult> prevResultOpt = resultService
                .getResults(candidate.getId(), normalizedSubject)
                .stream()
                .filter(r -> r.getLevel() == level - 1)
                .findFirst();

        if (level != 1 && prevResultOpt.isPresent()) {
            AssessmentResult prev = prevResultOpt.get();
            if (prev.getScore() < 60 && prev.getLockedAt() != null) {
                LocalDateTime unlockTime = prev.getLockedAt().plusMinutes(3);
                if (LocalDateTime.now().isBefore(unlockTime)) {
                    long minutesLeft = java.time.Duration.between(LocalDateTime.now(), unlockTime).toMinutes();
                    return Map.of(
                            "error", "Level locked. Try again after " + minutesLeft + " minutes",
                            "minutesLeft", minutesLeft);
                }
            }
        }

        List<Question> questions = questionService.getQuestionsBySubjectAndLevel(normalizedSubject, level);

        if (questions.isEmpty())
            return Map.of("message", "No questions for this level");

        return Map.of(
                "subject", subject,
                "level", level,
                "questions", questions);
    }

    // SUBMIT ANSWERS
    @PostMapping("/{subject}/submit/{level}")
    public Map<String, Object> submitAnswers(@PathVariable String subject,
            @PathVariable int level,
            @RequestBody Map<String, String> answers,
            HttpSession session) {

        try {
            Candidate candidate = (Candidate) session.getAttribute("candidate");
            if (candidate == null)
                return Map.of("error", "Not logged in (Session may have expired)");

            String normalizedSubject = questionService.normalizeSubject(subject);
            if (resultService.hasAttempted(candidate.getId(), normalizedSubject, level)) {
                return Map.of("error", "Level already submitted");
            }
            Map<String, String> formattedAnswers = new HashMap<>();
            for (String key : answers.keySet()) {
                if (key == null)
                    continue;
                String cleanKey = key.startsWith("q") ? key.substring(1) : key;
                formattedAnswers.put(cleanKey, answers.get(key));
            }

            Map<String, Object> result = questionService.evaluateWithScore(normalizedSubject, level, formattedAnswers);

            int correctAnswers = (Integer) result.get("score");
            boolean passed = (Boolean) result.get("passed");

            int totalQuestions = questionService.getQuestionsBySubjectAndLevel(normalizedSubject, level).size();

            int percentageScore = totalQuestions != 0
                    ? (int) Math.round(((double) correctAnswers / totalQuestions) * 100)
                    : 0;

            AssessmentResult saved = resultService.saveResult(candidate.getId(), normalizedSubject, level,
                    percentageScore);

            return Map.of(
                    "subject", subject,
                    "level", level,
                    "score", saved.getScore(),
                    "passed", passed);
        } catch (Exception e) {
            e.printStackTrace();
            return Map.of("error", "Internal Server Error: " + e.getMessage());
        }
    }

    // ALL RESULTS
    @GetMapping("/results")
    public Object getAllResults(HttpSession session) {

        Candidate candidate = (Candidate) session.getAttribute("candidate");
        if (candidate == null)
            return Map.of("error", "Not logged in");

        return resultService.getResults(candidate.getId(), null);
    }

    // RESULTS BY SUBJECT
    @GetMapping("/results/{subject}")
    public Object getResultsBySubject(@PathVariable String subject, HttpSession session) {

        Candidate candidate = (Candidate) session.getAttribute("candidate");
        if (candidate == null)
            return Map.of("error", "Not logged in");

        return resultService.getResults(candidate.getId(), subject);
    }
}
