// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../../services/api";

// const HRCandidateList = () => {
//   const navigate = useNavigate();

//   const [hr, setHr] = useState(null);
//   const [candidates, setCandidates] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // Search filters
//   const [skills, setSkills] = useState("");
//   const [experienceLevel, setExperienceLevel] = useState("All");
//   const [minScore, setMinScore] = useState("");

//   useEffect(() => {
//     fetchCandidates();
//   }, []);

//   const fetchCandidates = async (params = {}) => {
//     try {
//       const res = await api.get("/hrs/candidates", { params });
//       setHr(res.data.hr);
//       setCandidates(res.data.candidates || []);
//     } catch (err) {
//       console.error(err);
//       navigate("/"); // fallback to login/home
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSearch = (e) => {
//     e.preventDefault();
//     fetchCandidates({
//       skills,
//       experienceLevel,
//       minScore,
//     });
//   };

//   if (loading) return <div className="container mt-5">Loading...</div>;

//   return (
//     <div className="container mt-5">
//       <h2>Browse Candidates</h2>

//       {/* Current Plan Alert */}
//       <div className="alert alert-info">
//         <strong>Current Plan:</strong>{" "}
//         {!hr?.planType && "No Active Plan"}

//         {hr?.planType === "MONTHLY_UNLIMITED" && (
//           <>
//             Monthly Unlimited (Expires:{" "}
//             {new Date(hr.planExpiryDate).toLocaleDateString()})
//           </>
//         )}

//         {hr?.planType === "TEN_CANDIDATES" && (
//           <>10 Candidates Plan ({hr.remainingViews} views remaining)</>
//         )}

//         {hr?.planType === "SINGLE_CANDIDATE" && (
//           <>Single Candidate Plan ({hr.remainingViews} view remaining)</>
//         )}

//         <button
//           className="btn btn-sm btn-primary ms-3"
//           onClick={() => navigate("/payments/plans")}
//         >
//           Purchase / Upgrade Plan
//         </button>
//       </div>

//       {/* Search Form */}
//       <div className="card mb-4">
//         <div className="card-header bg-primary text-white">
//           <h5 className="mb-0">🔍 Search Candidates</h5>
//         </div>
//         <div className="card-body">
//           <form onSubmit={handleSearch} className="row g-3">
//             <div className="col-md-5">
//               <label className="form-label">Skills</label>
//               <input
//                 type="text"
//                 className="form-control"
//                 value={skills}
//                 onChange={(e) => setSkills(e.target.value)}
//                 placeholder="e.g., Java, Spring Boot, React"
//               />
//             </div>

//             <div className="col-md-3">
//               <label className="form-label">Experience Level</label>
//               <select
//                 className="form-control"
//                 value={experienceLevel}
//                 onChange={(e) => setExperienceLevel(e.target.value)}
//               >
//                 <option value="All">All</option>
//                 <option value="Fresher">Fresher (0-1 years)</option>
//                 <option value="Experienced">Experienced (2+ years)</option>
//               </select>
//             </div>

//             <div className="col-md-2">
//               <label className="form-label">Min Score (%)</label>
//               <input
//                 type="number"
//                 className="form-control"
//                 value={minScore}
//                 onChange={(e) => setMinScore(e.target.value)}
//                 min="0"
//                 max="100"
//               />
//             </div>

//             <div className="col-md-2 d-flex align-items-end">
//               <button type="submit" className="btn btn-primary me-2">
//                 Search
//               </button>
//               <button
//                 type="button"
//                 className="btn btn-secondary"
//                 onClick={() => {
//                   setSkills("");
//                   setExperienceLevel("All");
//                   setMinScore("");
//                   fetchCandidates();
//                 }}
//               >
//                 Clear
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>

//       {/* Results Count */}
//       <div className="alert alert-secondary">
//         Found <strong>{candidates.length}</strong> candidate(s)
//       </div>

//       {/* Candidates Table */}
//       <div className="table-responsive">
//         <table className="table table-bordered table-hover">
//           <thead className="table-dark">
//             <tr>
//               <th>ID</th>
//               <th>Name</th>
//               <th>Email</th>
//               <th>Skills</th>
//               <th>Experience</th>
//               <th>Score</th>
//               <th>Badge</th>
//               <th>Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {candidates.length > 0 ? (
//               candidates.map((c) => (
//                 <tr key={c.id}>
//                   <td>{c.id}</td>
//                   <td>{c.fullName}</td>
//                   <td>{c.email}</td>
//                   <td>{c.skills}</td>
//                   <td>{c.experience} years</td>
//                   <td>
//                     {c.score !== null ? (
//                       <span className="badge bg-info">{c.score}%</span>
//                     ) : (
//                       <span className="text-muted">N/A</span>
//                     )}
//                   </td>
//                   <td>
//                     <span className="badge bg-success">{c.badge}</span>
//                   </td>
//                   <td>
//                     <button
//                       className="btn btn-sm btn-success"
//                       onClick={() =>
//                         navigate(`/hr/candidates/${c.id}`)
//                       }
//                     >
//                       View Details
//                     </button>
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="8" className="text-center text-muted py-4">
//                   No candidates found matching your search criteria
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>

//       <button
//         className="btn btn-secondary mt-3"
//         onClick={() => navigate("/hr/dashboard")}
//       >
//         Back to Dashboard
//       </button>
//     </div>
//   );
// };

// export default HRCandidateList;



// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../../services/api";

// const HRCandidateList = () => {
//   const navigate = useNavigate();

//   const [hr, setHr] = useState(null);
//   const [candidates, setCandidates] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // Search filters
//   const [skills, setSkills] = useState("");
//   const [experienceLevel, setExperienceLevel] = useState("All");
//   const [minScore, setMinScore] = useState("");

//   // Role validation & HR info from localStorage
//   useEffect(() => {
//     const storedRole = localStorage.getItem("role");
//     const storedUser = localStorage.getItem("user");

//     if (storedRole !== "HR") {
//       localStorage.clear();
//       navigate("/login");
//       return;
//     }

//     if (storedUser) {
//       setHr(JSON.parse(storedUser));
//     }

//     fetchCandidates();
//   }, [navigate]);

//   const fetchCandidates = async (params = {}) => {
//     setLoading(true);
//     try {
//       const res = await api.get("/hrs/candidates", { params });
//       // Use API HR info if returned, otherwise keep localStorage fallback
//       if (res.data.hr) setHr(res.data.hr);
//       setCandidates(res.data.candidates || []);
//     } catch (err) {
//       console.error(err);
//       navigate("/hr/dashboard"); // fallback
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSearch = (e) => {
//     e.preventDefault();
//     fetchCandidates({ skills, experienceLevel, minScore });
//   };

//   const handleClear = () => {
//     setSkills("");
//     setExperienceLevel("All");
//     setMinScore("");
//     fetchCandidates();
//   };

//   const handleLogout = () => {
//     localStorage.clear();
//     navigate("/login");
//   };

//   if (loading) return <div className="container mt-5">Loading...</div>;

//   return (
//     <div className="container mt-5">
//       <h2>Browse Candidates</h2>

//       {/* Current Plan Alert */}
//       <div className="alert alert-info">
//         <strong>Current Plan:</strong>{" "}
//         {!hr?.planType && "No Active Plan"}
//         {hr?.planType === "MONTHLY_UNLIMITED" && (
//           <>Monthly Unlimited (Expires: {new Date(hr.planExpiryDate).toLocaleDateString()})</>
//         )}
//         {hr?.planType === "TEN_CANDIDATES" && (
//           <>10 Candidates Plan ({hr.remainingViews} views remaining)</>
//         )}
//         {hr?.planType === "SINGLE_CANDIDATE" && (
//           <>Single Candidate Plan ({hr.remainingViews} view remaining)</>
//         )}
//         <button
//           className="btn btn-sm btn-primary ms-3"
//           onClick={() => navigate("/payments/plans")}
//         >
//           Purchase / Upgrade Plan
//         </button>
//       </div>

//       {/* Search Form */}
//       <div className="card mb-4">
//         <div className="card-header bg-primary text-white">
//           <h5 className="mb-0">🔍 Search Candidates</h5>
//         </div>
//         <div className="card-body">
//           <form onSubmit={handleSearch} className="row g-3">
//             <div className="col-md-5">
//               <label className="form-label">Skills</label>
//               <input
//                 type="text"
//                 className="form-control"
//                 value={skills}
//                 onChange={(e) => setSkills(e.target.value)}
//                 placeholder="e.g., Java, React, Spring Boot"
//               />
//             </div>

//             <div className="col-md-3">
//               <label className="form-label">Experience Level</label>
//               <select
//                 className="form-control"
//                 value={experienceLevel}
//                 onChange={(e) => setExperienceLevel(e.target.value)}
//               >
//                 <option value="All">All</option>
//                 <option value="Fresher">Fresher (0-1 years)</option>
//                 <option value="Experienced">Experienced (2+ years)</option>
//               </select>
//             </div>

//             <div className="col-md-2">
//               <label className="form-label">Min Score (%)</label>
//               <input
//                 type="number"
//                 className="form-control"
//                 value={minScore}
//                 onChange={(e) => setMinScore(e.target.value)}
//                 min="0"
//                 max="100"
//               />
//             </div>

//             <div className="col-md-2 d-flex align-items-end">
//               <button type="submit" className="btn btn-primary me-2">Search</button>
//               <button type="button" className="btn btn-secondary" onClick={handleClear}>Clear</button>
//             </div>
//           </form>
//         </div>
//       </div>

//       {/* Results Count */}
//       <div className="alert alert-secondary">
//         Found <strong>{candidates.length}</strong> candidate(s)
//       </div>

//       {/* Candidates Table */}
//       <div className="table-responsive">
//         <table className="table table-bordered table-hover">
//           <thead className="table-dark">
//             <tr>
//               <th>ID</th>
//               <th>Name</th>
//               <th>Email</th>
//               <th>Skills</th>
//               <th>Experience</th>
//               <th>Score</th>
//               <th>Badge</th>
//               <th>Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {candidates.length > 0 ? (
//               candidates.map((c) => (
//                 <tr key={c.id}>
//                   <td>{c.id}</td>
//                   <td>{c.fullName}</td>
//                   <td>{c.email}</td>
//                   <td>{c.skills}</td>
//                   <td>{c.experience} years</td>
//                   <td>
//                     {c.score !== null ? <span className="badge bg-info">{c.score}%</span> : <span className="text-muted">N/A</span>}
//                   </td>
//                   <td>
//                     <span className="badge bg-success">{c.badge}</span>
//                   </td>
//                   <td>
//                     <button
//                       className="btn btn-sm btn-success"
//                       onClick={() => navigate(`/hr/candidates/${c.id}`)}
//                     >
//                       View Details
//                     </button>
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="8" className="text-center text-muted py-4">
//                   No candidates found matching your search criteria
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>

//       <div className="mt-3">
//         <button className="btn btn-secondary me-2" onClick={() => navigate("/hr/dashboard")}>
//           Back to Dashboard
//         </button>
//         <button className="btn btn-danger" onClick={handleLogout}>Logout</button>
//       </div>
//     </div>
//   );
// };

// export default HRCandidateList;


// import React, { useEffect, useState } from "react";
// import { useNavigate, useLocation } from "react-router-dom";
// import api from "../../services/api";

// const HRCandidateList = () => {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const [hr, setHr] = useState(location.state?.hr || null);
//   const [candidates, setCandidates] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // Search filters
//   const [skills, setSkills] = useState("");
//   const [experienceLevel, setExperienceLevel] = useState("All");
//   const [minScore, setMinScore] = useState("");

//   useEffect(() => {
//     // Role validation
//     const storedRole = localStorage.getItem("role");
//     if (storedRole !== "HR") {
//       localStorage.clear();
//       navigate("/login");
//       return;
//     }

//     // Fallback HR info from localStorage if not passed via state
//     if (!hr) {
//       const storedUser = localStorage.getItem("user");
//       if (storedUser) setHr(JSON.parse(storedUser));
//     }

//     fetchCandidates();
//   }, [navigate, hr]);

//   const fetchCandidates = async (params = {}) => {
//     setLoading(true);
//     try {
//       const res = await api.get("/hrs/candidates", { params });
//       if (res.data.hr) setHr(res.data.hr); // override if returned
//       setCandidates(res.data.candidates || []);
//     } catch (err) {
//       console.error(err);
//       navigate("/hr/dashboard");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSearch = (e) => {
//     e.preventDefault();
//     fetchCandidates({ skills, experienceLevel, minScore });
//   };

//   const handleClear = () => {
//     setSkills("");
//     setExperienceLevel("All");
//     setMinScore("");
//     fetchCandidates();
//   };

//   const handleLogout = () => {
//     localStorage.clear();
//     navigate("/login");
//   };

//   if (loading) return <div className="container mt-5">Loading...</div>;

//   return (
//     <div className="container mt-5">
//       <h2>Browse Candidates</h2>

//       {/* Current Plan */}
//       <div className="alert alert-info">
//         <strong>Current Plan:</strong>{" "}
//         {!hr?.planType && "No Active Plan"}
//         {hr?.planType === "MONTHLY_UNLIMITED" && (
//           <>Monthly Unlimited (Expires: {new Date(hr.planExpiryDate).toLocaleDateString()})</>
//         )}
//         {hr?.planType === "TEN_CANDIDATES" && (
//           <>10 Candidates Plan ({hr.remainingViews} views remaining)</>
//         )}
//         {hr?.planType === "SINGLE_CANDIDATE" && (
//           <>Single Candidate Plan ({hr.remainingViews} view remaining)</>
//         )}
//         <button
//           className="btn btn-sm btn-primary ms-3"
//           onClick={() => navigate("/payments/plans")}
//         >
//           Purchase / Upgrade Plan
//         </button>
//       </div>

//       {/* Search Form */}
//       <div className="card mb-4">
//         <div className="card-header bg-primary text-white">
//           <h5 className="mb-0">🔍 Search Candidates</h5>
//         </div>
//         <div className="card-body">
//           <form onSubmit={handleSearch} className="row g-3">
//             <div className="col-md-5">
//               <label className="form-label">Skills</label>
//               <input
//                 type="text"
//                 className="form-control"
//                 value={skills}
//                 onChange={(e) => setSkills(e.target.value)}
//                 placeholder="e.g., Java, React, Spring Boot"
//               />
//             </div>

//             <div className="col-md-3">
//               <label className="form-label">Experience Level</label>
//               <select
//                 className="form-control"
//                 value={experienceLevel}
//                 onChange={(e) => setExperienceLevel(e.target.value)}
//               >
//                 <option value="All">All</option>
//                 <option value="Fresher">Fresher (0-1 years)</option>
//                 <option value="Experienced">Experienced (2+ years)</option>
//               </select>
//             </div>

//             <div className="col-md-2">
//               <label className="form-label">Min Score (%)</label>
//               <input
//                 type="number"
//                 className="form-control"
//                 value={minScore}
//                 onChange={(e) => setMinScore(e.target.value)}
//                 min="0"
//                 max="100"
//               />
//             </div>

//             <div className="col-md-2 d-flex align-items-end">
//               <button type="submit" className="btn btn-primary me-2">Search</button>
//               <button type="button" className="btn btn-secondary" onClick={handleClear}>Clear</button>
//             </div>
//           </form>
//         </div>
//       </div>

//       {/* Candidates Table */}
//       <div className="table-responsive">
//         <table className="table table-bordered table-hover">
//           <thead className="table-dark">
//             <tr>
//               <th>ID</th>
//               <th>Name</th>
//               <th>Email</th>
//               <th>Skills</th>
//               <th>Experience</th>
//               <th>Score</th>
//               <th>Badge</th>
//               <th>Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {candidates.length > 0 ? (
//               candidates.map((c) => (
//                 <tr key={c.id}>
//                   <td>{c.id}</td>
//                   <td>{c.fullName}</td>
//                   <td>{c.email}</td>
//                   <td>{c.skills}</td>
//                   <td>{c.experience} years</td>
//                   <td>{c.score !== null ? <span className="badge bg-info">{c.score}%</span> : <span className="text-muted">N/A</span>}</td>
//                   <td><span className="badge bg-success">{c.badge}</span></td>
//                   <td>
//                     <button
//                       className="btn btn-sm btn-success"
//                       onClick={() => navigate(`/hr/candidates/${c.id}`)}
//                     >
//                       View Details
//                     </button>
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="8" className="text-center text-muted py-4">
//                   No candidates found matching your search criteria
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>

//       <div className="mt-3">
//         <button className="btn btn-secondary me-2" onClick={() => navigate("/hr/dashboard")}>
//           Back to Dashboard
//         </button>
//         <button className="btn btn-danger" onClick={handleLogout}>Logout</button>
//       </div>
//     </div>
//   );
// };

// export default HRCandidateList;


// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../../services/api";

// const HRCandidateList = () => {
//   const navigate = useNavigate();
//   const [hr, setHr] = useState(null);
//   const [candidates, setCandidates] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const [skills, setSkills] = useState("");
//   const [experienceLevel, setExperienceLevel] = useState("All");
//   const [minScore, setMinScore] = useState("");

//   useEffect(() => {
//     // Get HR info from localStorage
//     const storedUser = localStorage.getItem("user");
//     const storedRole = localStorage.getItem("role");

//     if (!storedUser || storedRole !== "HR") {
//       localStorage.clear();
//       navigate("/login");
//       return;
//     }

//     setHr(JSON.parse(storedUser));

//     fetchCandidates(); // fetch candidates once
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   const fetchCandidates = async (params = {}) => {
//     try {
//       const res = await api.get("/hrs/candidates", { params });
//       setCandidates(res.data.candidates || []);
//     } catch (err) {
//       console.error(err);
//       navigate("/hr/dashboard");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSearch = (e) => {
//     e.preventDefault();
//     fetchCandidates({ skills, experienceLevel, minScore });
//   };

//   if (loading) return <div className="container mt-5">Loading...</div>;

//   return (
//     <div className="container mt-5">
//       <h2>Browse Candidates</h2>

//       {/* Current Plan */}
//       <div className="alert alert-info">
//         <strong>Current Plan:</strong> {!hr?.planType && "No Active Plan"}
//         {hr?.planType && (
//           <>
//             {hr.planType}{" "}
//             {hr.remainingViews !== undefined &&
//               `(${hr.remainingViews} views remaining)`}
//           </>
//         )}
//         <button
//           className="btn btn-sm btn-primary ms-3"
//           onClick={() => navigate("/payments/plans")}
//         >
//           Purchase / Upgrade Plan
//         </button>
//       </div>

//       {/* Search Form */}
//       <form onSubmit={handleSearch} className="row g-3 mb-4">
//         <div className="col-md-4">
//           <input
//             type="text"
//             className="form-control"
//             placeholder="Skills"
//             value={skills}
//             onChange={(e) => setSkills(e.target.value)}
//           />
//         </div>
//         <div className="col-md-3">
//           <select
//             className="form-control"
//             value={experienceLevel}
//             onChange={(e) => setExperienceLevel(e.target.value)}
//           >
//             <option value="All">All Experience</option>
//             <option value="Fresher">Fresher (0-1 yrs)</option>
//             <option value="Experienced">Experienced (2+ yrs)</option>
//           </select>
//         </div>
//         <div className="col-md-2">
//           <input
//             type="number"
//             className="form-control"
//             placeholder="Min Score"
//             value={minScore}
//             onChange={(e) => setMinScore(e.target.value)}
//             min="0"
//             max="100"
//           />
//         </div>
//         <div className="col-md-3">
//           <button type="submit" className="btn btn-primary me-2">
//             Search
//           </button>
//           <button
//             type="button"
//             className="btn btn-secondary"
//             onClick={() => {
//               setSkills("");
//               setExperienceLevel("All");
//               setMinScore("");
//               fetchCandidates();
//             }}
//           >
//             Clear
//           </button>
//         </div>
//       </form>

//       {/* Candidate Table */}
//       <div className="table-responsive">
//         <table className="table table-bordered table-hover">
//           <thead className="table-dark">
//             <tr>
//               <th>ID</th>
//               <th>Name</th>
//               <th>Email</th>
//               <th>Skills</th>
//               <th>Experience</th>
//               <th>Score</th>
//               <th>Badge</th>
//               <th>Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {candidates.length > 0 ? (
//               candidates.map((c) => (
//                 <tr key={c.id}>
//                   <td>{c.id}</td>
//                   <td>{c.fullName}</td>
//                   <td>{c.email}</td>
//                   <td>{c.skills}</td>
//                   <td>{c.experience} yrs</td>
//                   <td>{c.score ?? "N/A"}</td>
//                   <td>{c.badge ?? "-"}</td>
//                   <td>
//                     <button
//                       className="btn btn-sm btn-success"
//                       onClick={() => navigate(`/hr/candidates/${c.id}`)}
//                     >
//                       View Details
//                     </button>
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="8" className="text-center text-muted">
//                   No candidates found
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>

//       <button
//         className="btn btn-secondary mt-3"
//         onClick={() => navigate("/hr/dashboard")}
//       >
//         Back to Dashboard
//       </button>
//     </div>
//   );
// };

// export default HRCandidateList;


// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";

// const HRCandidateList = () => {
//   const navigate = useNavigate();
//   const [hr, setHr] = useState(null);
//   const [candidates, setCandidates] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const [skills, setSkills] = useState("");
//   const [experienceLevel, setExperienceLevel] = useState("All");
//   const [minScore, setMinScore] = useState("");

//   useEffect(() => {
//     // Fetch HR dashboard info to get plan details
//     axios.get("http://localhost:8080/api/hrs/dashboard", { withCredentials: true })
//       .then(res => {
//         setHr(res.data.hr);
//       })
//       .catch(err => {
//         console.error(err);
//         navigate("/login");
//       });

//     fetchCandidates();
//   }, [navigate]);

//   const fetchCandidates = async (params = {}) => {
//     try {
//       const res = await axios.get("http://localhost:8080/api/hrs/candidates", { params, withCredentials: true });
//       setCandidates(res.data.candidates || []);
//     } catch (err) {
//       console.error(err);
//       navigate("/hr/dashboard");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSearch = (e) => {
//     e.preventDefault();
//     fetchCandidates({ skills, experienceLevel, minScore });
//   };

//   if (loading) return <div className="container mt-5">Loading...</div>;

//   return (
//     <div className="container mt-5">
//       <h2>Browse Candidates</h2>

//       {/* Current Plan */}
//       <div className="alert alert-info">
//         <strong>Current Plan:</strong> {!hr?.planDisplay && "No Active Plan"}
//         {hr?.planDisplay && (
//           <>
//             {hr.planDisplay}{" "}
//             {hr.remainingViews !== undefined && `(${hr.remainingViews} views remaining)`}
//           </>
//         )}
//         <button className="btn btn-sm btn-primary ms-3" onClick={() => navigate("/payments/plans")}>
//           Purchase / Upgrade Plan
//         </button>
//       </div>

//       {/* Search Form */}
//       <form onSubmit={handleSearch} className="row g-3 mb-4">
//         <div className="col-md-4">
//           <input type="text" className="form-control" placeholder="Skills" value={skills} onChange={(e) => setSkills(e.target.value)} />
//         </div>
//         <div className="col-md-3">
//           <select className="form-control" value={experienceLevel} onChange={(e) => setExperienceLevel(e.target.value)}>
//             <option value="All">All Experience</option>
//             <option value="Fresher">Fresher (0-1 yrs)</option>
//             <option value="Experienced">Experienced (2+ yrs)</option>
//           </select>
//         </div>
//         <div className="col-md-2">
//           <input type="number" className="form-control" placeholder="Min Score" value={minScore} onChange={(e) => setMinScore(e.target.value)} min="0" max="100" />
//         </div>
//         <div className="col-md-3">
//           <button type="submit" className="btn btn-primary me-2">Search</button>
//           <button type="button" className="btn btn-secondary" onClick={() => {
//             setSkills(""); setExperienceLevel("All"); setMinScore(""); fetchCandidates();
//           }}>Clear</button>
//         </div>
//       </form>

//       {/* Candidate Table */}
//       <div className="table-responsive">
//         <table className="table table-bordered table-hover">
//           <thead className="table-dark">
//             <tr>
//               <th>ID</th>
//               <th>Name</th>
//               <th>Email</th>
//               <th>Skills</th>
//               <th>Experience</th>
//               <th>Score</th>
//               <th>Badge</th>
//               <th>Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {candidates.length > 0 ? candidates.map(c => (
//               <tr key={c.id}>
//                 <td>{c.id}</td>
//                 <td>{c.fullName}</td>
//                 <td>{c.email}</td>
//                 <td>{c.skills}</td>
//                 <td>{c.experience} yrs</td>
//                 <td>{c.score ?? "N/A"}</td>
//                 <td>{c.badge ?? "-"}</td>
//                 <td>
//                   <button className="btn btn-sm btn-success" onClick={() => navigate(`/hr/candidates/${c.id}`)}>
//                     View Details
//                   </button>
//                 </td>
//               </tr>
//             )) : (
//               <tr>
//                 <td colSpan="8" className="text-center text-muted">No candidates found</td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>

//       <button className="btn btn-secondary mt-3" onClick={() => navigate("/hr/dashboard")}>
//         Back to Dashboard
//       </button>
//     </div>
//   );
// };

// export default HRCandidateList;


// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";

// const HRCandidateList = () => {
//   const navigate = useNavigate();
//   const [hr, setHr] = useState(null);
//   const [candidates, setCandidates] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const [skills, setSkills] = useState("");
//   const [experienceLevel, setExperienceLevel] = useState("All");
//   const [minScore, setMinScore] = useState("");

//   useEffect(() => {
//     // Get HR info from localStorage
//     const storedUser = localStorage.getItem("user");
//     const storedRole = localStorage.getItem("role");

//     if (!storedUser || storedRole !== "HR") {
//       localStorage.clear();
//       navigate("/login");
//       return;
//     }

//     setHr(JSON.parse(storedUser));

//     // Fetch candidates
//     fetchCandidates();

//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   const fetchCandidates = async (params = {}) => {
//     try {
//       const res = await axios.get("http://localhost:8080/api/hrs/candidates", {
//         params,
//         withCredentials: true, // include session cookie if backend uses it
//       });
//       setCandidates(res.data.candidates || []);
//     } catch (err) {
//       console.error(err);
//       alert("Failed to fetch candidates.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSearch = (e) => {
//     e.preventDefault();
//     fetchCandidates({ skills, experienceLevel, minScore });
//   };

//   const handleClear = () => {
//     setSkills("");
//     setExperienceLevel("All");
//     setMinScore("");
//     fetchCandidates();
//   };

//   if (loading) return <div className="container mt-5">Loading...</div>;

//   return (
//     <div className="container mt-5">
//       <h2>Browse Candidates</h2>

//       {/* Current Plan */}
//       <div className="alert alert-info">
//         <strong>Current Plan:</strong>{" "}
//         {!hr?.planDisplay ? "No Active Plan" : hr.planDisplay}{" "}
//         {hr?.remainingViews !== undefined && `(${hr.remainingViews} views remaining)`}
//         <button
//           className="btn btn-sm btn-primary ms-3"
//           onClick={() => navigate("/payments/plans")}
//         >
//           Purchase / Upgrade Plan
//         </button>
//       </div>

//       {/* Search Form */}
//       <form onSubmit={handleSearch} className="row g-3 mb-4">
//         <div className="col-md-4">
//           <input
//             type="text"
//             className="form-control"
//             placeholder="Skills"
//             value={skills}
//             onChange={(e) => setSkills(e.target.value)}
//           />
//         </div>
//         <div className="col-md-3">
//           <select
//             className="form-control"
//             value={experienceLevel}
//             onChange={(e) => setExperienceLevel(e.target.value)}
//           >
//             <option value="All">All Experience</option>
//             <option value="Fresher">Fresher (0-1 yrs)</option>
//             <option value="Experienced">Experienced (2+ yrs)</option>
//           </select>
//         </div>
//         <div className="col-md-2">
//           <input
//             type="number"
//             className="form-control"
//             placeholder="Min Score"
//             value={minScore}
//             onChange={(e) => setMinScore(e.target.value)}
//             min="0"
//             max="100"
//           />
//         </div>
//         <div className="col-md-3">
//           <button type="submit" className="btn btn-primary me-2">
//             Search
//           </button>
//           <button type="button" className="btn btn-secondary" onClick={handleClear}>
//             Clear
//           </button>
//         </div>
//       </form>

//       {/* Candidate Table */}
//       <div className="table-responsive">
//         <table className="table table-bordered table-hover">
//           <thead className="table-dark">
//             <tr>
//               <th>ID</th>
//               <th>Name</th>
//               <th>Email</th>
//               <th>Skills</th>
//               <th>Experience</th>
//               <th>Score</th>
//               <th>Badge</th>
//               <th>Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {candidates.length > 0 ? (
//               candidates.map((c) => (
//                 <tr key={c.id}>
//                   <td>{c.id}</td>
//                   <td>{c.fullName}</td>
//                   <td>{c.email}</td>
//                   <td>{c.skills}</td>
//                   <td>{c.experience} yrs</td>
//                   <td>{c.score ?? "N/A"}</td>
//                   <td>{c.badge ?? "-"}</td>
//                   <td>
//                     <button
//                       className="btn btn-sm btn-success"
//                       onClick={() => navigate(`/hr/candidates/${c.id}`)}
//                     >
//                       View Details
//                     </button>
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="8" className="text-center text-muted">
//                   No candidates found
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>

//       <button className="btn btn-secondary mt-3" onClick={() => navigate("/hr/dashboard")}>
//         Back to Dashboard
//       </button>
//     </div>
//   );
// };

// export default HRCandidateList;


// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../../services/api";


// const HRCandidateList = () => {
//   const navigate = useNavigate();
//   const [hr, setHr] = useState(null);
//   const [candidates, setCandidates] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const [skills, setSkills] = useState("");
//   const [experienceLevel, setExperienceLevel] = useState("All");
//   const [minScore, setMinScore] = useState("");

//   useEffect(() => {
//     // Verify session
//     api.get("/hrs/dashboard")

//       .then((res) => {
//         if (res.data?.hr) {
//           setHr(res.data.hr);
//           fetchCandidates();
//         } else navigate("/login");
//       })
//       .catch(() => navigate("/login"));
//   }, [navigate]);

//   const fetchCandidates = async (params = {}) => {
//     try {
//       const res = await api.get("/hrs/candidates", { params })

//       setCandidates(res.data.candidates || []);
//     } catch (err) {
//       console.error(err);
//       alert("Failed to fetch candidates.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSearch = (e) => {
//     e.preventDefault();
//     fetchCandidates({ skills, experienceLevel, minScore });
//   };

//   const handleClear = () => {
//     setSkills("");
//     setExperienceLevel("All");
//     setMinScore("");
//     fetchCandidates();
//   };

//   if (loading) return <div className="container mt-5">Loading...</div>;

//   return (
//     <div className="container mt-5">
//       <h2>Browse Candidates</h2>

//       {/* Current Plan */}
//       <div className="alert alert-info">
//         <strong>Current Plan:</strong> {!hr?.planDisplay ? "No Active Plan" : hr.planDisplay}{" "}
//         {hr?.remainingViews !== undefined && `(${hr.remainingViews} views remaining)`}
//         <button
//           className="btn btn-sm btn-primary ms-3"
//           onClick={() => navigate("/payments/plans")}
//         >
//           Purchase / Upgrade Plan
//         </button>
//       </div>

//       {/* Search Form */}
//       <form onSubmit={handleSearch} className="row g-3 mb-4">
//         <div className="col-md-4">
//           <input
//             type="text"
//             className="form-control"
//             placeholder="Skills"
//             value={skills}
//             onChange={(e) => setSkills(e.target.value)}
//           />
//         </div>
//         <div className="col-md-3">
//           <select
//             className="form-control"
//             value={experienceLevel}
//             onChange={(e) => setExperienceLevel(e.target.value)}
//           >
//             <option value="All">All Experience</option>
//             <option value="Fresher">Fresher (0-1 yrs)</option>
//             <option value="Experienced">Experienced (2+ yrs)</option>
//           </select>
//         </div>
//         <div className="col-md-2">
//           <input
//             type="number"
//             className="form-control"
//             placeholder="Min Score"
//             value={minScore}
//             onChange={(e) => setMinScore(e.target.value)}
//             min="0"
//             max="100"
//           />
//         </div>
//         <div className="col-md-3">
//           <button type="submit" className="btn btn-primary me-2">Search</button>
//           <button type="button" className="btn btn-secondary" onClick={handleClear}>Clear</button>
//         </div>
//       </form>

//       {/* Candidate Table */}
//       <div className="table-responsive">
//         <table className="table table-bordered table-hover">
//           <thead className="table-dark">
//             <tr>
//               <th>ID</th>
//               <th>Name</th>
//               <th>Email</th>
//               <th>Skills</th>
//               <th>Experience</th>
//               <th>Score</th>
//               <th>Badge</th>
//               <th>Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {candidates.length > 0 ? (
//               candidates.map((c) => (
//                 <tr key={c.id}>
//                   <td>{c.id}</td>
//                   <td>{c.fullName}</td>
//                   <td>{c.email}</td>
//                   <td>{c.skills}</td>
//                   <td>{c.experience} yrs</td>
//                   <td>{c.score ?? "N/A"}</td>
//                   <td>{c.badge ?? "-"}</td>
//                   <td>
//                     <button
//                       className="btn btn-sm btn-success"
//                       onClick={() => navigate(`/hr/candidates/${c.id}`)}
//                     >
//                       View Details
//                     </button>
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="8" className="text-center text-muted">No candidates found</td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>

//       <button className="btn btn-secondary mt-3" onClick={() => navigate("/hr/dashboard")}>
//         Back to Dashboard
//       </button>
//     </div>
//   );
// };

// export default HRCandidateList;

// mainnnnnnnnnnnnnnnnnnn
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

const HRCandidateList = () => {
  const navigate = useNavigate();
  const [hr, setHr] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);

  const [skills, setSkills] = useState("");
  const [experienceLevel, setExperienceLevel] = useState("All");
  const [minScore, setMinScore] = useState("");

  useEffect(() => {
    api.get("/hrs/dashboard")
      .then((res) => {
        if (res.data?.hr) {
          setHr(res.data.hr);
          fetchCandidates();
        } else {
          navigate("/hr/login");
        }
      })
      .catch(() => navigate("/hr/login"));
  }, [navigate]);

  const fetchCandidates = async (params = {}) => {
    try {
      const res = await api.get("/hrs/candidates", { params });
      setCandidates(res.data.candidates || []);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch candidates.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchCandidates({ skills, experienceLevel, minScore });
  };

  const handleClear = () => {
    setSkills("");
    setExperienceLevel("All");
    setMinScore("");
    fetchCandidates();
  };

  if (loading) return <div className="container mt-5">Loading...</div>;

  return (
    <div className="container mt-5">
      <h2>Browse Candidates</h2>

      <div className="alert alert-info">
        <strong>Current Plan:</strong>{" "}
        {!hr?.planDisplay ? "No Active Plan" : hr.planDisplay}{" "}
        {hr?.remainingViews !== undefined && `(${hr.remainingViews} views remaining)`}
        <button
          className="btn btn-sm btn-primary ms-3"
          onClick={() => navigate("/payments/plans")}
        >
          Purchase / Upgrade Plan
        </button>
      </div>

      <form onSubmit={handleSearch} className="row g-3 mb-4">
        <div className="col-md-4">
          <input
            type="text"
            className="form-control"
            placeholder="Skills"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
          />
        </div>
        <div className="col-md-3">
          <select
            className="form-control"
            value={experienceLevel}
            onChange={(e) => setExperienceLevel(e.target.value)}
          >
            <option value="All">All Experience</option>
            <option value="Fresher">Fresher</option>
            <option value="Experienced">Experienced</option>
          </select>
        </div>
        <div className="col-md-2">
          <input
            type="number"
            className="form-control"
            placeholder="Min Score"
            value={minScore}
            onChange={(e) => setMinScore(e.target.value)}
          />
        </div>
        <div className="col-md-3">
          <button type="submit" className="btn btn-primary me-2">Search</button>
          <button type="button" className="btn btn-secondary" onClick={handleClear}>Clear</button>
        </div>
      </form>

      <div className="table-responsive">
        <table className="table table-bordered table-hover">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Skills</th>
              <th>Experience</th>
              <th>Score</th>
              <th>Badge</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {candidates.length > 0 ? (
              candidates.map((c) => (
                <tr key={c.id}>
                  <td>{c.id}</td>
                  <td>{c.fullName}</td>
                  <td>{c.email}</td>
                  <td>{c.skills}</td>
                  <td>{c.experience} yrs</td>
                  <td>{c.score ?? "N/A"}</td>
                  <td>{c.badge ?? "-"}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-success"
                      onClick={() => navigate(`/hr/candidates/${c.id}`)}
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="text-center text-muted">No candidates found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <button className="btn btn-secondary mt-3" onClick={() => navigate("/hr/dashboard")}>
        Back to Dashboard
      </button>
    </div>
  );
};

export default HRCandidateList;

// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../../services/api";

// const HRCandidateList = () => {
//   const navigate = useNavigate();
//   const [hr, setHr] = useState(null);
//   const [candidates, setCandidates] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const [skills, setSkills] = useState("");
//   const [experienceLevel, setExperienceLevel] = useState("All");
//   const [minScore, setMinScore] = useState("");

//   // Fetch HR session and candidates
//   useEffect(() => {
//     api.get("/hrs/dashboard")
//       .then((res) => {
//         if (res.data?.hr) {
//           setHr(res.data.hr);
//           fetchCandidates();
//         } else {
//           navigate("/hr/login");
//         }
//       })
//       .catch(() => navigate("/hr/login"));
//   }, [navigate]);

//   // Fetch candidates (with optional filters)
//   const fetchCandidates = async (params = {}) => {
//     try {
//       const res = await api.get("/hrs/candidates/search", { params });
//       setCandidates(res.data.candidates || []);
//     } catch (err) {
//       console.error(err);
//       alert("Failed to fetch candidates.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSearch = (e) => {
//     e.preventDefault();
//     fetchCandidates({ skills, experienceLevel, minScore });
//   };

//   const handleClear = () => {
//     setSkills("");
//     setExperienceLevel("All");
//     setMinScore("");
//     fetchCandidates();
//   };

//   if (loading) return <div className="container mt-5">Loading...</div>;

//   return (
//     <div className="container mt-5">
//       <h2>Browse Candidates</h2>

//       <div className="alert alert-info d-flex justify-content-between align-items-center">
//         <div>
//           <strong>Current Plan:</strong>{" "}
//           {!hr?.planDisplay ? "No Active Plan" : hr.planDisplay}{" "}
//           {hr?.remainingViews !== undefined && `(${hr.remainingViews} views remaining)`}
//         </div>

//         <button
//           className="btn btn-sm btn-primary"
//           onClick={() => navigate("/payments/plans")}
//         >
//           Purchase / Upgrade Plan
//         </button>
//       </div>

//       {/* Search Form */}
//       <form onSubmit={handleSearch} className="row g-3 mb-4">
//         <div className="col-md-4">
//           <input
//             type="text"
//             className="form-control"
//             placeholder="Skills"
//             value={skills}
//             onChange={(e) => setSkills(e.target.value)}
//           />
//         </div>
//         <div className="col-md-3">
//           <select
//             className="form-control"
//             value={experienceLevel}
//             onChange={(e) => setExperienceLevel(e.target.value)}
//           >
//             <option value="All">All Experience</option>
//             <option value="Fresher">Fresher</option>
//             <option value="Experienced">Experienced</option>
//           </select>
//         </div>
//         <div className="col-md-2">
//           <input
//             type="number"
//             className="form-control"
//             placeholder="Min Score"
//             value={minScore}
//             onChange={(e) => setMinScore(e.target.value)}
//           />
//         </div>
//         <div className="col-md-3">
//           <button type="submit" className="btn btn-primary me-2">Search</button>
//           <button type="button" className="btn btn-secondary" onClick={handleClear}>Clear</button>
//         </div>
//       </form>

//       {/* Candidates Table */}
//       <div className="table-responsive">
//         <table className="table table-bordered table-hover">
//           <thead className="table-dark">
//             <tr>
//               <th>ID</th>
//               <th>Name</th>
//               <th>Email</th>
//               <th>Skills</th>
//               <th>Experience</th>
//               <th>Score</th>
//               <th>Badge</th>
//               <th>Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {candidates.length > 0 ? candidates.map((c) => (
//               <tr key={c.id}>
//                 <td>{c.id}</td>
//                 <td>{c.fullName}</td>
//                 <td>{c.email}</td>
//                 <td>{c.skills}</td>
//                 <td>{c.experience} yrs</td>
//                 <td>{c.score ?? "N/A"}</td>
//                 <td>{c.badge ?? "-"}</td>
//                 <td>
//                   <button
//                     className="btn btn-sm btn-success"
//                     onClick={async () => {
//                       try {
//                         const res = await api.get(`/hrs/candidates/${c.id}`);
//                         if (res.data?.candidate) navigate(`/hr/candidates/${c.id}`);
//                       } catch (err) {
//                         if (err.response?.status === 403)
//                           navigate("/payments/plans", { state: { fromCandidateId: c.id } });
//                         else if (err.response?.status === 401)
//                           navigate("/hr/login");
//                         else alert("Failed to load candidate");
//                       }
//                     }}
//                   >
//                     View Details
//                   </button>
//                 </td>
//               </tr>
//             )) : (
//               <tr>
//                 <td colSpan="8" className="text-center text-muted">No candidates found</td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>

//       <button className="btn btn-secondary mt-3" onClick={() => navigate("/hr/dashboard")}>
//         Back to Dashboard
//       </button>
//     </div>
//   );
// };

// export default HRCandidateList;
