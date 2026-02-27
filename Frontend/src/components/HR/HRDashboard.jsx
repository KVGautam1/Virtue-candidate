// // import React from "react";

// // const HRDashboard = ({ hr }) => {
// //   return (
// //     <div className="container mx-auto p-6">
// //       <h2 className="text-2xl font-semibold mb-6">
// //         Welcome, <span>{hr.fullName}</span>!
// //       </h2>

// //       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
// //         {/* Profile Card */}
// //         <div className="bg-white shadow rounded-lg p-6">
// //           <div className="bg-blue-600 text-white p-3 rounded-t-lg">
// //             <h5 className="text-lg font-semibold">Profile Information</h5>
// //           </div>
// //           <div className="mt-4 space-y-2 text-gray-700">
// //             <p>
// //               <strong>Company:</strong> {hr.companyName}
// //             </p>
// //             <p>
// //               <strong>Job Title:</strong> {hr.jobTitle}
// //             </p>
// //             <p>
// //               <strong>Email:</strong> {hr.email}
// //             </p>
// //             <p>
// //               <strong>Phone:</strong> {hr.phoneNumber}
// //             </p>
// //             <p>
// //               <strong>Industry:</strong> {hr.industry}
// //             </p>
// //             <p>
// //               <strong>Location:</strong> {hr.city}, {hr.state}
// //             </p>
// //             <p>
// //               <strong>Verified:</strong>{" "}
// //               {hr.verified ? (
// //                 <span className="inline-block bg-green-500 text-white px-2 py-1 rounded">
// //                   Yes
// //                 </span>
// //               ) : (
// //                 <span className="inline-block bg-yellow-400 text-black px-2 py-1 rounded">
// //                   Pending
// //                 </span>
// //               )}
// //             </p>
// //           </div>
// //         </div>

// //         {/* Plan Card */}
// //         <div className="bg-white shadow rounded-lg p-6">
// //           <div className="bg-green-600 text-white p-3 rounded-t-lg">
// //             <h5 className="text-lg font-semibold">Current Plan</h5>
// //           </div>
// //           <div className="mt-4 space-y-4 text-gray-700">
// //             {!hr.planType && (
// //               <div className="text-center">
// //                 <h4 className="text-gray-400 text-xl">No Active Plan</h4>
// //                 <p>Purchase a plan to start viewing candidate details</p>
// //                 <a
// //                   href="/payments/plans"
// //                   className="inline-block mt-2 px-4 py-2 bg-green-600 text-white rounded"
// //                 >
// //                   Browse Plans
// //                 </a>
// //               </div>
// //             )}

// //             {hr.planType === "MONTHLY_UNLIMITED" && (
// //               <div>
// //                 <h4 className="text-green-600 font-semibold">Monthly Unlimited</h4>
// //                 <p>
// //                   <strong>Status:</strong>{" "}
// //                   {hr.planExpiryDate && new Date(hr.planExpiryDate) > new Date() ? (
// //                     <span className="inline-block bg-green-500 text-white px-2 py-1 rounded">
// //                       Active
// //                     </span>
// //                   ) : (
// //                     <span className="inline-block bg-red-500 text-white px-2 py-1 rounded">
// //                       Expired
// //                     </span>
// //                   )}
// //                 </p>
// //                 <p>
// //                   <strong>Expires:</strong>{" "}
// //                   {hr.planExpiryDate
// //                     ? new Date(hr.planExpiryDate).toLocaleString()
// //                     : "N/A"}
// //                 </p>
// //                 <p>
// //                   <strong>Access:</strong> Unlimited candidate views
// //                 </p>
// //                 <a
// //                   href="/payments/plans"
// //                   className="inline-block mt-2 px-4 py-2 bg-blue-600 text-white rounded"
// //                 >
// //                   Renew Plan
// //                 </a>
// //               </div>
// //             )}

// //             {hr.planType === "TEN_CANDIDATES" && (
// //               <div>
// //                 <h4 className="text-blue-600 font-semibold">10 Candidates Plan</h4>
// //                 <p>
// //                   <strong>Remaining Views:</strong>{" "}
// //                   <span className="inline-block bg-blue-500 text-white px-2 py-1 rounded">
// //                     {hr.remainingViews}
// //                   </span>
// //                 </p>
// //                 <p>
// //                   <strong>Access:</strong> View-based (no expiry)
// //                 </p>
// //                 <div className="w-full bg-gray-200 rounded-full h-4">
// //                   <div
// //                     className="bg-blue-500 h-4 rounded-full text-center text-white text-xs"
// //                     style={{ width: `${hr.remainingViews * 10}%` }}
// //                   >
// //                     {hr.remainingViews} left
// //                   </div>
// //                 </div>
// //                 <a
// //                   href="/payments/plans"
// //                   className="inline-block mt-2 px-4 py-2 bg-blue-600 text-white rounded"
// //                 >
// //                   Buy More Views
// //                 </a>
// //               </div>
// //             )}

