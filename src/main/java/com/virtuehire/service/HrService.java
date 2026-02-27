package com.virtuehire.service;

import com.virtuehire.model.Hr;
import com.virtuehire.repository.HrRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class HrService {

    private final HrRepository repo;

    public HrService(HrRepository repo) { this.repo = repo; }

    public Hr save(Hr hr) { return repo.save(hr); }

    public List<Hr> findAll() { return repo.findAll(); }

    public Optional<Hr> findById(Long id) { return repo.findById(id); }

    public Optional<Hr> findByEmail(String email) { return repo.findByEmail(email); }

    public Hr login(String email, String password) {
        return repo.findByEmailAndPassword(email, password);
    }

    // ---------------------------
    // PLAN SYSTEM METHODS
    // ---------------------------

    public boolean canViewCandidateDetails(Hr hr) {

        if (hr.getPlanType() == null) return false;

        switch (hr.getPlanType()) {
            case "MONTHLY_UNLIMITED":
                if (hr.getPlanExpiryDate() == null || hr.getPlanExpiryDate().isBefore(LocalDateTime.now())) {
                    hr.setPlanType(null);
                    repo.save(hr);
                    return false;
                }
                return true;

            case "TEN_CANDIDATES":
            case "SINGLE_CANDIDATE":
                return hr.getRemainingViews() != null && hr.getRemainingViews() > 0;

            default:
                return false;
        }
    }

    public void consumeView(Hr hr) {
        if (hr.getPlanType() == null) return;

        if ("TEN_CANDIDATES".equals(hr.getPlanType()) ||
                "SINGLE_CANDIDATE".equals(hr.getPlanType())) {

            int remaining = hr.getRemainingViews() - 1;
            hr.setRemainingViews(remaining);

            if (remaining <= 0) {
                hr.setPlanType(null);
                hr.setRemainingViews(0);
            }

            repo.save(hr);
        }
    }

    public String getPlanDisplayName(Hr hr) {
        if (hr.getPlanType() == null) return "No Active Plan";

        return switch (hr.getPlanType()) {
            case "MONTHLY_UNLIMITED" -> "Monthly Unlimited Plan (Expires: " + hr.getPlanExpiryDate() + ")";
            case "TEN_CANDIDATES" -> "10 Candidates Plan (Remaining: " + hr.getRemainingViews() + ")";
            case "SINGLE_CANDIDATE" -> "Single Candidate Plan (Remaining: " + hr.getRemainingViews() + ")";
            default -> "Unknown Plan";
        };
    }
}
