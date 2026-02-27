import React, { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../services/api";

const AssessmentLevel = () => {
  const { subject, level } = useParams();
  const levelNum = parseInt(level, 10);
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [feedback, setFeedback] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [timeLeft, setTimeLeft] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const mountedRef = useRef(false);

  const QUESTION_COUNT = { 1: 30, 2: 30, 3: 40 };
  const TIMER_MINUTES = levelNum === 3 ? 30 : 25;

  useEffect(() => {
    if (mountedRef.current) return;
    mountedRef.current = true;

    const fetchStatus = async () => {
      try {
        const res = await api.get(`/assessment/status/${subject}`, { withCredentials: true });
        if (res.data?.error) {
          setError(res.data.error);
          setIsLocked(true);
          return;
        }
        const nextLevel = Number(res.data.nextLevel) || 1;
        if (nextLevel < levelNum) {
          setError("You cannot attempt this level.");
          setIsLocked(true);
          return;
        }
        await fetchQuestions();
      } catch (err) {
        console.error("Status check failed:", err);
        setError("Failed to check level status. Make sure you are logged in.");
        setIsLocked(true);
      }
    };

    const fetchQuestions = async () => {
      try {
        const res = await api.get(`/assessment/${subject}/level/${levelNum}`, { withCredentials: true });
        if (res.data?.error) {
          setError(res.data.error);
          setIsLocked(true);
          return;
        }
        const qs = res.data.questions || [];
        setQuestions(qs);
        setAnswers({});
        setFeedback({});
        setSubmitted(false);
        setError("");
        setIsLocked(false);
        setTimeLeft(TIMER_MINUTES * 60);
      } catch (err) {
        console.error("Failed to load questions:", err);
        setError("Failed to load questions.");
        setIsLocked(true);
      }
    };

    fetchStatus();
  }, [subject, level]);

  useEffect(() => {
    if (isLocked || submitted || timeLeft <= 0) return;

    const tick = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(tick);
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(tick);
  }, [timeLeft, isLocked, submitted]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const handleAutoSubmit = () => {
    if (!submitted) handleSubmit();
  };

  const handleSelect = (qid, selected, correctAnswer) => {
    if (submitted || isLocked) return;

    setAnswers(prev => {
      if (prev[qid]) return prev;
      return { ...prev, [qid]: selected };
    });

    setFeedback(prev => ({
      ...prev,
      [qid]: {
        selected,
        correctAnswer,
        isCorrect: selected === correctAnswer
      }
    }));
  };

  const handleSubmit = async (e) => {
    if (e?.preventDefault) e.preventDefault();
    if (isLocked) return;

    try {
      const formattedAnswers = {};
      questions.forEach(q => {
        formattedAnswers[q.id.toString()] = answers[q.id] || "";
      });

      const res = await api.post(
        `/assessment/${subject}/submit/${levelNum}`,
        formattedAnswers,
        { withCredentials: true }
      );

      if (res.data?.error) {
        alert(res.data.error);
        return;
      }

      const score = res.data.score ?? res.data.percentage ?? 0;
      const percentage = res.data.percentage ?? null;
      const passed = res.data.passed ?? (percentage !== null ? percentage >= 60 : score >= 60);

      setSubmitted(true);
      navigate("/assessment/result", {
        state: {
          score: percentage !== null ? percentage : score,
          passed,
          level: levelNum,
          subject,
          isLastLevel: levelNum === 3
        }
      });
    } catch (err) {
      console.error("Submit error:", err);
      const msg = err.response?.data?.error || err.response?.data?.message || "Error submitting answers. Please check your connection and try again.";
      alert(msg);
    }
  };

  const handleNextLevel = () => {
    const next = levelNum + 1;
    navigate(`/assessment/${subject}/${next}`);
  };

  return (
    <div style={{
      backgroundColor: "#f3f4f6",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      paddingTop: "120px",
      paddingBottom: "50px"
    }}>
      {/* Timer Badge */}
      {!isLocked && (
        <div style={{
          position: "fixed",
          top: "130px",
          right: "40px",
          backgroundColor: "#ffffff",
          color: "#ef4444",
          padding: "12px 20px",
          borderRadius: "12px",
          fontSize: "1.1rem",
          fontWeight: "700",
          boxShadow: "0 6px 20px rgba(239, 68, 68, 0.2)",
          zIndex: 1000,
          border: "2px solid #ef4444",
          letterSpacing: "0.5px"
        }}>
          ⏱ {formatTime(timeLeft)}
        </div>
      )}

      {/* Main Card */}
      <div style={{
        backgroundColor: "#ffffff",
        padding: "40px",
        borderRadius: "16px",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
        border: "1px solid #e5e7eb",
        width: "85%",
        maxWidth: "900px",
        opacity: isLocked ? 0.6 : 1,
        transition: "all 0.3s ease"
      }}>
        {/* Title */}
        <h2 style={{
          background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          fontSize: "2.2rem",
          fontWeight: "800",
          marginBottom: "12px",
          textAlign: "center"
        }}>
          {subject} - Level {levelNum} Assessment
        </h2>

        {/* Total Questions Info */}
        <p style={{
          textAlign: "center",
          color: "#6b7280",
          fontWeight: "500",
          marginBottom: "30px",
          fontSize: "1rem"
        }}>
          Total Questions: {questions.length}
        </p>

        {/* Error Message */}
        {error && (
          <p style={{
            backgroundColor: "#fee2e2",
            color: "#991b1b",
            padding: "16px",
            borderRadius: "8px",
            borderLeft: "4px solid #dc2626",
            marginBottom: "20px",
            fontWeight: "500"
          }}>
            {error}
          </p>
        )}

        {!isLocked ? (
          <form onSubmit={handleSubmit}>
            {/* Questions */}
            {questions.map((q, idx) => {
              const fb = feedback[q.id];
              const selected = answers[q.id];

              return (
                <div key={`${q.id}-${levelNum}`} style={{
                  backgroundColor: "#f9fafb",
                  padding: "24px",
                  borderRadius: "12px",
                  borderLeft: "4px solid #4f46e5",
                  marginBottom: "24px",
                  transition: "all 0.2s ease"
                }}>
                  {/* Question Text */}
                  <p style={{
                    fontSize: "1.15rem",
                    fontWeight: "700",
                    color: "#1f2937",
                    marginBottom: "16px",
                    lineHeight: "1.6"
                  }}>
                    {idx + 1}. {q.text}
                  </p>

                  {/* Options */}
                  {q.options.map((opt, i) => {
                    const isSelected = selected === opt;
                    const isCorrectAnswer = fb && fb.correctAnswer === opt;
                    const isWrongSelected = fb && fb.selected === opt && !fb.isCorrect;

                    return (
                      <div
                        key={i}
                        onClick={() => handleSelect(q.id, opt, q.correctAnswer)}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          padding: "14px 16px",
                          marginBottom: "12px",
                          border: isSelected ? "2px solid #4f46e5" : "1.5px solid #e5e7eb",
                          borderRadius: "10px",
                          backgroundColor: isSelected ? "#f0f9ff" : "#ffffff",
                          cursor: submitted || isLocked ? "not-allowed" : "pointer",
                          opacity: submitted && !isSelected ? 0.8 : 1,
                          userSelect: "none",
                          transition: "all 0.2s ease"
                        }}
                      >
                        {/* Radio Button */}
                        <div style={{
                          width: "22px",
                          height: "22px",
                          borderRadius: "50%",
                          border: `2.5px solid ${isSelected ? "#4f46e5" : "#9ca3af"}`,
                          marginRight: "14px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          backgroundColor: isSelected ? "#4f46e5" : "transparent",
                          transition: "all 0.2s ease",
                          flexShrink: 0,
                          boxShadow: isSelected ? "0 2px 8px rgba(79, 70, 229, 0.3)" : "none"
                        }}>
                          {isSelected && (
                            <div style={{
                              width: "8px",
                              height: "8px",
                              backgroundColor: "#ffffff",
                              borderRadius: "50%"
                            }} />
                          )}
                        </div>

                        {/* Option Text & Badges */}
                        <div style={{ display: "flex", alignItems: "center", gap: "8px", flex: 1 }}>
                          <span style={{
                            fontSize: "1rem",
                            color: "#1f2937",
                            fontWeight: "500"
                          }}>
                            {opt}
                          </span>

                          {fb && isCorrectAnswer && (
                            <span style={{
                              color: "#10b981",
                              fontWeight: "700",
                              backgroundColor: "#dcfce7",
                              padding: "4px 10px",
                              borderRadius: "6px",
                              fontSize: "0.85rem"
                            }}>
                              ✔ Correct Answer
                            </span>
                          )}

                          {fb && isWrongSelected && (
                            <span style={{
                              color: "#dc2626",
                              fontWeight: "700",
                              backgroundColor: "#fee2e2",
                              padding: "4px 10px",
                              borderRadius: "6px",
                              fontSize: "0.85rem"
                            }}>
                              ✖ Wrong Answer
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}

            {/* Submit Button */}
            {!submitted && (
              <button
                type="submit"
                style={{
                  display: "block",
                  margin: "24px auto 0 auto",
                  padding: "14px 32px",
                  borderRadius: "10px",
                  background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
                  color: "#fff",
                  border: "none",
                  fontWeight: "700",
                  cursor: "pointer",
                  fontSize: "1rem",
                  boxShadow: "0 4px 12px rgba(79, 70, 229, 0.3)",
                  transition: "all 0.3s ease"
                }}
                onMouseOver={(e) => {
                  e.target.style.boxShadow = "0 8px 20px rgba(79, 70, 229, 0.4)";
                  e.target.style.transform = "translateY(-2px)";
                }}
                onMouseOut={(e) => {
                  e.target.style.boxShadow = "0 4px 12px rgba(79, 70, 229, 0.3)";
                  e.target.style.transform = "translateY(0)";
                }}
              >
                Submit Answers
              </button>
            )}

            {/* Next Level Button */}
            {submitted && levelNum < 3 && (
              <button
                type="button"
                onClick={handleNextLevel}
                style={{
                  display: "block",
                  margin: "24px auto 0 auto",
                  padding: "14px 32px",
                  borderRadius: "10px",
                  background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                  color: "#fff",
                  border: "none",
                  fontWeight: "700",
                  cursor: "pointer",
                  fontSize: "1rem",
                  boxShadow: "0 4px 12px rgba(16, 185, 129, 0.3)",
                  transition: "all 0.3s ease"
                }}
                onMouseOver={(e) => {
                  e.target.style.boxShadow = "0 8px 20px rgba(16, 185, 129, 0.4)";
                  e.target.style.transform = "translateY(-2px)";
                }}
                onMouseOut={(e) => {
                  e.target.style.boxShadow = "0 4px 12px rgba(16, 185, 129, 0.3)";
                  e.target.style.transform = "translateY(0)";
                }}
              >
                Next Level →
              </button>
            )}
          </form>
        ) : (
          <p style={{
            fontWeight: "700",
            color: "#991b1b",
            backgroundColor: "#fee2e2",
            padding: "20px",
            borderRadius: "8px",
            borderLeft: "4px solid #dc2626",
            textAlign: "center",
            fontSize: "1.05rem"
          }}>
            You cannot attempt this level.
          </p>
        )}
      </div>
    </div>
  );
};

export default AssessmentLevel;