// //             {hr.planType === "SINGLE_CANDIDATE" && (
// //               <div>
// //                 <h4 className="text-teal-600 font-semibold">Single Candidate Plan</h4>
// //                 <p>
// //                   <strong>Remaining Views:</strong>{" "}
// //                   <span className="inline-block bg-teal-500 text-white px-2 py-1 rounded">
// //                     {hr.remainingViews}
// //                   </span>
// //                 </p>
// //                 <p>
// //                   <strong>Access:</strong> Pay-per-view
// //                 </p>
// //                 <a
// //                   href="/payments/plans"
// //                   className="inline-block mt-2 px-4 py-2 bg-green-600 text-white rounded"
// //                 >
// //                   Purchase More
// //                 </a>
// //               </div>
// //             )}
// //           </div>
// //         </div>
// //       </div>

// //       {/* Quick Actions */}
// //       <div className="mt-6 bg-white shadow rounded-lg">
// //         <div className="bg-gray-800 text-white p-3 rounded-t-lg">
// //           <h5 className="text-lg font-semibold">Quick Actions</h5>
// //         </div>
// //         <div className="p-4 space-x-3">
// //           <a
// //             href="/hrs/candidates"
// //             className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
// //           >
// //             Browse Candidates
// //           </a>
// //           <a
// //             href="/payments/plans"
// //             className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
// //           >
// //             View Plans
// //           </a>
// //           <a
// //             href="/payments/history"
// //             className="px-4 py-2 bg-teal-500 text-white rounded hover:bg-teal-600"
// //           >
// //             Payment History
// //           </a>
// //           <a
// //             href="/hrs/logout"
// //             className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
// //           >
// //             Logout
// //           </a>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default HRDashboard;


// import React from "react";
// import { Link } from "react-router-dom";

// function HRDashboard({ hr }) {
//   if (!hr) {
//     return <div className="container mt-5">Not logged in</div>;
//   }

//   return (
//     <div className="container mt-5">
//       <h2>
//         Welcome, <span>{hr.fullName}</span>!
//       </h2>

//       <div className="row mt-4">
//         {/* Profile Card */}
//         <div className="col-md-6">
//           <div className="card">
//             <div className="card-header bg-primary text-white">
//               <h5>Profile Information</h5>
//             </div>
//             <div className="card-body">
//               <p><strong>Company:</strong> {hr.companyName}</p>
//               <p><strong>Job Title:</strong> {hr.jobTitle}</p>
//               <p><strong>Email:</strong> {hr.email}</p>
//               <p><strong>Phone:</strong> {hr.phoneNumber}</p>
//               <p><strong>Industry:</strong> {hr.industry}</p>
//               <p>
//                 <strong>Location:</strong> {hr.city}, {hr.state}
//               </p>
//               <p>
//                 <strong>Verified:</strong>{" "}
//                 {hr.verified ? (
//                   <span className="badge bg-success">Yes</span>
//                 ) : (
//                   <span className="badge bg-warning">Pending</span>
//                 )}
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Plan Card */}
//         <div className="col-md-6">
//           <div className="card">
//             <div className="card-header bg-success text-white">
//               <h5>Current Plan</h5>
//             </div>
//             <div className="card-body">

//               {/* No Plan */}
//               {!hr.planType && (
//                 <>
//                   <h4 className="text-muted">No Active Plan</h4>
//                   <p>Purchase a plan to start viewing candidate details</p>
//                   <Link to="/payments/plans" className="btn btn-success">
//                     Browse Plans
//                   </Link>
//                 </>
//               )}

//               {/* Monthly Unlimited */}
//               {hr.planType === "MONTHLY_UNLIMITED" && (
//                 <>
//                   <h4 className="text-success">Monthly Unlimited</h4>
//                   <p>
//                     <strong>Status:</strong>{" "}
//                     {hr.planExpiryDate &&
//                     new Date(hr.planExpiryDate) > new Date() ? (
//                       <span className="badge bg-success">Active</span>
//                     ) : (
//                       <span className="badge bg-danger">Expired</span>
//                     )}
//                   </p>
//                   <p>
//                     <strong>Expires:</strong>{" "}
//                     {new Date(hr.planExpiryDate).toLocaleString()}
//                   </p>
//                   <p><strong>Access:</strong> Unlimited candidate views</p>
//                   <Link to="/payments/plans" className="btn btn-primary">
//                     Renew Plan
//                   </Link>
//                 </>
//               )}

//               {/* Ten Candidates Plan */}
//               {hr.planType === "TEN_CANDIDATES" && (
//                 <>
//                   <h4 className="text-primary">10 Candidates Plan</h4>
//                   <p>
//                     <strong>Remaining Views:</strong>{" "}
//                     <span className="badge bg-primary">
//                       {hr.remainingViews}
//                     </span>
//                   </p>
//                   <p><strong>Access:</strong> View-based (no expiry)</p>
//                   <div className="progress">
//                     <div
//                       className="progress-bar"
//                       role="progressbar"
//                       style={{ width: `${hr.remainingViews * 10}%` }}
//                     >
//                       {hr.remainingViews} left
//                     </div>
//                   </div>
//                   <Link to="/payments/plans" className="btn btn-primary mt-3">
//                     Buy More Views
//                   </Link>
//                 </>
//               )}

