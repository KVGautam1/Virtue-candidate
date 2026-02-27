// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import axios from "axios";

// const HrCandidateDetails = () => {
//   const { id } = useParams(); // candidate ID from URL
//   const navigate = useNavigate();

//   const [candidate, setCandidate] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     axios
//       .get(`http://localhost:8080/api/admin/candidates/${id}`, { withCredentials: true })
//       .then((res) => {
//         setCandidate(res.data.candidate);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error(err);
//         setError("Failed to load candidate details.");
//         setLoading(false);
//       });
//   }, [id]);

//   if (loading) return <div className="container mt-5">Loading...</div>;
//   if (error) return <div className="container mt-5 text-danger">{error}</div>;

//   return (
//     <div className="container mt-5">
//       <h2>Candidate Full Profile</h2>

//       <div className="alert alert-success">
//         ✓ You have successfully accessed this candidate's full details
//       </div>

//       <div className="card">
//         <div className="card-header bg-primary text-white">
//           <h4>{candidate.fullName}</h4>
//         </div>
//         <div className="card-body">
//           <div className="row">
//             <div className="col-md-6">
//               <h5>Personal Information</h5>
//               <p><strong>Email:</strong> {candidate.email}</p>
//               <p><strong>Phone:</strong> {candidate.phoneNumber}</p>
//               <p><strong>Alternate Phone:</strong> {candidate.alternatePhoneNumber}</p>
//               <p><strong>Gender:</strong> {candidate.gender}</p>
//               <p><strong>Location:</strong> {candidate.city}, {candidate.state}</p>
//             </div>

//             <div className="col-md-6">
//               <h5>Professional Information</h5>
//               <p><strong>Experience:</strong> {candidate.experience} years</p>
//               <p><strong>Skills:</strong> {candidate.skills}</p>
//               <p><strong>Badge:</strong> <span className="badge bg-success">{candidate.badge}</span></p>
//               <p><strong>Highest Education:</strong> {candidate.highestEducation}</p>
//               <p><strong>College/University:</strong> {candidate.collegeUniversity}</p>
//               <p><strong>Year of Graduation:</strong> {candidate.yearOfGraduation}</p>
//             </div>
//           </div>

//           <hr />

//           <div className="mt-3">
//             <h5>Resume</h5>
//             {candidate.resumePath ? (
//               <a
//                 href={`http://localhost:8080/api/candidates/file/${candidate.resumePath}`}
//                 className="btn btn-sm btn-outline-primary"
//                 target="_blank"
//                 rel="noopener noreferrer"
//               >
//                 Download Resume
//               </a>
//             ) : (
//               <p className="text-muted">No resume uploaded</p>
//             )}
//           </div>
//         </div>
//       </div>

//       <div className="mt-4">
//         <button
//           className="btn btn-secondary me-2"
//           onClick={() => navigate("/hr/candidates")}
//         >
//           Back to Candidates
//         </button>
//         <button
//           className="btn btn-info"
//           onClick={() => navigate("/hr/dashboard")}
//         >
//           Dashboard
//         </button>
//       </div>
//     </div>
//   );
// };

// export default HrCandidateDetails;


// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import axios from "axios";

// const HrCandidateDetails = () => {
//   const { id } = useParams(); // candidate ID from URL
//   const navigate = useNavigate();

//   const [candidate, setCandidate] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     axios
//       .get(`http://localhost:8080/api/hrs/viewCandidateDetails/${id}`, { withCredentials: true })
//       .then((res) => {
//         setCandidate(res.data.candidate);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error(err);
//         if (err.response?.data?.redirectTo) {
//           navigate(err.response.data.redirectTo);
//         } else {
//           setError(err.response?.data?.error || "Failed to load candidate details.");
//         }
//         setLoading(false);
//       });
//   }, [id, navigate]);

//   if (loading) return <div className="container mt-5">Loading...</div>;
//   if (error) return <div className="container mt-5 text-danger">{error}</div>;

//   return (
//     <div className="container mt-5">
//       <h2>Candidate Full Profile</h2>

//       <div className="alert alert-success">
//         ✓ You have successfully accessed this candidate's full details
//       </div>

//       <div className="card">
//         <div className="card-header bg-primary text-white">
//           <h4>{candidate.fullName}</h4>
//         </div>
//         <div className="card-body">
//           <div className="row">
//             <div className="col-md-6">
//               <h5>Personal Information</h5>
//               <p><strong>Email:</strong> {candidate.email}</p>
//               <p><strong>Phone:</strong> {candidate.phoneNumber}</p>
//               <p><strong>Alternate Phone:</strong> {candidate.alternatePhoneNumber}</p>
//               <p><strong>Gender:</strong> {candidate.gender}</p>
//               <p><strong>Location:</strong> {candidate.city}, {candidate.state}</p>
//             </div>

//             <div className="col-md-6">
//               <h5>Professional Information</h5>
//               <p><strong>Experience:</strong> {candidate.experience} years</p>
//               <p><strong>Skills:</strong> {candidate.skills}</p>
//               <p><strong>Badge:</strong> <span className="badge bg-success">{candidate.badge}</span></p>
//               <p><strong>Highest Education:</strong> {candidate.highestEducation}</p>
//               <p><strong>College/University:</strong> {candidate.collegeUniversity}</p>
//               <p><strong>Year of Graduation:</strong> {candidate.yearOfGraduation}</p>
//             </div>
//           </div>

