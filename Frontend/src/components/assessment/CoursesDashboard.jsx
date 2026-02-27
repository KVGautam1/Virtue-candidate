import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

const CoursesDashboard = () => {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([
    "C", "C++", "Java", "Python", "SQL", "JavaScript", "React", "Node.js"
  ]);
  const [statusData, setStatusData] = useState({});
  const [recommendedCourses, setRecommendedCourses] = useState([]);
  const [allCourses, setAllCourses] = useState([]);
  const [hoveredCourse, setHoveredCourse] = useState(null);

  // Fetch recommended courses from backend API
  useEffect(() => {
    const fetchRecommendedCourses = async () => {
      try {
        const res = await api.get("/candidates/recommended-courses", { withCredentials: true });
        const recommended = res.data.recommended || [];
        setRecommendedCourses(recommended);
        setAllCourses(courses.filter(c => !recommended.includes(c)));
      } catch (err) {
        console.error("Error fetching recommended courses:", err);
        // fallback: treat all courses as non-recommended
        setRecommendedCourses([]);
        setAllCourses(courses);
      }
    };

    fetchRecommendedCourses();
  }, [courses]);

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const newStatus = {};
        for (let course of courses) {
          const res = await api.get(`/assessment/status/${course}`, { withCredentials: true });
          const results = res.data.results || [];
          const nextLevel = res.data.nextLevel || 1;

          const levels = {};
          let failureOccurred = false;

          [1, 2, 3].forEach(lvl => {
            if (failureOccurred) {
              levels[lvl] = "locked";
              return;
            }

            const attempted = results.some(r => r.level === lvl);
            const passed = results.filter(r => r.level === lvl).some(r => r.score >= 60);

            if (attempted) {
              if (passed) {
                levels[lvl] = "passed";
              } else {
                levels[lvl] = "failed";
                failureOccurred = true;
              }
            } else {
              if (lvl === nextLevel && !failureOccurred) {
                levels[lvl] = "available";
              } else {
                levels[lvl] = "locked";
              }
            }
          });

          newStatus[course] = levels;
        }
        setStatusData(newStatus);
      } catch (err) {
        console.error("Error fetching status:", err);
      }
    };

    fetchStatus();
  }, [courses]);

  const handleStart = (course) => {
    const levels = statusData[course];
    const nextLevel = Object.keys(levels).find(lvl => levels[lvl] === "available");
    if (nextLevel) navigate(`/assessment/${course}/${nextLevel}`);
  };

  const getBadgeStyle = (status) => {
    switch (status) {
      case "passed": return { backgroundColor: "#10b981", color: "#fff" };
      case "failed": return { backgroundColor: "#ef4444", color: "#fff" };
      case "available": return { backgroundColor: "#3b82f6", color: "#fff" };
      case "locked": return { backgroundColor: "#9ca3af", color: "#fff" };
      default: return { backgroundColor: "#ccc" };
    }
  };

  const courseIcons = {
    "C": "🔵",
    "C++": "⭐",
    "Java": "☕",
    "Python": "🐍",
    "SQL": "🗄️",
    "JavaScript": "⚡",
    "React": "⚛️",
    "Node.js": "🟢"
  };

  const renderCourses = (courseList) => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px", marginBottom: "40px" }}>
      {courseList.map(course => {
        const levels = statusData[course] || {};
        const isHovered = hoveredCourse === course;
        const passedCount = Object.values(levels).filter(s => s === "passed").length;
        const totalCompleted = Object.values(levels).filter(s => s === "passed" || s === "failed").length;

        return (
          <div
            key={course}
            onMouseEnter={() => setHoveredCourse(course)}
            onMouseLeave={() => setHoveredCourse(null)}
            style={{
              padding: "28px",
              border: "1px solid #e5e7eb",
              borderRadius: "16px",
              backgroundColor: "#ffffff",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              transform: isHovered ? "translateY(-12px) scale(1.02)" : "translateY(0) scale(1)",
              boxShadow: isHovered 
                ? "0 20px 40px rgba(79, 70, 229, 0.15)" 
                : "0 4px 12px rgba(0, 0, 0, 0.08)",
              cursor: "pointer",
              position: "relative",
              overflow: "hidden"
            }}
          >
            {/* Background gradient accent */}
            <div
              style={{
                position: "absolute",
                top: 0,
                right: 0,
                width: "100px",
                height: "100px",
                background: `linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)`,
                opacity: isHovered ? 0.1 : 0.05,
                borderRadius: "50%",
                transition: "opacity 0.3s ease"
              }}
            />

            {/* Course Icon */}
            <div style={{ fontSize: "3rem", marginBottom: "12px" }}>
              {courseIcons[course] || "📖"}
            </div>

            {/* Course Title */}
            <h3 style={{ 
              marginBottom: "6px", 
              color: "#1f2937",
              fontSize: "1.5rem",
              fontWeight: "700",
              letterSpacing: "-0.5px"
            }}>
              {course}
            </h3>

            {/* Progress Text */}
            <p style={{
              fontSize: "0.85rem",
              color: "#6b7280",
              marginBottom: "16px",
              fontWeight: "500"
            }}>
              {passedCount}/3 Levels Completed
            </p>

            {/* Progress Bar */}
            <div style={{
              width: "100%",
              height: "6px",
              backgroundColor: "#e5e7eb",
              borderRadius: "3px",
              marginBottom: "16px",
              overflow: "hidden"
            }}>
              <div
                style={{
                  height: "100%",
                  width: `${(passedCount / 3) * 100}%`,
                  backgroundColor: "#10b981",
                  borderRadius: "3px",
                  transition: "width 0.5s ease"
                }}
              />
            </div>

            {/* Button */}
            <button
              style={{
                padding: "10px 24px",
                marginBottom: "16px",
                width: "100%",
                backgroundColor: Object.values(levels).includes("available") ? "#3b82f6" : "#d1d5db",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                cursor: Object.values(levels).includes("available") ? "pointer" : "not-allowed",
                fontWeight: "600",
                fontSize: "0.95rem",
                transition: "all 0.2s ease",
                boxShadow: Object.values(levels).includes("available") 
                  ? "0 4px 12px rgba(59, 130, 246, 0.3)" 
                  : "none",
                opacity: Object.values(levels).includes("available") ? 1 : 0.7
              }}
              onClick={() => handleStart(course)}
              disabled={!Object.values(levels).includes("available")}
              onMouseOver={(e) => {
                if (Object.values(levels).includes("available")) {
                  e.target.style.backgroundColor = "#2563eb";
                  e.target.style.boxShadow = "0 6px 16px rgba(59, 130, 246, 0.4)";
                }
              }}
              onMouseOut={(e) => {
                e.target.style.backgroundColor = Object.values(levels).includes("available") ? "#3b82f6" : "#d1d5db";
                e.target.style.boxShadow = Object.values(levels).includes("available") 
                  ? "0 4px 12px rgba(59, 130, 246, 0.3)" 
                  : "none";
              }}
            >
              {Object.values(levels).includes("available") ? "Start Now" : "Locked"}
            </button>

            {/* Level Badges */}
            <div style={{ display: "flex", gap: "6px", width: "100%", justifyContent: "center" }}>
              {[1, 2, 3].map(lvl => (
                <div
                  key={lvl}
                  style={{
                    padding: "6px 12px",
                    borderRadius: "6px",
                    fontWeight: "600",
                    fontSize: "0.75rem",
                    textAlign: "center",
                    flex: 1,
                    textTransform: "uppercase",
                    transition: "transform 0.2s ease",
                    transform: isHovered ? "scale(1.05)" : "scale(1)",
                    ...getBadgeStyle(levels[lvl]),
                  }}
                >
                  L{lvl}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <div style={{ 
      padding: "60px 40px",
      backgroundColor: "#f9fafb",
      minHeight: "100vh"
    }}>
      {/* Header */}
      <div style={{ marginBottom: "50px", textAlign: "center" }}>
        <h1 style={{ 
          fontSize: "2.5rem",
          fontWeight: "800",
          color: "#1f2937",
          margin: "0 0 12px 0",
          background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text"
        }}>
          📚 Assessment Dashboard
        </h1>
        <p style={{ 
          fontSize: "1rem",
          color: "#6b7280",
          margin: "0",
          fontWeight: "500"
        }}>
          Master programming skills through progressive assessments
        </p>
      </div>

      {/* Recommended Courses Section */}
      {recommendedCourses.length > 0 && (
        <div style={{ marginBottom: "60px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "24px" }}>
            <h2 style={{ 
              color: "#1f2937", 
              fontSize: "1.5rem",
              fontWeight: "700",
              margin: "0"
            }}>
              ⭐ Recommended For You
            </h2>
            <div style={{
              display: "inline-block",
              backgroundColor: "#fbbf24",
              color: "#92400e",
              padding: "4px 12px",
              borderRadius: "20px",
              fontSize: "0.8rem",
              fontWeight: "700"
            }}>
              CURATED
            </div>
          </div>
          {renderCourses(recommendedCourses)}
        </div>
      )}

      {/* All Courses Section */}
      <div>
        <h2 style={{ 
          color: "#1f2937", 
          fontSize: "1.5rem",
          fontWeight: "700",
          marginBottom: "24px"
        }}>
          📖 All Courses
        </h2>
        {renderCourses(allCourses)}
      </div>
    </div>
  );
};

export default CoursesDashboard;