//               {/* Single Candidate Plan */}
//               {hr.planType === "SINGLE_CANDIDATE" && (
//                 <>
//                   <h4 className="text-info">Single Candidate Plan</h4>
//                   <p>
//                     <strong>Remaining Views:</strong>{" "}
//                     <span className="badge bg-info">
//                       {hr.remainingViews}
//                     </span>
//                   </p>
//                   <p><strong>Access:</strong> Pay-per-view</p>
//                   <Link to="/payments/plans" className="btn btn-success">
//                     Purchase More
//                   </Link>
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Quick Actions */}
//       <div className="row mt-4">
//         <div className="col-md-12">
//           <div className="card">
//             <div className="card-header bg-dark text-white">
//               <h5>Quick Actions</h5>
//             </div>
//             <div className="card-body">
//               <Link to="/hr/candidates" className="btn btn-primary me-2">
//                 Browse Candidates
//               </Link>
//               <Link to="/payments/plans" className="btn btn-success me-2">
//                 View Plans
//               </Link>
//               <Link to="/payments/history" className="btn btn-info me-2">
//                 Payment History
//               </Link>
//               <Link to="/hr/logout" className="btn btn-danger">
//                 Logout
//               </Link>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default HRDashboard;


// import React, { useEffect, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import api from "../../services/api";

// function HRDashboard() {
//   const [hr, setHr] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     api.get("/hrs/dashboard")
//       .then((res) => {
//         setHr(res.data.hr);
//         setLoading(false);
//       })
//       .catch(() => {
//         navigate("/hr/login");
//       });
//   }, [navigate]);

//   if (loading) {
//     return <div className="container mt-5">Loading...</div>;
//   }

//   if (!hr) {
//     return <div className="container mt-5">Not logged in</div>;
//   }

//   return (
//     <div className="container mt-5">
//       <h2>
//         Welcome, <span>{hr.fullName}</span>!
//       </h2>

//       <div className="row mt-4">
//         {/* Profile Card */}
//         <div className="col-md-6">
//           <div className="card">
//             <div className="card-header bg-primary text-white">
//               <h5>Profile Information</h5>
//             </div>
//             <div className="card-body">
//               <p><strong>Company:</strong> {hr.companyName}</p>
//               <p><strong>Job Title:</strong> {hr.jobTitle}</p>
//               <p><strong>Email:</strong> {hr.email}</p>
//               <p><strong>Phone:</strong> {hr.phoneNumber}</p>
//               <p><strong>Industry:</strong> {hr.industry}</p>
//               <p><strong>Location:</strong> {hr.city}, {hr.state}</p>
//               <p>
//                 <strong>Verified:</strong>{" "}
//                 {hr.verified ? (
//                   <span className="badge bg-success">Yes</span>
//                 ) : (
//                   <span className="badge bg-warning">Pending</span>
//                 )}
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Plan Card */}
//         <div className="col-md-6">
//           <div className="card">
//             <div className="card-header bg-success text-white">
//               <h5>Current Plan</h5>
//             </div>
//             <div className="card-body">

//               {!hr.planType && (
//                 <>
//                   <h4 className="text-muted">No Active Plan</h4>
//                   <p>Purchase a plan to start viewing candidate details</p>
//                   <Link to="/payments/plans" className="btn btn-success">
//                     Browse Plans
//                   </Link>
//                 </>
//               )}

//               {hr.planType === "MONTHLY_UNLIMITED" && (
//                 <>
//                   <h4 className="text-success">Monthly Unlimited</h4>
//                   <p>
//                     <strong>Status:</strong>{" "}
//                     {hr.planExpiryDate &&
//                     new Date(hr.planExpiryDate) > new Date() ? (
//                       <span className="badge bg-success">Active</span>
//                     ) : (
//                       <span className="badge bg-danger">Expired</span>
//                     )}
//                   </p>
//                   <p>
//                     <strong>Expires:</strong>{" "}
//                     {new Date(hr.planExpiryDate).toLocaleString()}
//                   </p>
//                   <Link to="/payments/plans" className="btn btn-primary">
//                     Renew Plan
//                   </Link>
//                 </>
//               )}

//               {hr.planType === "TEN_CANDIDATES" && (
//                 <>
//                   <h4 className="text-primary">10 Candidates Plan</h4>
//                   <p>
//                     <strong>Remaining Views:</strong>{" "}
//                     <span className="badge bg-primary">
//                       {hr.remainingViews}
//                     </span>
//                   </p>
//                   <div className="progress">
//                     <div
//                       className="progress-bar"
//                       style={{ width: `${hr.remainingViews * 10}%` }}
//                     >
//                       {hr.remainingViews} left
//                     </div>
//                   </div>
//                 </>
//               )}

