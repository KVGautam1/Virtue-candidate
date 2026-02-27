package com.virtuehire.service;

import com.virtuehire.model.Question;
import com.virtuehire.repository.QuestionRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class QuestionService {

    private final QuestionRepository repo;

    public QuestionService(QuestionRepository repo) {
        this.repo = repo;
    }

    // ------------------- BASIC CRUD -------------------

    // Get all questions
    public List<Question> getAllQuestionsFromRepository() {
        return repo.findAll();
    }

    // Get question by ID
    public Question getQuestionByIdFromRepository(Long id) {
        return repo.findById(id).orElse(null);
    }

    // Save or update question
    public void saveQuestionViaRepository(Question q) {
        repo.save(q);
    }

    // Delete question
    public void deleteQuestionViaRepository(Long id) {
        repo.deleteById(id);
    }

    // ------------------- CUSTOM QUERIES -------------------

    // Get all subjects
    public List<String> getAllSubjects() {
        return repo.findAll().stream()
                .map(Question::getSubject)
                .distinct()
                .collect(Collectors.toList());
    }

    // Get questions by subject
    public List<Question> getQuestionsBySubject(String subject) {
        return repo.findBySubject(subject);
    }

    // Get questions by subject and level
    public List<Question> getQuestionsBySubjectAndLevel(String subject, int level) {
        return repo.findBySubjectAndLevel(normalizeSubject(subject), level);
    }

    public String normalizeSubject(String subject) {
        if (subject == null)
            return null;
        List<String> validSubjects = getAllSubjects();
        for (String s : validSubjects) {
            if (s.equalsIgnoreCase(subject))
                return s;
        }
        return subject; // Fallback
    }

    // ------------------- ASSESSMENT EVALUATION -------------------

    // Evaluate answers and return score + pass status
    public Map<String, Object> evaluateWithScore(String subject, int level, Map<String, String> answers) {
        String normalizedSubject = normalizeSubject(subject);
        List<Question> questions = repo.findBySubjectAndLevel(normalizedSubject, level);
        int correct = 0;

        for (Question q : questions) {
            String given = answers.get(q.getId().toString());
            if (given != null && given.equalsIgnoreCase(q.getCorrectAnswer())) {
                correct++;
            }
        }

        boolean passed = questions.isEmpty() ? false : correct >= Math.ceil(questions.size() * 0.6);

        return Map.of(
                "score", correct,
                "passed", passed);
    }
}
