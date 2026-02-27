package com.virtuehire;

import com.virtuehire.model.Question;
import com.virtuehire.repository.QuestionRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/questions")
@CrossOrigin(origins = "http://localhost:3000")
public class QuestionController {

    private final QuestionRepository questionRepository;

    public QuestionController(QuestionRepository questionRepository) {
        this.questionRepository = questionRepository;
    }

    // ========== 1. Get ALL questions ==========
    @GetMapping
    public List<Question> getAllQuestions() {
        return questionRepository.findAll();
    }

    // ========== 2. Get questions by SUBJECT ==========
    @GetMapping("/subject/{subject}")
    public Map<String, Object> getQuestionsBySubject(@PathVariable String subject) {
        List<Question> questions = questionRepository.findBySubject(subject);

        if (questions.isEmpty()) {
            return Map.of("message", "No questions available for subject: " + subject);
        }

        return Map.of("questions", questions);
    }

    // ========== 3. Get questions by SUBJECT + LEVEL ==========
    @GetMapping("/{subject}/level/{level}")
    public Map<String, Object> getQuestionsBySubjectAndLevel(
            @PathVariable String subject,
            @PathVariable int level
    ) {
        List<Question> questions = questionRepository.findBySubjectAndLevel(subject, level);

        if (questions.isEmpty()) {
            return Map.of("message", "No questions found for " + subject + " level " + level);
        }

        return Map.of("questions", questions);
    }

    // ========== 4. (Optional) Old endpoint: Get questions by level ==========
    @GetMapping("/level/{level}")
    public Map<String, Object> getQuestionsByLevel(@PathVariable int level) {
        List<Question> questions = questionRepository.findByLevel(level);

        if (questions.isEmpty()) {
            return Map.of("message", "No questions available for this level");
        }

        return Map.of("questions", questions);
    }
}