//               {hr.planType === "SINGLE_CANDIDATE" && (
//                 <>
//                   <h4 className="text-info">Single Candidate Plan</h4>
//                   <p>
//                     <strong>Remaining Views:</strong>{" "}
//                     <span className="badge bg-info">
//                       {hr.remainingViews}
//                     </span>
//                   </p>
//                 </>
//               )}

//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Quick Actions */}
//       <div className="row mt-4">
//         <div className="col-md-12">
//           <div className="card">
//             <div className="card-header bg-dark text-white">
//               <h5>Quick Actions</h5>
//             </div>
//             <div className="card-body">
//               <Link to="/hr/candidates" className="btn btn-primary me-2">
//                 Browse Candidates
//               </Link>
//               <Link to="/payments/plans" className="btn btn-success me-2">
//                 View Plans
//               </Link>
//               <Link to="/payments/history" className="btn btn-info me-2">
//                 Payment History
//               </Link>
//               <Link to="/hr/logout" className="btn btn-danger">
//                 Logout
//               </Link>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default HRDashboard;


// import React, { useEffect, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";

// function HRDashboard() {
//   const [hr, setHr] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   // 🔐 AUTH CHECK (same pattern as Candidate)
//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");

//     if (!storedUser) {
//       navigate("/hr/login");
//       return;
//     }

//     let parsedUser;
//     try {
//       parsedUser = JSON.parse(storedUser);
//     } catch (err) {
//       console.error("Invalid user data in localStorage");
//       localStorage.clear();
//       navigate("/hr/login");
//       return;
//     }

//     // ✅ Role check
//     if (parsedUser.role !== "HR") {
//       localStorage.clear();
//       navigate("/hr/login");
//       return;
//     }

//     setHr(parsedUser);
//     setLoading(false);
//   }, [navigate]);

//   // ⏳ Loading state
//   if (loading) {
//     return <div className="container mt-5">Loading...</div>;
//   }

//   // 🚫 Safety check
//   if (!hr) {
//     return <div className="container mt-5">Not logged in</div>;
//   }

//   // 🚪 Logout
//   const handleLogout = () => {
//     localStorage.clear();
//     navigate("/hr/login");
//   };

//   return (
//     <div className="container mt-5">
//       <h2>
//         Welcome, <span>{hr.fullName}</span>!
//       </h2>

//       <div className="row mt-4">
//         {/* Profile Card */}
//         <div className="col-md-6">
//           <div className="card">
//             <div className="card-header bg-primary text-white">
//               <h5>Profile Information</h5>
//             </div>
//             <div className="card-body">
//               <p><strong>Company:</strong> {hr.companyName}</p>
//               <p><strong>Job Title:</strong> {hr.jobTitle}</p>
//               <p><strong>Email:</strong> {hr.email}</p>
//               <p><strong>Phone:</strong> {hr.phoneNumber}</p>
//               <p><strong>Industry:</strong> {hr.industry}</p>
//               <p><strong>Location:</strong> {hr.city}, {hr.state}</p>
//               <p>
//                 <strong>Verified:</strong>{" "}
//                 {hr.verified ? (
//                   <span className="badge bg-success">Yes</span>
//                 ) : (
//                   <span className="badge bg-warning">Pending</span>
//                 )}
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Plan Card */}
//         <div className="col-md-6">
//           <div className="card">
//             <div className="card-header bg-success text-white">
//               <h5>Current Plan</h5>
//             </div>
//             <div className="card-body">

//               {!hr.planType && (
//                 <>
//                   <h4 className="text-muted">No Active Plan</h4>
//                   <p>Purchase a plan to start viewing candidate details</p>
//                   <Link to="/payments/plans" className="btn btn-success">
//                     Browse Plans
//                   </Link>
//                 </>
//               )}

//               {hr.planType === "MONTHLY_UNLIMITED" && (
//                 <>
//                   <h4 className="text-success">Monthly Unlimited</h4>
//                   <p>
//                     <strong>Status:</strong>{" "}
//                     {hr.planExpiryDate &&
//                     new Date(hr.planExpiryDate) > new Date() ? (
//                       <span className="badge bg-success">Active</span>
//                     ) : (
//                       <span className="badge bg-danger">Expired</span>
//                     )}
//                   </p>
//                   <p>
//                     <strong>Expires:</strong>{" "}
//                     {new Date(hr.planExpiryDate).toLocaleString()}
//                   </p>
//                   <Link to="/payments/plans" className="btn btn-primary">
//                     Renew Plan
//                   </Link>
//                 </>
//               )}

//               {hr.planType === "TEN_CANDIDATES" && (
//                 <>
//                   <h4 className="text-primary">10 Candidates Plan</h4>
//                   <p>
//                     <strong>Remaining Views:</strong>{" "}
//                     <span className="badge bg-primary">
//                       {hr.remainingViews}
//                     </span>
//                   </p>
//                   <div className="progress">
//                     <div
//                       className="progress-bar"
//                       style={{ width: `${hr.remainingViews * 10}%` }}
//                     >
//                       {hr.remainingViews} left
//                     </div>
//                   </div>
//                 </>
//               )}