//           <hr />

//           <div className="mt-3">
//             <h5>Resume</h5>
//             {candidate.resumePath ? (
//               <a
//                 href={`http://localhost:8080/api/hrs/download/resume/${candidate.id}`}
//                 className="btn btn-sm btn-outline-primary"
//                 target="_blank"
//                 rel="noopener noreferrer"
//               >
//                 Download Resume
//               </a>
//             ) : (
//               <p className="text-muted">No resume uploaded</p>
//             )}
//           </div>
//         </div>
//       </div>

//       <div className="mt-4">
//         <button className="btn btn-secondary me-2" onClick={() => navigate("/hr/candidates")}>
//           Back to Candidates
//         </button>
//         <button className="btn btn-info" onClick={() => navigate("/hr/dashboard")}>
//           Dashboard
//         </button>
//       </div>
//     </div>
//   );
// };

// export default HrCandidateDetails;


// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import axios from "axios";

// const HrCandidateDetails = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const [candidate, setCandidate] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     axios
//       .get(`http://localhost:8080/api/hrs/viewCandidateDetails/${id}`, { withCredentials: true })
//       .then((res) => {
//         setCandidate(res.data.candidate);
//         setLoading(false);
//       })
//       .catch((err) => {
//         if (err.response?.data?.redirectTo) {
//           navigate(err.response.data.redirectTo);
//         } else {
//           setError(err.response?.data?.error || "Failed to load candidate details.");
//         }
//         setLoading(false);
//       });
//   }, [id, navigate]);

//   if (loading) return <div className="container mt-5">Loading...</div>;
//   if (error) return <div className="container mt-5 text-danger">{error}</div>;

//   return (
//     <div className="container mt-5">
//       <h2>Candidate Full Profile</h2>

//       <div className="alert alert-success">
//         ✓ You have successfully accessed this candidate's full details
//       </div>

//       <div className="card">
//         <div className="card-header bg-primary text-white">
//           <h4>{candidate.fullName}</h4>
//         </div>
//         <div className="card-body">
//           <div className="row">
//             <div className="col-md-6">
//               <h5>Personal Information</h5>
//               <p><strong>Email:</strong> {candidate.email}</p>
//               <p><strong>Phone:</strong> {candidate.phoneNumber}</p>
//               <p><strong>Alternate Phone:</strong> {candidate.alternatePhoneNumber}</p>
//               <p><strong>Gender:</strong> {candidate.gender}</p>
//               <p><strong>Location:</strong> {candidate.city}, {candidate.state}</p>
//             </div>

//             <div className="col-md-6">
//               <h5>Professional Information</h5>
//               <p><strong>Experience:</strong> {candidate.experience} years</p>
//               <p><strong>Skills:</strong> {candidate.skills}</p>
//               <p><strong>Badge:</strong> <span className="badge bg-success">{candidate.badge}</span></p>
//               <p><strong>Highest Education:</strong> {candidate.highestEducation}</p>
//               <p><strong>College/University:</strong> {candidate.collegeUniversity}</p>
//               <p><strong>Year of Graduation:</strong> {candidate.yearOfGraduation}</p>
//             </div>
//           </div>

//           <hr />

//           <div className="mt-3">
//             <h5>Resume</h5>
//             {candidate.resumePath ? (
//               <a
//                 href={`http://localhost:8080/api/hrs/download/resume/${candidate.id}`}
//                 className="btn btn-sm btn-outline-primary"
//                 target="_blank"
//                 rel="noopener noreferrer"
//               >
//                 Download Resume
//               </a>
//             ) : (
//               <p className="text-muted">No resume uploaded</p>
//             )}
//           </div>
//         </div>
//       </div>

//       <div className="mt-4">
//         <button className="btn btn-secondary me-2" onClick={() => navigate("/hr/candidates")}>
//           Back to Candidates
//         </button>
//         <button className="btn btn-info" onClick={() => navigate("/hr/dashboard")}>
//           Dashboard
//         </button>
//       </div>
//     </div>
//   );
// };

// export default HrCandidateDetails;


// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import api from "../../services/api";

// function HrCandidateDetails() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [candidate, setCandidate] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     api
//       .get(`/hrs/candidates/${id}`)
//       .then((res) => {
//         setCandidate(res.data.candidate);
//         setLoading(false);
//       })
//       .catch((err) => {
//         if (err.response?.status === 403) {
//           // 🔥 Plan exhausted → redirect to payment
//           navigate("/payments/plans", {
//             state: { fromCandidateId: id }
//           });
//         } else if (err.response?.status === 401) {
//           navigate("/hr/login");
//         } else {
//           setError("Failed to load candidate details");
//         }
//         setLoading(false);
//       });
//   }, [id, navigate]);

//   if (loading) return <h3>Loading...</h3>;
//   if (error) return <h3>{error}</h3>;

