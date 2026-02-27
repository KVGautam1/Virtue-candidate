// src/pages/admin/QuestionManagement.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

const QuestionManagement = () => {
  const [questions, setQuestions] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState("");
  const [newQuestion, setNewQuestion] = useState({
    subject: "",
    level: "1",
    text: "",
    options: ["", "", "", ""],
    correctAnswer: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch questions & subjects
  useEffect(() => {
    setLoading(true);
    axios
      .get("http://localhost:8080/api/admin/questions", { withCredentials: true })
      .then((res) => {
        setQuestions(res.data.questions || []);
        setSubjects(res.data.subjects || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load questions.");
        setLoading(false);
      });
  }, []);

  // Filter questions by subject
  const filteredQuestions = selectedSubject
    ? questions.filter((q) => q.subject === selectedSubject)
    : questions;

  // Handle input changes for new question
  const handleNewQuestionChange = (e, index = null) => {
    const { name, value } = e.target;
    if (name === "options") {
      const updatedOptions = [...newQuestion.options];
      updatedOptions[index] = value;
      setNewQuestion({ ...newQuestion, options: updatedOptions });
    } else {
      setNewQuestion({ ...newQuestion, [name]: value });
    }
  };

  // Add new question
  const handleAddQuestion = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:8080/api/admin/questions/add", newQuestion, { withCredentials: true })
      .then((res) => {
        setQuestions((prev) => [...prev, res.data]);
        setNewQuestion({
          subject: "",
          level: "1",
          text: "",
          options: ["", "", "", ""],
          correctAnswer: "",
        });
      })
      .catch((err) => console.error(err));
  };

  // Delete question
  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this question?")) return;
    axios
      .delete(`http://localhost:8080/api/admin/questions/delete/${id}`, { withCredentials: true })
      .then(() => setQuestions((prev) => prev.filter((q) => q.id !== id)))
      .catch((err) => console.error(err));
  };

  if (loading) return <p>Loading questions...</p>;
  if (error) return <p className="text-danger">{error}</p>;

  return (
    <div className="container my-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1><i className="fas fa-question-circle me-2"></i>Question Bank Management</h1>
      </div>

      {/* Filter */}
      <div className="card mb-4">
        <div className="card-header bg-primary text-white">
          <h5 className="mb-0">Filter Questions</h5>
        </div>
        <div className="card-body">
          <div className="row g-3">
            <div className="col-md-8">
              <label className="form-label">Filter by Subject</label>
              <select
                className="form-select"
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
              >
                <option value="">All Subjects</option>
                {subjects.map((subject, idx) => (
                  <option key={idx} value={subject}>{subject}</option>
                ))}
              </select>
            </div>
            <div className="col-md-4 d-flex align-items-end">
              <button
                className="btn btn-primary me-2"
                onClick={() => {}}
              >
                Filter
              </button>
              <button
                className="btn btn-outline-secondary"
                onClick={() => setSelectedSubject("")}
              >
                Clear
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Add Question */}
      <div className="card mb-4">
        <div className="card-header bg-success text-white">
          <h5 className="mb-0">Add New Question</h5>
        </div>
        <div className="card-body">
          <form onSubmit={handleAddQuestion}>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Subject *</label>
                <input
                  type="text"
                  className="form-control"
                  name="subject"
                  value={newQuestion.subject}
                  onChange={handleNewQuestionChange}
                  placeholder="e.g., Java, React, Python"
                  required
                />
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">Level *</label>
                <select
                  className="form-select"
                  name="level"
                  value={newQuestion.level}
                  onChange={handleNewQuestionChange}
                  required
                >
                  <option value="1">Easy</option>
                  <option value="2">Medium</option>
                  <option value="3">Hard</option>
                </select>
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label">Question Text *</label>
              <textarea
                className="form-control"
                name="text"
                value={newQuestion.text}
                onChange={handleNewQuestionChange}
                rows="3"
                required
                placeholder="Enter the question text..."
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Options (4 required) *</label>
              {newQuestion.options.map((opt, idx) => (
                <input
                  key={idx}
                  type="text"
                  className="form-control mb-2"
                  name="options"
                  value={opt}
                  onChange={(e) => handleNewQuestionChange(e, idx)}
                  placeholder={`Option ${idx + 1}`}
                  required
                />
              ))}
            </div>

            <div className="mb-3">
              <label className="form-label">Correct Answer *</label>
              <input
                type="text"
                className="form-control"
                name="correctAnswer"
                value={newQuestion.correctAnswer}
                onChange={handleNewQuestionChange}
                placeholder="Must match one of the options exactly"
                required
              />
              <div className="form-text">Make sure this exactly matches one of the options above</div>
            </div>

            <div className="d-grid">
              <button type="submit" className="btn btn-success">Add Question</button>
            </div>
          </form>
        </div>
      </div>

      {/* Questions List */}
      <div className="card">
        <div className="card-header bg-dark text-white">
          <h5 className="mb-0">
            Questions List <span className="badge bg-light text-dark">{filteredQuestions.length}</span>
          </h5>
        </div>
        <div className="card-body table-responsive">
          {filteredQuestions.length === 0 ? (
            <div className="text-center text-muted py-4">
              <i className="fas fa-inbox fa-2x mb-2"></i>
              <p>No questions found</p>
            </div>
          ) : (
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Subject</th>
                  <th>Level</th>
                  <th>Question</th>
                  <th>Options</th>
                  <th>Correct Answer</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredQuestions.map((question) => (
                  <tr key={question.id}>
                    <td>{question.id}</td>
                    <td><span className="badge bg-info">{question.subject}</span></td>
                    <td>
                      {question.level === 1 && <span className="badge bg-success">Easy</span>}
                      {question.level === 2 && <span className="badge bg-warning">Medium</span>}
                      {question.level === 3 && <span className="badge bg-danger">Hard</span>}
                    </td>
                    <td><small>{question.text}</small></td>
                    <td>
                      <ol className="small mb-0">
                        {question.options.map((opt, idx) => (
                          <li key={idx}>{opt}</li>
                        ))}
                      </ol>
                    </td>
                    <td><span className="badge bg-success">{question.correctAnswer}</span></td>
                    <td>
                      <div className="btn-group btn-group-sm">
                        {/* You can add an edit route */}
                        <button className="btn btn-outline-danger" onClick={() => handleDelete(question.id)}>
                          <i className="fas fa-trash"></i> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuestionManagement;