//               {hr.planType === "SINGLE_CANDIDATE" && (
//                 <>
//                   <h4 className="text-info">Single Candidate Plan</h4>
//                   <p>
//                     <strong>Remaining Views:</strong>{" "}
//                     <span className="badge bg-info">
//                       {hr.remainingViews}
//                     </span>
//                   </p>
//                 </>
//               )}

//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Quick Actions */}
//       <div className="row mt-4">
//         <div className="col-md-12">
//           <div className="card">
//             <div className="card-header bg-dark text-white">
//               <h5>Quick Actions</h5>
//             </div>
//             <div className="card-body">
//               <Link to="/hr/candidates" className="btn btn-primary me-2">
//                 Browse Candidates
//               </Link>
//               <Link to="/payments/plans" className="btn btn-success me-2">
//                 View Plans
//               </Link>
//               <Link to="/payments/history" className="btn btn-info me-2">
//                 Payment History
//               </Link>
//               <button onClick={handleLogout} className="btn btn-danger">
//                 Logout
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default HRDashboard;


// import React, { useEffect, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";

// function HRDashboard() {
//   const [hr, setHr] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");

//     if (!storedUser) {
//       navigate("/hr/login");
//       return;
//     }

//     const parsedUser = JSON.parse(storedUser);

//     // 🔐 Role check
//     if (parsedUser.role !== "HR") {
//       localStorage.clear();
//       navigate("/hr/login");
//       return;
//     }

//     setHr(parsedUser);
//   }, [navigate]);

//   if (!hr) {
//     return <div className="container mt-5">Loading...</div>;
//   }

//   const handleLogout = () => {
//     localStorage.clear();
//     navigate("/hr/login");
//   };

//   return (
//     <div className="container mt-5">
//       <h2>Welcome, {hr.fullName}</h2>

//       <p><strong>Email:</strong> {hr.email}</p>
//       <p><strong>Company:</strong> {hr.companyName}</p>

//       <Link to="/hr/candidates" className="btn btn-primary me-2">
//         Browse Candidates
//       </Link>

//       <button onClick={handleLogout} className="btn btn-danger">
//         Logout
//       </button>
//     </div>
//   );
// }

// export default HRDashboard;


// import React, { useEffect, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";

// function HRDashboard() {
//   const [hr, setHr] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");

//     if (!storedUser) {
//       navigate("/hr/login");
//       return;
//     }

//     let user;
//     try {
//       user = JSON.parse(storedUser);
//     } catch (err) {
//       console.error("Invalid user in localStorage", err);
//       localStorage.clear();
//       navigate("/hr/login");
//       return;
//     }

//     // ✅ NORMALIZE ROLE (THIS FIXES YOUR ISSUE)
//     const role = user.role?.toUpperCase();

//     if (!role || !role.includes("HR")) {
//       localStorage.clear();
//       navigate("/hr/login");
//       return;
//     }

//     // ✅ SUCCESS
//     setHr(user);
//     setLoading(false);
//   }, [navigate]);

//   if (loading) {
//     return <div className="container mt-5">Loading...</div>;
//   }

//   if (!hr) {
//     return <div className="container mt-5">Not logged in</div>;
//   }

//   const handleLogout = () => {
//     localStorage.clear();
//     navigate("/hr/login");
//   };

//   return (
//     <div className="container mt-5">
//       <h2>
//         Welcome, <span>{hr.fullName}</span>!
//       </h2>

//       <div className="row mt-4">
//         {/* Profile */}
//         <div className="col-md-6">
//           <div className="card">
//             <div className="card-header bg-primary text-white">
//               <h5>Profile Information</h5>
//             </div>
//             <div className="card-body">
//               <p><strong>Company:</strong> {hr.companyName}</p>
//               <p><strong>Job Title:</strong> {hr.jobTitle}</p>
//               <p><strong>Email:</strong> {hr.email}</p>
//               <p><strong>Phone:</strong> {hr.phoneNumber}</p>
//               <p><strong>Industry:</strong> {hr.industry}</p>
//               <p><strong>Location:</strong> {hr.city}, {hr.state}</p>
//               <p>
//                 <strong>Verified:</strong>{" "}
//                 {hr.verified ? (
//                   <span className="badge bg-success">Yes</span>
//                 ) : (
//                   <span className="badge bg-warning">Pending</span>
//                 )}
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Plan */}
//         <div className="col-md-6">
//           <div className="card">
//             <div className="card-header bg-success text-white">
//               <h5>Current Plan</h5>
//             </div>
//             <div className="card-body">
//               {!hr.planType && (
//                 <>
//                   <h4 className="text-muted">No Active Plan</h4>
//                   <Link to="/payments/plans" className="btn btn-success">
//                     Browse Plans
//                   </Link>
//                 </>
//               )}