//   return (
//     <div>
//       <h2>Candidate Details</h2>
//       <p><b>Name:</b> {candidate.fullName}</p>
//       <p><b>Email:</b> {candidate.email}</p>
//       <p><b>Skills:</b> {candidate.skills}</p>
//     </div>
//   );
// }

// export default HrCandidateDetails;


// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import api from "../../services/api";

// function HrCandidateDetails() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [candidate, setCandidate] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const loadCandidate = async () => {
//       try {
//         const res = await api.get(`/hrs/candidates/${id}`);
//         setCandidate(res.data.candidate);
//       } catch (err) {
//         if (err.response?.status === 403) {
//           // 🔥 No plan / views exhausted
//           navigate("/payments/plans", {
//             state: { fromCandidateId: id }
//           });
//         } else if (err.response?.status === 401) {
//           navigate("/hr/login");
//         } else {
//           setError("Failed to load candidate details");
//         }
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadCandidate();
//   }, [id, navigate]);

//   if (loading) return <h3>Loading...</h3>;
//   if (error) return <h3 className="text-danger">{error}</h3>;
//   if (!candidate) return <h3>No candidate data found</h3>;

//   return (
//     <div className="container mt-4">
//       <h2>Candidate Details</h2>

//       <div className="card mt-3">
//         <div className="card-body">
//           <p><b>Name:</b> {candidate.fullName}</p>
//           <p><b>Email:</b> {candidate.email}</p>
//           <p><b>Skills:</b> {candidate.skills}</p>
//           <p><b>Experience:</b> {candidate.experience} yrs</p>
//           <p><b>Score:</b> {candidate.score ?? "N/A"}</p>
//           <p><b>Badge:</b> {candidate.badge ?? "-"}</p>

//           <button
//             className="btn btn-secondary mt-3"
//             onClick={() => navigate("/hr/candidates")}
//           >
//             Back to Candidates
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default HrCandidateDetails;


import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../services/api";

function HrCandidateDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [candidate, setCandidate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadCandidate = async () => {
      try {
        const res = await api.get(`/hrs/candidates/${id}`);
        setCandidate(res.data.candidate);
      } catch (err) {
        if (err.response?.status === 403) {
          // 🔥 No plan / views exhausted
          navigate("/payments/plans", {
            state: { fromCandidateId: id }
          });
        } else if (err.response?.status === 401) {
          navigate("/hr/login");
        } else {
          setError("Failed to load candidate details");
        }
      } finally {
        setLoading(false);
      }
    };

    loadCandidate();
  }, [id, navigate]);

  if (loading) return <h3>Loading...</h3>;
  if (error) return <h3 className="text-danger">{error}</h3>;
  if (!candidate) return <h3>No candidate data found</h3>;

  return (
    <div className="container mt-4">
      <h2>Candidate Details</h2>

      <div className="card mt-3">
        <div className="card-body">
          <p><b>Name:</b> {candidate.fullName}</p>
          <p><b>Email:</b> {candidate.email}</p>
          <p><b>Skills:</b> {candidate.skills}</p>
          <p><b>Experience:</b> {candidate.experience} yrs</p>
          <p><b>Score:</b> {candidate.score ?? "N/A"}</p>
          <p><b>Badge:</b> {candidate.badge ?? "-"}</p>

          <button
            className="btn btn-secondary mt-3"
            onClick={() => navigate("/hr/candidates")}
          >
            Back to Candidates
          </button>
        </div>
      </div>
    </div>
  );
}

export default HrCandidateDetails;

// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate, useLocation } from "react-router-dom";
// import api from "../../services/api";

// function HrCandidateDetails() {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [candidate, setCandidate] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const candidateId = location.state?.fromCandidateId || id;

//     const loadCandidate = async () => {
//       try {
//         const res = await api.get(`/hrs/candidates/${candidateId}`);
//         setCandidate(res.data.candidate);
//       } catch (err) {
//         if (err.response?.status === 403) {
//           navigate("/payments/plans", { state: { fromCandidateId: candidateId } });
//         } else if (err.response?.status === 401) {
//           navigate("/hr/login");
//         } else {
//           setError("Failed to load candidate details");
//         }
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadCandidate();
//   }, [id, location.state, navigate]);

//   if (loading) return <h3>Loading...</h3>;
//   if (error) return <h3 className="text-danger">{error}</h3>;
//   if (!candidate) return <h3>No candidate data found</h3>;

//   return (
//     <div className="container mt-4">
//       <h2>Candidate Details</h2>
//       <div className="card mt-3">
//         <div className="card-body">
//           <p><b>Name:</b> {candidate.fullName}</p>
//           <p><b>Email:</b> {candidate.email}</p>
//           <p><b>Skills:</b> {candidate.skills}</p>
//           <p><b>Experience:</b> {candidate.experience} yrs</p>
//           <p><b>Score:</b> {candidate.score ?? "N/A"}</p>
//           <p><b>Badge:</b> {candidate.badge ?? "-"}</p>

//           <button className="btn btn-secondary mt-3" onClick={() => navigate("/hr/candidates")}>
//             Back to Candidates
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default HrCandidateDetails;
