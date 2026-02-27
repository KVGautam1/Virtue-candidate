// HRRegistration.jsx
import React, { useState } from "react";
import axios from "axios";

const HRRegistration = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
    companyName: "",
    jobTitle: "",
    companyWebsite: "",
    industry: "",
    city: "",
    state: "",
    idProof: null,
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setFormData(prev => ({ ...prev, idProof: e.target.files[0] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const data = new FormData();
    for (let key in formData) {
      if (formData[key] !== null) data.append(key, formData[key]);
    }

    try {
      const res = await axios.post("http://localhost:2313/hrs/register", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setMessage(res.data.message || "Registration successful!");
      setError("");
      setFormData({
        fullName: "",
        email: "",
        phoneNumber: "",
        password: "",
        confirmPassword: "",
        companyName: "",
        jobTitle: "",
        companyWebsite: "",
        industry: "",
        city: "",
        state: "",
        idProof: null,
      });
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || "Registration failed.");
      setMessage("");
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <h2>HR Registration</h2>

        {message && <div style={styles.message}>{message}</div>}
        {error && <div style={styles.error}>{error}</div>}

        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="phoneNumber"
          placeholder="Phone Number"
          value={formData.phoneNumber}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="companyName"
          placeholder="Company Name"
          value={formData.companyName}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="jobTitle"
          placeholder="Job Title"
          value={formData.jobTitle}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="companyWebsite"
          placeholder="Company Website"
          value={formData.companyWebsite}
          onChange={handleChange}
        />
        <input
          type="text"
          name="industry"
          placeholder="Industry"
          value={formData.industry}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="city"
          placeholder="City"
          value={formData.city}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="state"
          placeholder="State"
          value={formData.state}
          onChange={handleChange}
          required
        />

        <div style={{ margin: "15px 0" }}>
          <label>
            Upload ID Proof <span style={{ color: "red" }}>*</span>
          </label>
          <input
            type="file"
            name="idProof"
            accept=".jpg,.jpeg,.png,.pdf"
            onChange={handleFileChange}
            required
          />
          <small style={{ color: "#666", fontSize: "12px" }}>
            Accepted formats: JPG, PNG, PDF (Max: 5MB)
          </small>
        </div>

        <button type="submit">Register</button>
        <p>
          <a href="/hrs/login">Already registered? Login here</a>
        </p>
      </form>
    </div>
  );
};

const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f4f7f8",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    margin: 0,
  },
  form: {
    backgroundColor: "#ffffff",
    padding: "30px 40px",
    borderRadius: "10px",
    boxShadow: "0 4px 15px rgba(0, 0, 0, 0.1)",
    width: "400px",
    display: "flex",
    flexDirection: "column",
  },
  message: { color: "green", textAlign: "center", marginBottom: "15px" },
  error: { color: "red", textAlign: "center", marginBottom: "15px" },
};

export default HRRegistration;