//               {hr.planType && (
//                 <>
//                   <p><strong>Plan:</strong> {hr.planType}</p>
//                   <p><strong>Remaining Views:</strong> {hr.remainingViews}</p>
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Actions */}
//       <div className="row mt-4">
//         <div className="col-md-12">
//           <div className="card">
//             <div className="card-header bg-dark text-white">
//               <h5>Quick Actions</h5>
//             </div>
//             <div className="card-body">
//               <Link to="/hr/candidates" className="btn btn-primary me-2">
//                 Browse Candidates
//               </Link>
//               <Link to="/payments/plans" className="btn btn-success me-2">
//                 View Plans
//               </Link>
//               <button onClick={handleLogout} className="btn btn-danger">
//                 Logout
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default HRDashboard;



// import React, { useEffect, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";

// function HRDashboard() {
//   const [hr, setHr] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");
//     const storedRole = localStorage.getItem("role");

//     // 🔐 Not logged in
//     if (!storedUser || !storedRole) {
//       navigate("/login");
//       return;
//     }

//     let user;
//     try {
//       user = JSON.parse(storedUser);
//     } catch (err) {
//       console.error("Invalid user data", err);
//       localStorage.clear();
//       navigate("/login");
//       return;
//     }

//     // ✅ ROLE CHECK (MAIN FIX)
//     if (storedRole !== "HR") {
//       localStorage.clear();
//       navigate("/login");
//       return;
//     }

//     // ✅ SUCCESS
//     setHr(user);
//     setLoading(false);
//   }, [navigate]);

//   if (loading) {
//     return <div className="container mt-5">Loading...</div>;
//   }

//   if (!hr) {
//     return <div className="container mt-5">Not logged in</div>;
//   }

//   const handleLogout = () => {
//     localStorage.clear();
//     navigate("/login");
//   };

//   return (
//     <div className="container mt-5">
//       <h2>Welcome, {hr.fullName || hr.email}!</h2>

//       <div className="row mt-4">
//         <div className="col-md-6">
//           <div className="card">
//             <div className="card-header bg-primary text-white">
//               Profile Information
//             </div>
//             <div className="card-body">
//               <p><strong>Email:</strong> {hr.email}</p>
//               <p><strong>Company:</strong> {hr.companyName}</p>
//               <p><strong>Job Title:</strong> {hr.jobTitle}</p>
//             </div>
//           </div>
//         </div>

//         <div className="col-md-6">
//           <div className="card">
//             <div className="card-header bg-success text-white">
//               Current Plan
//             </div>
//             <div className="card-body">
//               {hr.planType ? (
//                 <>
//                   <p><strong>Plan:</strong> {hr.planType}</p>
//                   <p><strong>Remaining Views:</strong> {hr.remainingViews}</p>
//                 </>
//               ) : (
//                 <>
//                   <p>No active plan</p>
//                   <Link to="/payments/plans" className="btn btn-success">
//                     Buy Plan
//                   </Link>
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="mt-4">
//         <Link to="/hr/candidates" className="btn btn-primary me-2">
//           Browse Candidates
//         </Link>
//         <button onClick={handleLogout} className="btn btn-danger">
//           Logout
//         </button>
//       </div>
//     </div>
//   );
// }

// export default HRDashboard;


// import React, { useEffect, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";

// function HRDashboard() {
//   const [hr, setHr] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");
//     const storedRole = localStorage.getItem("role");

//     // 🔐 Not logged in
//     if (!storedUser || !storedRole) {
//       navigate("/login");
//       return;
//     }

//     let user;
//     try {
//       user = JSON.parse(storedUser);
//     } catch (err) {
//       console.error("Invalid user data", err);
//       localStorage.clear();
//       navigate("/login");
//       return;
//     }

//     // ✅ ROLE CHECK
//     if (storedRole !== "HR") {
//       localStorage.clear();
//       navigate("/login");
//       return;
//     }

//     // ✅ SUCCESS
//     setHr(user);
//     setLoading(false);
//   }, [navigate]);

//   if (loading) {
//     return <div className="container mt-5">Loading...</div>;
//   }

//   if (!hr) {
//     return <div className="container mt-5">Not logged in</div>;
//   }

//   const handleLogout = () => {
//     localStorage.clear();
//     navigate("/login");
//   };

//   return (
//     <div className="container mt-5">
//       <h2>Welcome, {hr.fullName || hr.email}!</h2>

//       <div className="row mt-4">
//         {/* Profile Card */}
//         <div className="col-md-6">
//           <div className="card">
//             <div className="card-header bg-primary text-white">
//               Profile Information
//             </div>
//             <div className="card-body">
//               <p><strong>Email:</strong> {hr.email}</p>
//               <p><strong>Company:</strong> {hr.companyName}</p>
//               <p><strong>Job Title:</strong> {hr.jobTitle}</p>
//             </div>
//           </div>
//         </div>

//         {/* Plan Card */}
//         <div className="col-md-6">
//           <div className="card">
//             <div className="card-header bg-success text-white">
//               Current Plan
//             </div>
//             <div className="card-body">
//               {hr.planType ? (
//                 <>
//                   <p><strong>Plan:</strong> {hr.planType}</p>
//                   <p><strong>Remaining Views:</strong> {hr.remainingViews}</p>
//                 </>
//               ) : (
//                 <>
//                   <p>No active plan</p>
//                   <Link to="/payments/plans" className="btn btn-success">
//                     Buy Plan
//                   </Link>
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Actions */}
//       <div className="mt-4">
//         <Link
//           to="/hr/candidates"
//           state={{ hr }} // pass HR info to candidate list (optional)
//           className="btn btn-primary me-2"
//         >
//           Browse Candidates
//         </Link>
//         <button onClick={handleLogout} className="btn btn-danger">
//           Logout
//         </button>
//       </div>
//     </div>
//   );
// }

// export default HRDashboard;


// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// function HRDashboard() {
//   const [hr, setHr] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");
//     const storedRole = localStorage.getItem("role");

//     // Not logged in
//     if (!storedUser || storedRole !== "HR") {
//       localStorage.clear();
//       navigate("/login");
//       return;
//     }

//     try {
//       const user = JSON.parse(storedUser);
//       setHr(user);
//     } catch (err) {
//       console.error("Invalid user data", err);
//       localStorage.clear();
//       navigate("/login");
//       return;
//     }

//     setLoading(false);
//   }, [navigate]);

//   if (loading) return <div className="container mt-5">Loading...</div>;

//   const handleLogout = () => {
//     localStorage.clear();
//     navigate("/login");
//   };

//   return (
//     <div className="container mt-5">
//       <h2>Welcome, {hr.fullName || hr.email}!</h2>

//       <div className="row mt-4">
//         {/* Profile Card */}
//         <div className="col-md-6">
//           <div className="card">
//             <div className="card-header bg-primary text-white">
//               Profile Information
//             </div>
//             <div className="card-body">
//               <p><strong>Email:</strong> {hr.email}</p>
//               <p><strong>Company:</strong> {hr.companyName}</p>
//               <p><strong>Job Title:</strong> {hr.jobTitle}</p>
//             </div>
//           </div>
//         </div>

//         {/* Plan Card */}
//         <div className="col-md-6">
//           <div className="card">
//             <div className="card-header bg-success text-white">
//               Current Plan
//             </div>
//             <div className="card-body">
//               {hr.planType ? (
//                 <>
//                   <p><strong>Plan:</strong> {hr.planType}</p>
//                   <p><strong>Remaining Views:</strong> {hr.remainingViews}</p>
//                 </>
//               ) : (
//                 <>
//                   <p>No active plan</p>
//                   <button
//                     className="btn btn-success"
//                     onClick={() => navigate("/payments/plans")}
//                   >
//                     Buy Plan
//                   </button>
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Actions */}
//       <div className="mt-4">
//         <button
//           className="btn btn-primary me-2"
//           onClick={() => navigate("/hr/candidates", { state: { hr } })}
//         >
//           Browse Candidates
//         </button>
//         <button onClick={handleLogout} className="btn btn-danger">
//           Logout
//         </button>
//       </div>
//     </div>
//   );
// }

// export default HRDashboard;


// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// function HRDashboard() {
//   const [hr, setHr] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");
//     const storedRole = localStorage.getItem("role");

//     // Not logged in or not HR
//     if (!storedUser || storedRole !== "HR") {
//       localStorage.clear();
//       navigate("/login");
//       return;
//     }

//     try {
//       const user = JSON.parse(storedUser);
//       setHr(user);
//     } catch (err) {
//       console.error("Invalid user data", err);
//       localStorage.clear();
//       navigate("/login");
//       return;
//     }

//     setLoading(false);
//   }, [navigate]);

//   if (loading) return <div className="container mt-5">Loading...</div>;

//   const handleLogout = () => {
//     localStorage.clear();
//     navigate("/login");
//   };

//   const handleBrowseCandidates = () => {
//     // SPA navigation to Candidates list
//     navigate("/hr/candidates");
//   };

//   return (
//     <div className="container mt-5">
//       <h2>Welcome, {hr.fullName || hr.email}!</h2>

//       <div className="row mt-4">
//         {/* Profile Card */}
//         <div className="col-md-6">
//           <div className="card">
//             <div className="card-header bg-primary text-white">
//               Profile Information
//             </div>
//             <div className="card-body">
//               <p><strong>Email:</strong> {hr.email}</p>
//               <p><strong>Company:</strong> {hr.companyName}</p>
//               <p><strong>Job Title:</strong> {hr.jobTitle}</p>
//             </div>
//           </div>
//         </div>

//         {/* Plan Card */}
//         <div className="col-md-6">
//           <div className="card">
//             <div className="card-header bg-success text-white">
//               Current Plan
//             </div>
//             <div className="card-body">
//               {hr.planType ? (
//                 <>
//                   <p><strong>Plan:</strong> {hr.planType}</p>
//                   <p><strong>Remaining Views:</strong> {hr.remainingViews}</p>
//                 </>
//               ) : (
//                 <>
//                   <p>No active plan</p>
//                   <button
//                     className="btn btn-success"
//                     onClick={() => navigate("/payments/plans")}
//                   >
//                     Buy Plan
//                   </button>
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Actions */}
//       <div className="mt-4">
//         {/* Correct SPA navigation using button */}
//         <button
//           className="btn btn-primary me-2"
//           onClick={handleBrowseCandidates}
//         >
//           Browse Candidates
//         </button>

//         <button onClick={handleLogout} className="btn btn-danger">
//           Logout
//         </button>
//       </div>
//     </div>
//   );
// }

// export default HRDashboard;


// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// function HRDashboard() {
//   const [hr, setHr] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");
//     const storedRole = localStorage.getItem("role");

//     // Not logged in or not HR
//     if (!storedUser || storedRole !== "HR") {
//       localStorage.clear();
//       navigate("/login");
//       return;
//     }

//     try {
//       const user = JSON.parse(storedUser);
//       setHr(user);
//     } catch (err) {
//       console.error("Invalid user data", err);
//       localStorage.clear();
//       navigate("/login");
//       return;
//     }

//     setLoading(false);
//   }, [navigate]);

//   if (loading) return <div className="container mt-5">Loading...</div>;

//   const handleLogout = () => {
//     localStorage.clear();
//     navigate("/login");
//   };

//   const handleBrowseCandidates = () => {
//     // SPA navigation to Candidates list
//     navigate("/hr/candidates");
//   };

//   return (
//     <div className="container mt-5">
//       <h2>Welcome, {hr.fullName || hr.email}!</h2>

//       <div className="row mt-4">
//         {/* Profile Card */}
//         <div className="col-md-6">
//           <div className="card">
//             <div className="card-header bg-primary text-white">
//               Profile Information
//             </div>
//             <div className="card-body">
//               <p><strong>Email:</strong> {hr.email}</p>
//               <p><strong>Company:</strong> {hr.companyName}</p>
//               <p><strong>Job Title:</strong> {hr.jobTitle}</p>
//             </div>
//           </div>
//         </div>

//         {/* Plan Card */}
//         <div className="col-md-6">
//           <div className="card">
//             <div className="card-header bg-success text-white">
//               Current Plan
//             </div>
//             <div className="card-body">
//               {hr.planType ? (
//                 <>
//                   <p><strong>Plan:</strong> {hr.planType}</p>
//                   <p><strong>Remaining Views:</strong> {hr.remainingViews}</p>
//                 </>
//               ) : (
//                 <>
//                   <p>No active plan</p>
//                   <button
//                     className="btn btn-success"
//                     onClick={() => navigate("/payments/plans")}
//                   >
//                     Buy Plan
//                   </button>
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Actions */}
//       <div className="mt-4">
//         <button
//           className="btn btn-primary me-2"
//           onClick={handleBrowseCandidates}
//         >
//           Browse Candidates
//         </button>

//         <button onClick={handleLogout} className="btn btn-danger">
//           Logout
//         </button>
//       </div>
//     </div>
//   );
// }

// export default HRDashboard;


import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function HRDashboard() {
  const [hr, setHr] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/hrs/dashboard", { withCredentials: true })
      .then((res) => {
        setHr(res.data.hr);
        setLoading(false);
      })
      .catch(() => {
        navigate("/login");
      });
  }, [navigate]);

  if (loading) return <div className="container mt-5">Loading...</div>;

  const handleLogout = () => {
    axios.get("http://localhost:8080/api/hrs/logout", { withCredentials: true })
      .finally(() => navigate("/login"));
  };

  const handleBrowseCandidates = () => navigate("/hr/candidates");

  return (
    <div className="container mt-5">
      <h2>Welcome, {hr.fullName || hr.email}!</h2>

      <div className="row mt-4">
        {/* Profile Card */}
        <div className="col-md-6">
          <div className="card">
            <div className="card-header bg-primary text-white">Profile Information</div>
            <div className="card-body">
              <p><strong>Email:</strong> {hr.email}</p>
              <p><strong>Company:</strong> {hr.companyName}</p>
              <p><strong>Job Title:</strong> {hr.jobTitle}</p>
            </div>
          </div>
        </div>

        {/* Plan Card */}
        <div className="col-md-6">
          <div className="card">
            <div className="card-header bg-success text-white">Current Plan</div>
            <div className="card-body">
              {hr.planType ? (
                <>
                  <p><strong>Plan:</strong> {hr.planType}</p>
                  <p><strong>Remaining Views:</strong> {hr.remainingViews}</p>
                </>
              ) : (
                <>
                  <p>No active plan</p>
                  <button
                    className="btn btn-success"
                    onClick={() => navigate("/payments/plans")}
                  >
                    Buy Plan
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <button className="btn btn-primary me-2" onClick={handleBrowseCandidates}>
          Browse Candidates
        </button>
        <button className="btn btn-danger" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default HRDashboard;
