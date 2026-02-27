// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const AdminDashboard = () => {
//     const [data, setData] = useState({
//         totalCandidates: 0,
//         candidatesWithTest: 0,
//         totalHrs: 0,
//         totalRevenue: 0,
//         unverifiedHrs: 0,
//         pendingCandidates: 0,
//         verifiedHrs: 0,
//         paymentStats: { successfulPayments: 0 },
//         candidates: [],
//         payments: []
//     });

//     useEffect(() => {
//         fetchDashboardData();
//     }, []);

//     const fetchDashboardData = async () => {
//         try {
//             const res = await axios.get("http://localhost:8080/admin/dashboard");
//             setData(res.data);
//         } catch (err) {
//             console.error("Error loading dashboard", err);
//         }
//     };

//     return (
//         <div>
//             {/* Navbar */}
//             <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
//                 <div className="container">
//                     <a className="navbar-brand" href="/admin/dashboard">
//                         <i className="fas fa-crown me-2"></i>Admin Dashboard
//                     </a>
//                     <div className="navbar-nav ms-auto">
//                         <a className="nav-link active" href="/admin/dashboard">Dashboard</a>
//                         <a className="nav-link" href="/admin/hrs">HR Management</a>
//                         <a className="nav-link" href="/admin/questions">Question Bank</a>
//                         <a className="nav-link" href="/admin/candidates">Candidates</a>
//                     </div>
//                 </div>
//             </nav>

//             <div className="container-fluid my-4">
//                 {/* Stats Row */}
//                 <div className="row mb-4">
//                     <div className="col-md-3">
//                         <div className="card text-white bg-primary">
//                             <div className="card-body d-flex justify-content-between">
//                                 <div>
//                                     <h5 className="card-title">{data.totalCandidates}</h5>
//                                     <p className="card-text">Total Candidates</p>
//                                 </div>
//                                 <i className="fas fa-users fa-2x"></i>
//                             </div>
//                         </div>
//                     </div>

//                     <div className="col-md-3">
//                         <div className="card text-white bg-success">
//                             <div className="card-body d-flex justify-content-between">
//                                 <div>
//                                     <h5 className="card-title">{data.candidatesWithTest}</h5>
//                                     <p className="card-text">Candidates Taken Test</p>
//                                 </div>
//                                 <i className="fas fa-clipboard-check fa-2x"></i>
//                             </div>
//                         </div>
//                     </div>

//                     <div className="col-md-3">
//                         <div className="card text-white bg-warning">
//                             <div className="card-body d-flex justify-content-between">
//                                 <div>
//                                     <h5 className="card-title">{data.totalHrs}</h5>
//                                     <p className="card-text">Total HRs</p>
//                                 </div>
//                                 <i className="fas fa-user-tie fa-2x"></i>
//                             </div>
//                         </div>
//                     </div>

//                     <div className="col-md-3">
//                         <div className="card text-white bg-info">
//                             <div className="card-body d-flex justify-content-between">
//                                 <div>
//                                     <h5 className="card-title">₹{data.totalRevenue}</h5>
//                                     <p className="card-text">Total Revenue</p>
//                                 </div>
//                                 <i className="fas fa-money-bill-wave fa-2x"></i>
//                             </div>
//                         </div>
//                     </div>
//                 </div>

//                 <div className="row">
//                     {/* HR Verification */}
//                     <div className="col-md-6">
//                         <div className="card mb-4">
//                             <div className="card-header bg-warning text-dark">
//                                 <h5 className="mb-0">
//                                     <i className="fas fa-user-check me-2"></i>
//                                     HR Verification Queue
//                                     <span className="badge bg-danger ms-2">{data.unverifiedHrs}</span>
//                                 </h5>
//                             </div>
//                             <div className="card-body">
//                                 {data.unverifiedHrs === 0 ? (
//                                     <div className="text-center text-muted py-3">
//                                         <i className="fas fa-check-circle fa-2x mb-2"></i>
//                                         <p>No pending HR verifications</p>
//                                     </div>
//                                 ) : (
//                                     <div>
//                                         <p className="text-muted">
//                                             There are <strong>{data.unverifiedHrs}</strong> HRs waiting for verification.
//                                         </p>
//                                         <a href="/admin/hrs?filter=unverified" className="btn btn-warning btn-sm">
//                                             Review Pending HRs
//                                         </a>
//                                     </div>
//                                 )}
//                             </div>
//                         </div>

//                         {/* Candidate Verification */}
//                         <div className="card mb-4 bg-light">
//                             <div className="card-header bg-danger text-white">
//                                 <h5 className="mb-0">
//                                     <i className="fas fa-user-graduate me-2"></i>
//                                     Candidate Verification Queue
//                                     <span className="badge bg-warning ms-2">{data.pendingCandidates}</span>
//                                 </h5>
//                             </div>
//                             <div className="card-body">
//                                 {data.pendingCandidates === 0 ? (
//                                     <div className="text-center text-muted py-3">
//                                         <i className="fas fa-check-circle fa-2x mb-2"></i>
//                                         <p>No pending candidate verifications</p>
//                                     </div>
//                                 ) : (
//                                     <div>
//                                         <p className="text-muted">
//                                             There are <strong>{data.pendingCandidates}</strong> candidates waiting for verification.
//                                         </p>
//                                         <a href="/admin/candidates/pending" className="btn btn-danger btn-sm">
//                                             Verify Candidates
//                                         </a>
//                                     </div>
//                                 )}
//                             </div>
//                         </div>

//                         {/* Recent Payments */}
//                         <div className="card">
//                             <div className="card-header bg-success text-white">
//                                 <h5 className="mb-0">
//                                     <i className="fas fa-receipt me-2"></i>
//                                     Recent Payments
//                                     <span className="badge bg-light text-dark ms-2">{data.payments.length}</span>
//                                 </h5>
//                             </div>
//                             <div className="card-body">
//                                 {data.payments.length === 0 ? (
//                                     <div className="text-center text-muted py-3">
//                                         <p>No payments yet</p>
//                                     </div>
//                                 ) : (
//                                     <>
//                                         {data.payments.map((p, i) => (
//                                             <div key={i} className="border-bottom pb-2 mb-2">
//                                                 <div className="d-flex justify-content-between">
//                                                     <div>
//                                                         <strong>{p.hr?.fullName}</strong>
//                                                         <br />
//                                                         <small className="text-muted">
//                                                             ₹{p.amount} • {p.planType}
//                                                         </small>
//                                                     </div>
//                                                     <small className="text-muted">
//                                                         {p.completedAt?.substring(0, 10)}
//                                                     </small>
//                                                 </div>
//                                             </div>
//                                         ))}
//                                         <div className="text-center mt-3">
//                                             <a href="/admin/payments" className="btn btn-outline-success btn-sm">
//                                                 View All Payments
//                                             </a>
//                                         </div>
//                                     </>
//                                 )}
//                             </div>
//                         </div>
//                     </div>

//                     {/* Right Column */}
//                     <div className="col-md-6">
//                         <div className="card">
//                             <div className="card-header bg-primary text-white">
//                                 <h5 className="mb-0">
//                                     <i className="fas fa-rocket me-2"></i>Quick Actions
//                                 </h5>
//                             </div>
//                             <div className="card-body">
//                                 <div className="row g-3">
//                                     <div className="col-md-6">
//                                         <a href="/admin/hrs" className="btn btn-outline-primary w-100 py-3">
//                                             <i className="fas fa-user-tie fa-2x mb-2"></i><br />Manage HRs
//                                         </a>
//                                     </div>
//                                     <div className="col-md-6">
//                                         <a href="/admin/questions" className="btn btn-outline-success w-100 py-3">
//                                             <i className="fas fa-question-circle fa-2x mb-2"></i><br />Manage Questions
//                                         </a>
//                                     </div>
//                                     <div className="col-md-6">
//                                         <a href="/admin/candidates" className="btn btn-outline-info w-100 py-3">
//                                             <i className="fas fa-users fa-2x mb-2"></i><br />View Candidates
//                                         </a>
//                                     </div>
//                                     <div className="col-md-6">
//                                         <a href="/admin/candidates/pending" className="btn btn-outline-danger w-100 py-3">
//                                             <i className="fas fa-user-check fa-2x mb-2"></i><br />Verify Candidates
//                                         </a>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>

//                         {/* System Overview */}
//                         <div className="card mt-4">
//                             <div className="card-header bg-info text-white">
//                                 <h5 className="mb-0">
//                                     <i className="fas fa-chart-bar me-2"></i>
//                                     System Overview
//                                 </h5>
//                             </div>
//                             <div className="card-body text-center">
//                                 <div className="row">
//                                     <div className="col-4 border-end">
//                                         <h4 className="text-success">{data.verifiedHrs}</h4>
//                                         <small>Verified HRs</small>
//                                     </div>
//                                     <div className="col-4 border-end">
//                                         <h4 className="text-warning">{data.unverifiedHrs}</h4>
//                                         <small>Pending HRs</small>
//                                     </div>
//                                     <div className="col-4">
//                                         <h4 className="text-danger">{data.pendingCandidates}</h4>
//                                         <small>Pending Candidates</small>
//                                     </div>
//                                 </div>

//                                 <hr />

//                                 <div className="row">
//                                     <div className="col-4 border-end">
//                                         <h4 className="text-primary">{data.candidatesWithTest}</h4>
//                                         <small>Tests Taken</small>
//                                     </div>
//                                     <div className="col-4 border-end">
//                                         <h4 className="text-success">{data.paymentStats.successfulPayments}</h4>
//                                         <small>Successful Payments</small>
//                                     </div>
//                                     <div className="col-4">
//                                         <h4 className="text-info">{data.totalCandidates}</h4>
//                                         <small>Total Candidates</small>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>

//                 {/* Recent Candidates Table */}
//                 <div className="row mt-4">
//                     <div className="col-12">
//                         <div className="card">
//                             <div className="card-header bg-dark text-white">
//                                 <h5 className="mb-0">
//                                     <i className="fas fa-user-graduate me-2"></i>
//                                     Recent Candidates
//                                 </h5>
//                             </div>

//                             <div className="card-body">
//                                 <div className="table-responsive">
//                                     <table className="table table-hover">
//                                         <thead>
//                                             <tr>
//                                                 <th>Name</th>
//                                                 <th>Email</th>
//                                                 <th>Skills</th>
//                                                 <th>Experience</th>
//                                                 <th>Score</th>
//                                                 <th>Badge</th>
//                                                 <th>Status</th>
//                                                 <th>Actions</th>
//                                             </tr>
//                                         </thead>

//                                         <tbody>
//                                             {data.candidates.length > 0 ? (
//                                                 data.candidates.map((c) => (
//                                                     <tr key={c.id}>
//                                                         <td>{c.fullName}</td>
//                                                         <td>{c.email}</td>
//                                                         <td><small>{c.skills}</small></td>
//                                                         <td>{c.experience} years</td>
//                                                         <td>
//                                                             {c.score != null ?
//                                                                 <span className="badge bg-info">{c.score}%</span>
//                                                                 :
//                                                                 <span className="text-muted">N/A</span>
//                                                             }
//                                                         </td>
//                                                         <td>
//                                                             {c.badge && <span className="badge bg-success">{c.badge}</span>}
//                                                         </td>
//                                                         <td>
//                                                             {c.approved ?
//                                                                 <span className="badge bg-success">Approved</span>
//                                                                 :
//                                                                 <span className="badge bg-warning">Pending</span>
//                                                             }
//                                                         </td>
//                                                         <td>
//                                                             <a
//                                                                 href={`/admin/candidates/${c.id}`}
//                                                                 className="btn btn-sm btn-outline-primary"
//                                                             >
//                                                                 View Details
//                                                             </a>
//                                                         </td>
//                                                     </tr>
//                                                 ))
//                                             ) : (
//                                                 <tr>
//                                                     <td colSpan="8" className="text-center text-muted py-4">
//                                                         <i className="fas fa-inbox fa-2x mb-2"></i>
//                                                         <p>No candidates found</p>
//                                                     </td>
//                                                 </tr>
//                                             )}
//                                         </tbody>
//                                     </table>
//                                 </div>
//                             </div>

//                         </div>
//                     </div>
//                 </div>

//             </div>
//         </div>
//     );
// };

// export default AdminDashboard;



// // Updated AdminDashboard with new UI from previous AdminHomepage parts
// import React, { useEffect, useState } from "react";
// import {
//   Users,
//   Building,
//   FileText,
//   BookOpen,
//   UserPlus,
//   CreditCard,
//   Shield,
//   LogOut,
//   TrendingUp,
//   CheckCircle,
//   Clock,
//   XCircle
// } from "lucide-react";
// import axios from "axios";

// const AdminDashboard = () => {
//   const [data, setData] = useState({
//     totalCandidates: 0,
//     candidatesWithTest: 0,
//     totalHrs: 0,
//     totalRevenue: 0,
//     unverifiedHrs: 0,
//     pendingCandidates: 0,
//     verifiedHrs: 0,
//     paymentStats: { successfulPayments: 0 },
//     candidates: [],
//     payments: []
//   });

//   useEffect(() => {
//     fetchDashboard();
//   }, []);

//   const fetchDashboard = async () => {
//     try {
//       const res = await axios.get("http://localhost:8080/admin/dashboard");
//       setData(res.data);
//     } catch (e) {
//       console.error(e);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-100">
//       {/* Navbar */}
//       <nav className="bg-white shadow sticky top-0 z-50">
//         <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
//           <h1 className="text-2xl font-bold text-blue-600 flex items-center gap-2">
//             <Shield size={26} /> Admin Dashboard
//           </h1>

//           <div className="flex gap-6 text-gray-600 font-medium">
//             <a href="/admin/dashboard" className="hover:text-blue-600">Dashboard</a>
//             <a href="/admin/hrs" className="hover:text-blue-600">HR Management</a>
//             <a href="/admin/questions" className="hover:text-blue-600">Question Bank</a>
//             <a href="/admin/candidates" className="hover:text-blue-600">Candidates</a>
//           </div>
//         </div>
//       </nav>

//       <div className="max-w-7xl mx-auto px-6 py-8">
//         {/* Top Stats */}
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
//           <div className="bg-blue-600 text-white p-6 rounded-xl shadow flex justify-between items-center">
//             <div>
//               <p className="text-3xl font-bold">{data.totalCandidates}</p>
//               <p>Total Candidates</p>
//             </div>
//             <Users size={40} />
//           </div>

//           <div className="bg-green-600 text-white p-6 rounded-xl shadow flex justify-between items-center">
//             <div>
//               <p className="text-3xl font-bold">{data.candidatesWithTest}</p>
//               <p>Tests Completed</p>
//             </div>
//             <CheckCircle size={40} />
//           </div>

//           <div className="bg-yellow-500 text-white p-6 rounded-xl shadow flex justify-between items-center">
//             <div>
//               <p className="text-3xl font-bold">{data.totalHrs}</p>
//               <p>Total HRs</p>
//             </div>
//             <UserPlus size={40} />
//           </div>

//           <div className="bg-purple-500 text-white p-6 rounded-xl shadow flex justify-between items-center">
//             <div>
//               <p className="text-3xl font-bold">₹{data.totalRevenue}</p>
//               <p>Total Revenue</p>
//             </div>
//             <CreditCard size={40} />
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//           {/* HR Verification */}
//           <div className="bg-white shadow rounded-xl p-6 border-t-4 border-yellow-500">
//             <h3 className="text-xl font-bold flex items-center gap-2 mb-4 text-yellow-600">
//               <Building /> HR Verification Queue
//             </h3>

//             {data.unverifiedHrs === 0 ? (
//               <p className="text-gray-500">All HRs are verified ✔️</p>
//             ) : (
//               <div>
//                 <p className="text-gray-700 mb-3 font-medium">
//                   {data.unverifiedHrs} HRs pending verification
//                 </p>
//                 <a href="/admin/hrs?filter=unverified" className="bg-yellow-500 text-white px-4 py-2 rounded-lg">
//                   Review HRs
//                 </a>
//               </div>
//             )}
//           </div>

//           {/* Candidate Verification */}
//           <div className="bg-white shadow rounded-xl p-6 border-t-4 border-red-500">
//             <h3 className="text-xl font-bold flex items-center gap-2 mb-4 text-red-600">
//               <Users /> Candidate Verification Queue
//             </h3>

//             {data.pendingCandidates === 0 ? (
//               <p className="text-gray-500">All candidates verified ✔️</p>
//             ) : (
//               <div>
//                 <p className="text-gray-700 mb-3 font-medium">
//                   {data.pendingCandidates} candidates pending verification
//                 </p>
//                 <a href="/admin/candidates/pending" className="bg-red-500 text-white px-4 py-2 rounded-lg">
//                   Verify Candidates
//                 </a>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Payments */}
//         <div className="bg-white shadow rounded-xl p-6 mt-8 border-t-4 border-green-500">
//           <h3 className="text-xl font-bold flex items-center gap-2 mb-4 text-green-600">
//             <CreditCard /> Recent Payments
//           </h3>

//           {data.payments.length === 0 ? (
//             <p className="text-gray-500">No payments yet</p>
//           ) : (
//             <div className="space-y-4">
//               {data.payments.map((p, i) => (
//                 <div key={i} className="flex justify-between border-b pb-2">
//                   <div>
//                     <p className="font-semibold">{p.hr?.fullName}</p>
//                     <p className="text-gray-600 text-sm">₹{p.amount} • {p.planType}</p>
//                   </div>
//                   <p className="text-gray-500 text-sm">{p.completedAt?.substring(0, 10)}</p>
//                 </div>
//               ))}

//               <a href="/admin/payments" className="block text-center mt-4 bg-green-600 text-white py-2 rounded-lg">
//                 View All Payments
//               </a>
//             </div>
//           )}
//         </div>

//         {/* Recent Candidates */}
//         <div className="bg-white shadow rounded-xl p-6 mt-10 border-t-4 border-blue-600">
//           <h3 className="text-xl font-bold flex items-center gap-2 mb-4 text-blue-600">
//             <Users /> Recent Candidates
//           </h3>

//           <div className="overflow-x-auto">
//             <table className="w-full text-left">
//               <thead>
//                 <tr className="bg-gray-200 text-gray-700">
//                   <th className="p-3">Name</th>
//                   <th className="p-3">Email</th>
//                   <th className="p-3">Skills</th>
//                   <th className="p-3">Experience</th>
//                   <th className="p-3">Score</th>
//                   <th className="p-3">Status</th>
//                   <th className="p-3">Actions</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {data.candidates.length === 0 ? (
//                   <tr>
//                     <td colSpan="7" className="text-center p-6 text-gray-500">
//                       No candidates found
//                     </td>
//                   </tr>
//                 ) : (
//                   data.candidates.map((c) => (
//                     <tr key={c.id} className="border-b hover:bg-gray-50">
//                       <td className="p-3">{c.fullName}</td>
//                       <td className="p-3">{c.email}</td>
//                       <td className="p-3 text-sm text-gray-600">{c.skills}</td>
//                       <td className="p-3">{c.experience} yrs</td>
//                       <td className="p-3">
//                         {c.score ? (
//                           <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-sm">{c.score}%</span>
//                         ) : (
//                           <span className="text-gray-400">N/A</span>
//                         )}
//                       </td>
//                       <td className="p-3">
//                         {c.approved ? (
//                           <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-sm">Approved</span>
//                         ) : (
//                           <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded text-sm">Pending</span>
//                         )}
//                       </td>
//                       <td className="p-3">
//                         <a href={`/admin/candidates/${c.id}`} className="text-blue-600 hover:underline">
//                           View
//                         </a>
//                       </td>
//                     </tr>
//                   ))
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminDashboard;


// // src/components/Admin/AdminDashboard.jsx
// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import axios from "axios";

// function AdminDashboard() {
//   const [dashboardData, setDashboardData] = useState(null);

//   useEffect(() => {
//     // Fetch admin dashboard data from backend
//     axios
//       .get("http://localhost:8080/api/admin/dashboard", { withCredentials: true })
//       .then((res) => setDashboardData(res.data))
//       .catch((err) => console.error(err));
//   }, []);

//   if (!dashboardData) return <div>Loading...</div>;

//   const {
//     totalCandidates,
//     candidatesWithTest,
//     totalHrs,
//     unverifiedHrs,
//     pendingCandidates,
//     totalRevenue,
//     candidates,
//     payments,
//     paymentStats,
//     verifiedHrs,
//   } = dashboardData;

//   return (
//     <div>
//       {/* Navigation */}
//       <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
//         <div className="container">
//           <Link className="navbar-brand" to="/admin/dashboard">
//             <i className="fas fa-crown me-2"></i>Admin Dashboard
//           </Link>
//           <div className="navbar-nav ms-auto">
//             <Link className="nav-link active" to="/admin/dashboard">
//               Dashboard
//             </Link>
//             <Link className="nav-link" to="/admin/hrs">
//               HR Management
//             </Link>
//             <Link className="nav-link" to="/admin/questions">
//               Question Bank
//             </Link>
//             <Link className="nav-link" to="/admin/candidates">
//               Candidates
//             </Link>
//           </div>
//         </div>
//       </nav>

//       <div className="container-fluid my-4">
//         {/* Statistics Cards */}
//         <div className="row mb-4">
//           <div className="col-md-3">
//             <div className="card text-white bg-primary">
//               <div className="card-body d-flex justify-content-between">
//                 <div>
//                   <h5 className="card-title">{totalCandidates}</h5>
//                   <p className="card-text">Total Candidates</p>
//                 </div>
//                 <i className="fas fa-users fa-2x"></i>
//               </div>
//             </div>
//           </div>

//           <div className="col-md-3">
//             <div className="card text-white bg-success">
//               <div className="card-body d-flex justify-content-between">
//                 <div>
//                   <h5 className="card-title">{candidatesWithTest}</h5>
//                   <p className="card-text">Candidates Taken Test</p>
//                 </div>
//                 <i className="fas fa-clipboard-check fa-2x"></i>
//               </div>
//             </div>
//           </div>

//           <div className="col-md-3">
//             <div className="card text-white bg-warning">
//               <div className="card-body d-flex justify-content-between">
//                 <div>
//                   <h5 className="card-title">{totalHrs}</h5>
//                   <p className="card-text">Total HRs</p>
//                 </div>
//                 <i className="fas fa-user-tie fa-2x"></i>
//               </div>
//             </div>
//           </div>

//           <div className="col-md-3">
//             <div className="card text-white bg-info">
//               <div className="card-body d-flex justify-content-between">
//                 <div>
//                   <h5 className="card-title">₹{totalRevenue.toFixed(2)}</h5>
//                   <p className="card-text">Total Revenue</p>
//                 </div>
//                 <i className="fas fa-money-bill-wave fa-2x"></i>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="row">
//           {/* Left Column: Verification Queues */}
//           <div className="col-md-6">
//             {/* HR Verification */}
//             <div className="card mb-4">
//               <div className="card-header bg-warning text-dark">
//                 <h5 className="mb-0">
//                   <i className="fas fa-user-check me-2"></i>HR Verification Queue
//                   <span className="badge bg-danger ms-2">{unverifiedHrs}</span>
//                 </h5>
//               </div>
//               <div className="card-body">
//                 {unverifiedHrs === 0 ? (
//                   <div className="text-center text-muted py-3">
//                     <i className="fas fa-check-circle fa-2x mb-2"></i>
//                     <p>No pending HR verifications</p>
//                   </div>
//                 ) : (
//                   <div>
//                     <p className="text-muted">
//                       There are <strong>{unverifiedHrs}</strong> HRs waiting for verification.
//                     </p>
//                     <Link to="/admin/hrs?filter=unverified" className="btn btn-warning btn-sm">
//                       Review Pending HRs
//                     </Link>
//                   </div>
//                 )}
//               </div>
//             </div>

//             {/* Candidate Verification */}
//             <div className="card mb-4">
//               <div className="card-header bg-danger text-white">
//                 <h5 className="mb-0">
//                   <i className="fas fa-user-graduate me-2"></i>Candidate Verification Queue
//                   <span className="badge bg-warning ms-2">{pendingCandidates}</span>
//                 </h5>
//               </div>
//               <div className="card-body">
//                 {pendingCandidates === 0 ? (
//                   <div className="text-center text-muted py-3">
//                     <i className="fas fa-check-circle fa-2x mb-2"></i>
//                     <p>No pending candidate verifications</p>
//                   </div>
//                 ) : (
//                   <div>
//                     <p className="text-muted">
//                       There are <strong>{pendingCandidates}</strong> candidates waiting for ID verification.
//                     </p>
//                     <Link to="/admin/candidates/pending" className="btn btn-danger btn-sm">
//                       <i className="fas fa-id-card me-1"></i>Verify Candidates
//                     </Link>
//                   </div>
//                 )}
//               </div>
//             </div>

//             {/* Recent Payments */}
//             <div className="card">
//               <div className="card-header bg-success text-white">
//                 <h5 className="mb-0">
//                   <i className="fas fa-receipt me-2"></i>Recent Payments
//                   <span className="badge bg-light text-dark">{payments.length}</span>
//                 </h5>
//               </div>
//               <div className="card-body">
//                 {payments.length === 0 ? (
//                   <div className="text-center text-muted py-3">
//                     <p>No payments yet</p>
//                   </div>
//                 ) : (
//                   <>
//                     {payments.map((payment) => (
//                       <div key={payment.id} className="border-bottom pb-2 mb-2">
//                         <div className="d-flex justify-content-between align-items-start">
//                           <div>
//                             <strong>{payment.hr.fullName}</strong>
//                             <br />
//                             <small className="text-muted">
//                               ₹{payment.amount.toFixed(2)} • {payment.planType}
//                             </small>
//                           </div>
//                           <small className="text-muted">
//                             {new Date(payment.completedAt).toLocaleDateString("en-GB")}
//                           </small>
//                         </div>
//                       </div>
//                     ))}
//                     <div className="text-center mt-3">
//                       <Link to="/admin/payments" className="btn btn-outline-success btn-sm">
//                         View All Payments
//                       </Link>
//                     </div>
//                   </>
//                 )}
//               </div>
//             </div>
//           </div>

//           {/* Right Column: Quick Actions & System Status */}
//           <div className="col-md-6">
//             {/* Quick Actions */}
//             <div className="card">
//               <div className="card-header bg-primary text-white">
//                 <h5 className="mb-0">
//                   <i className="fas fa-rocket me-2"></i>Quick Actions
//                 </h5>
//               </div>
//               <div className="card-body">
//                 <div className="row g-3">
//                   <div className="col-md-6">
//                     <Link to="/admin/hrs" className="btn btn-outline-primary w-100 h-100 py-3">
//                       <i className="fas fa-user-tie fa-2x mb-2"></i>
//                       <br />
//                       Manage HRs
//                     </Link>
//                   </div>
//                   <div className="col-md-6">
//                     <Link to="/admin/questions" className="btn btn-outline-success w-100 h-100 py-3">
//                       <i className="fas fa-question-circle fa-2x mb-2"></i>
//                       <br />
//                       Manage Questions
//                     </Link>
//                   </div>
//                   <div className="col-md-6">
//                     <Link to="/admin/candidates" className="btn btn-outline-info w-100 h-100 py-3">
//                       <i className="fas fa-users fa-2x mb-2"></i>
//                       <br />
//                       View Candidates
//                     </Link>
//                   </div>
//                   <div className="col-md-6">
//                     <Link to="/admin/candidates/pending" className="btn btn-outline-danger w-100 h-100 py-3">
//                       <i className="fas fa-user-check fa-2x mb-2"></i>
//                       <br />
//                       Verify Candidates
//                     </Link>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* System Status */}
//             <div className="card mt-4">
//               <div className="card-header bg-info text-white">
//                 <h5 className="mb-0">
//                   <i className="fas fa-chart-bar me-2"></i>System Overview
//                 </h5>
//               </div>
//               <div className="card-body">
//                 <div className="row text-center">
//                   <div className="col-4 border-end">
//                     <h4 className="text-success">{verifiedHrs}</h4>
//                     <small>Verified HRs</small>
//                   </div>
//                   <div className="col-4 border-end">
//                     <h4 className="text-warning">{unverifiedHrs}</h4>
//                     <small>Pending HRs</small>
//                   </div>
//                   <div className="col-4">
//                     <h4 className="text-danger">{pendingCandidates}</h4>
//                     <small>Pending Candidates</small>
//                   </div>
//                 </div>
//                 <hr />
//                 <div className="row text-center">
//                   <div className="col-4 border-end">
//                     <h4 className="text-primary">{candidatesWithTest}</h4>
//                     <small>Tests Taken</small>
//                   </div>
//                   <div className="col-4 border-end">
//                     <h4 className="text-success">{paymentStats?.successfulPayments || 0}</h4>
//                     <small>Successful Payments</small>
//                   </div>
//                   <div className="col-4">
//                     <h4 className="text-info">{totalCandidates}</h4>
//                     <small>Total Candidates</small>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Recent Candidates */}
//         <div className="row mt-4">
//           <div className="col-12">
//             <div className="card">
//               <div className="card-header bg-dark text-white">
//                 <h5 className="mb-0">
//                   <i className="fas fa-user-graduate me-2"></i>Recent Candidates
//                 </h5>
//               </div>
//               <div className="card-body">
//                 <div className="table-responsive">
//                   <table className="table table-hover">
//                     <thead>
//                       <tr>
//                         <th>Name</th>
//                         <th>Email</th>
//                         <th>Skills</th>
//                         <th>Experience</th>
//                         <th>Score</th>
//                         <th>Badge</th>
//                         <th>Status</th>
//                         <th>Actions</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {candidates.length === 0 ? (
//                         <tr>
//                           <td colSpan="8" className="text-center text-muted py-4">
//                             <i className="fas fa-inbox fa-2x mb-2"></i>
//                             <p>No candidates found</p>
//                           </td>
//                         </tr>
//                       ) : (
//                         candidates.map((candidate) => (
//                           <tr key={candidate.id}>
//                             <td>{candidate.fullName}</td>
//                             <td>{candidate.email}</td>
//                             <td>
//                               <small>{candidate.skills}</small>
//                             </td>
//                             <td>{candidate.experience} years</td>
//                             <td>
//                               {candidate.score != null ? (
//                                 <span className="badge bg-info">{candidate.score}%</span>
//                               ) : (
//                                 <span className="text-muted">N/A</span>
//                               )}
//                             </td>
//                             <td>
//                               {candidate.badge && (
//                                 <span className="badge bg-success">{candidate.badge}</span>
//                               )}
//                             </td>
//                             <td>
//                               {candidate.approved ? (
//                                 <span className="badge bg-success">Approved</span>
//                               ) : (
//                                 <span className="badge bg-warning">Pending</span>
//                               )}
//                             </td>
//                             <td>
//                               <Link
//                                 to={`/admin/candidates/${candidate.id}`}
//                                 className="btn btn-sm btn-outline-primary"
//                               >
//                                 View Details
//                               </Link>
//                             </td>
//                           </tr>
//                         ))
//                       )}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default AdminDashboard;

//mainnnnnnnnnnnnnnnnnnnnnnnnnnnn
// import React, { useEffect, useState } from "react";
// import axios from "axios";

// function AdminDashboard() {
//   const [data, setData] = useState({
//     totalCandidates: 0,
//     candidatesWithTest: 0,
//     totalHrs: 0,
//     verifiedHrs: 0,
//     unverifiedHrs: 0,
//     pendingCandidates: 0,
//     totalRevenue: 0,
//     payments: [],
//     candidates: [],
//     paymentStats: {},
//   });

//   useEffect(() => {
//     axios
//       .get("http://localhost:8080/api/admin/dashboard")
//       .then((res) => setData(res.data))
//       .catch((err) => console.error(err));
//   }, []);

//   const {
//     totalCandidates,
//     candidatesWithTest,
//     totalHrs,
//     verifiedHrs,
//     unverifiedHrs,
//     pendingCandidates,
//     totalRevenue,
//     payments,
//     candidates,
//     paymentStats,
//   } = data;

//   return (
//     <div className="container-fluid my-4">
//       {/* Statistics Cards */}
//       <div className="row mb-4">
//         <div className="col-md-3">
//           <div className="card text-white bg-primary">
//             <div className="card-body d-flex justify-content-between">
//               <div>
//                 <h5 className="card-title text-white">{totalCandidates}</h5>
//                 <p className="card-text text-white">Total Candidates</p>
//               </div>
//               <i className="fas fa-users fa-2x text-white"></i>
//             </div>
//           </div>
//         </div>
//         <div className="col-md-3">
//           <div className="card text-white bg-success">
//             <div className="card-body d-flex justify-content-between">
//               <div>
//                 <h5 className="card-title text-white">{candidatesWithTest}</h5>
//                 <p className="card-text text-white">Candidates Taken Test</p>
//               </div>
//               <i className="fas fa-clipboard-check fa-2x text-white"></i>
//             </div>
//           </div>
//         </div>
//         <div className="col-md-3">
//           <div className="card text-dark bg-warning">
//             <div className="card-body d-flex justify-content-between">
//               <div>
//                 <h5 className="card-title">{totalHrs}</h5>
//                 <p className="card-text">Total HRs</p>
//               </div>
//               <i className="fas fa-user-tie fa-2x text-dark"></i>
//             </div>
//           </div>
//         </div>
//         <div className="col-md-3">
//           <div className="card text-white bg-info">
//             <div className="card-body d-flex justify-content-between">
//               <div>
//                 <h5 className="card-title text-white">₹{totalRevenue}</h5>
//                 <p className="card-text text-white">Total Revenue</p>
//               </div>
//               <i className="fas fa-money-bill-wave fa-2x text-white"></i>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="row">
//         {/* Left Column */}
//         <div className="col-md-6">
//           {/* HR Verification Queue */}
//           <div className="card mb-4">
//             <div className="card-header bg-warning text-dark">
//               <h5 className="mb-0">
//                 <i className="fas fa-user-check me-2"></i>
//                 HR Verification Queue
//                 <span className="badge bg-danger ms-2">{unverifiedHrs}</span>
//               </h5>
//             </div>
//             <div className="card-body">
//               {unverifiedHrs === 0 ? (
//                 <div className="text-center text-muted py-3">
//                   <i className="fas fa-check-circle fa-2x mb-2"></i>
//                   <p>No pending HR verifications</p>
//                 </div>
//               ) : (
//                 <div>
//                   <p className="text-muted">
//                     There are <strong>{unverifiedHrs}</strong> HRs waiting for verification.
//                   </p>
//                   <a href="/admin/hrs?filter=unverified" className="btn btn-warning btn-sm">
//                     Review Pending HRs
//                   </a>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Candidate Verification Queue */}
//           <div className="card mb-4">
//             <div className="card-header bg-danger text-white">
//               <h5 className="mb-0">
//                 <i className="fas fa-user-graduate me-2"></i>
//                 Candidate Verification Queue
//                 <span className="badge bg-warning ms-2">{pendingCandidates}</span>
//               </h5>
//             </div>
//             <div className="card-body">
//               {pendingCandidates === 0 ? (
//                 <div className="text-center text-muted py-3">
//                   <i className="fas fa-check-circle fa-2x mb-2"></i>
//                   <p>No pending candidate verifications</p>
//                 </div>
//               ) : (
//                 <div>
//                   <p className="text-muted">
//                     There are <strong>{pendingCandidates}</strong> candidates waiting for ID verification.
//                   </p>
//                   <a href="/admin/candidates/pending" className="btn btn-danger btn-sm">
//                     <i className="fas fa-id-card me-1"></i>Verify Candidates
//                   </a>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Recent Payments */}
//           <div className="card">
//             <div className="card-header bg-success text-white">
//               <h5 className="mb-0">
//                 <i className="fas fa-receipt me-2"></i>
//                 Recent Payments
//                 <span className="badge bg-light text-dark ms-2">{payments?.length || 0}</span>
//               </h5>
//             </div>
//             <div className="card-body">
//               {payments?.length === 0 ? (
//                 <div className="text-center text-muted py-3">
//                   <p>No payments yet</p>
//                 </div>
//               ) : (
//                 payments.map((payment) => (
//                   <div key={payment.id} className="border-bottom pb-2 mb-2">
//                     <div className="d-flex justify-content-between align-items-start">
//                       <div>
//                         <strong>{payment.hr?.fullName}</strong>
//                         <br />
//                         <small className="text-dark">
//                           ₹{payment.amount.toFixed(2)} • {payment.planType}
//                         </small>
//                       </div>
//                       <small className="text-muted">{new Date(payment.completedAt).toLocaleDateString()}</small>
//                     </div>
//                   </div>
//                 ))
//               )}
//               {payments?.length > 0 && (
//                 <div className="text-center mt-3">
//                   <a href="/admin/payments" className="btn btn-outline-success btn-sm">
//                     View All Payments
//                   </a>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Right Column */}
//         <div className="col-md-6">
//           {/* Quick Actions */}
//           <div className="card">
//             <div className="card-header bg-primary text-white">
//               <h5 className="mb-0">
//                 <i className="fas fa-rocket me-2"></i>Quick Actions
//               </h5>
//             </div>
//             <div className="card-body">
//               <div className="row g-3">
//                 <div className="col-md-6">
//                   <a href="/admin/hrs" className="btn btn-outline-primary w-100 h-100 py-3">
//                     <i className="fas fa-user-tie fa-2x mb-2"></i>
//                     <br />
//                     Manage HRs
//                   </a>
//                 </div>
//                 <div className="col-md-6">
//                   <a href="/admin/questions" className="btn btn-outline-success w-100 h-100 py-3">
//                     <i className="fas fa-question-circle fa-2x mb-2"></i>
//                     <br />
//                     Manage Questions
//                   </a>
//                 </div>
//                 <div className="col-md-6">
//                   <a href="/admin/candidates" className="btn btn-outline-info w-100 h-100 py-3">
//                     <i className="fas fa-users fa-2x mb-2"></i>
//                     <br />
//                     View Candidates
//                   </a>
//                 </div>
//                 <div className="col-md-6">
//                   <a href="/admin/candidates/pending" className="btn btn-outline-danger w-100 h-100 py-3">
//                     <i className="fas fa-user-check fa-2x mb-2"></i>
//                     <br />
//                     Verify Candidates
//                   </a>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* System Overview */}
//           <div className="card mt-4">
//             <div className="card-header bg-info text-white">
//               <h5 className="mb-0">
//                 <i className="fas fa-chart-bar me-2"></i>System Overview
//               </h5>
//             </div>
//             <div className="card-body">
//               <div className="row text-center">
//                 <div className="col-4 border-end">
//                   <h4 className="text-success">{verifiedHrs}</h4>
//                   <small>Verified HRs</small>
//                 </div>
//                 <div className="col-4 border-end">
//                   <h4 className="text-warning">{unverifiedHrs}</h4>
//                   <small>Pending HRs</small>
//                 </div>
//                 <div className="col-4">
//                   <h4 className="text-danger">{pendingCandidates}</h4>
//                   <small>Pending Candidates</small>
//                 </div>
//               </div>
//               <hr />
//               <div className="row text-center">
//                 <div className="col-4 border-end">
//                   <h4 className="text-primary">{candidatesWithTest}</h4>
//                   <small>Tests Taken</small>
//                 </div>
//                 <div className="col-4 border-end">
//                   <h4 className="text-success">{paymentStats?.successfulPayments || 0}</h4>
//                   <small>Successful Payments</small>
//                 </div>
//                 <div className="col-4">
//                   <h4 className="text-info">{totalCandidates}</h4>
//                   <small>Total Candidates</small>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Recent Candidates Table */}
//       <div className="row mt-4">
//         <div className="col-12">
//           <div className="card">
//             <div className="card-header bg-dark text-white">
//               <h5 className="mb-0">
//                 <i className="fas fa-user-graduate me-2"></i>Recent Candidates
//               </h5>
//             </div>
//             <div className="card-body table-responsive">
//               <table className="table table-hover">
//                 <thead>
//                   <tr>
//                     <th>Name</th>
//                     <th>Email</th>
//                     <th>Skills</th>
//                     <th>Experience</th>
//                     <th>Score</th>
//                     <th>Badge</th>
//                     <th>Status</th>
//                     <th>Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {candidates?.length === 0 ? (
//                     <tr>
//                       <td colSpan="8" className="text-center text-muted py-4">
//                         <i className="fas fa-inbox fa-2x mb-2"></i>
//                         <p>No candidates found</p>
//                       </td>
//                     </tr>
//                   ) : (
//                     candidates.map((candidate) => (
//                       <tr key={candidate.id}>
//                         <td>{candidate.fullName}</td>
//                         <td>{candidate.email}</td>
//                         <td>
//                           <small>{candidate.skills}</small>
//                         </td>
//                         <td>{candidate.experience} years</td>
//                         <td>
//                           {candidate.score != null ? (
//                             <span className="badge bg-info">{candidate.score}%</span>
//                           ) : (
//                             <span className="text-muted">N/A</span>
//                           )}
//                         </td>
//                         <td>
//                           {candidate.badge && <span className="badge bg-success">{candidate.badge}</span>}
//                         </td>
//                         <td>
//                           {candidate.approved ? (
//                             <span className="badge bg-success">Approved</span>
//                           ) : (
//                             <span className="badge bg-warning">Pending</span>
//                           )}
//                         </td>
//                         <td>
//                           <a
//                             href={`/admin/candidates/${candidate.id}`}
//                             className="btn btn-sm btn-outline-primary"
//                           >
//                             View Details
//                           </a>
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default AdminDashboard;



// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { Link } from "react-router-dom";

// function AdminDashboard() {
//   const [data, setData] = useState({
//     totalCandidates: 0,
//     candidatesWithTest: 0,
//     totalHrs: 0,
//     verifiedHrs: 0,
//     unverifiedHrs: 0,
//     pendingCandidates: 0,
//     totalRevenue: 0,
//     payments: [],
//     candidates: [],
//     paymentStats: {},
//   });

//   useEffect(() => {
//     axios
//       .get("http://localhost:8080/api/admin/dashboard")
//       .then((res) => setData(res.data))
//       .catch((err) => console.error(err));
//   }, []);

//   const {
//     totalCandidates,
//     candidatesWithTest,
//     totalHrs,
//     verifiedHrs,
//     unverifiedHrs,
//     pendingCandidates,
//     totalRevenue,
//     payments,
//     candidates,
//     paymentStats,
//   } = data;

//   return (
//     <div className="container-fluid my-4">
//       {/* Statistics Cards */}
//       <div className="row mb-4">
//         <div className="col-md-3">
//           <div className="card text-white bg-primary">
//             <div className="card-body d-flex justify-content-between">
//               <div>
//                 <h5 className="card-title text-white">{totalCandidates}</h5>
//                 <p className="card-text text-white">Total Candidates</p>
//               </div>
//               <i className="fas fa-users fa-2x text-white"></i>
//             </div>
//           </div>
//         </div>
//         <div className="col-md-3">
//           <div className="card text-white bg-success">
//             <div className="card-body d-flex justify-content-between">
//               <div>
//                 <h5 className="card-title text-white">{candidatesWithTest}</h5>
//                 <p className="card-text text-white">Candidates Taken Test</p>
//               </div>
//               <i className="fas fa-clipboard-check fa-2x text-white"></i>
//             </div>
//           </div>
//         </div>
//         <div className="col-md-3">
//           <div className="card text-dark bg-warning">
//             <div className="card-body d-flex justify-content-between">
//               <div>
//                 <h5 className="card-title">{totalHrs}</h5>
//                 <p className="card-text">Total HRs</p>
//               </div>
//               <i className="fas fa-user-tie fa-2x text-dark"></i>
//             </div>
//           </div>
//         </div>
//         <div className="col-md-3">
//           <div className="card text-white bg-info">
//             <div className="card-body d-flex justify-content-between">
//               <div>
//                 <h5 className="card-title text-white">₹{totalRevenue}</h5>
//                 <p className="card-text text-white">Total Revenue</p>
//               </div>
//               <i className="fas fa-money-bill-wave fa-2x text-white"></i>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="row">
//         {/* Left Column */}
//         <div className="col-md-6">
//           {/* HR Verification Queue */}
//           <div className="card mb-4">
//             <div className="card-header bg-warning text-dark">
//               <h5 className="mb-0">
//                 <i className="fas fa-user-check me-2"></i>
//                 HR Verification Queue
//                 <span className="badge bg-danger ms-2">{unverifiedHrs}</span>
//               </h5>
//             </div>
//             <div className="card-body">
//               {unverifiedHrs === 0 ? (
//                 <div className="text-center text-muted py-3">
//                   <i className="fas fa-check-circle fa-2x mb-2"></i>
//                   <p>No pending HR verifications</p>
//                 </div>
//               ) : (
//                 <div>
//                   <p className="text-muted">
//                     There are <strong>{unverifiedHrs}</strong> HRs waiting for verification.
//                   </p>
//                   <Link to="/admin/hrs?filter=unverified" className="btn btn-warning btn-sm">
//                     Review Pending HRs
//                   </Link>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Candidate Verification Queue */}
//           <div className="card mb-4">
//             <div className="card-header bg-danger text-white">
//               <h5 className="mb-0">
//                 <i className="fas fa-user-graduate me-2"></i>
//                 Candidate Verification Queue
//                 <span className="badge bg-warning ms-2">{pendingCandidates}</span>
//               </h5>
//             </div>
//             <div className="card-body">
//               {pendingCandidates === 0 ? (
//                 <div className="text-center text-muted py-3">
//                   <i className="fas fa-check-circle fa-2x mb-2"></i>
//                   <p>No pending candidate verifications</p>
//                 </div>
//               ) : (
//                 <div>
//                   <p className="text-muted">
//                     There are <strong>{pendingCandidates}</strong> candidates waiting for ID verification.
//                   </p>
//                   <Link to="/admin/candidates/pending" className="btn btn-danger btn-sm">
//                     <i className="fas fa-id-card me-1"></i>Verify Candidates
//                   </Link>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Recent Payments */}
//           <div className="card">
//             <div className="card-header bg-success text-white">
//               <h5 className="mb-0">
//                 <i className="fas fa-receipt me-2"></i>
//                 Recent Payments
//                 <span className="badge bg-light text-dark ms-2">{payments?.length || 0}</span>
//               </h5>
//             </div>
//             <div className="card-body">
//               {payments?.length === 0 ? (
//                 <div className="text-center text-muted py-3">
//                   <p>No payments yet</p>
//                 </div>
//               ) : (
//                 payments.map((payment) => (
//                   <div key={payment.id} className="border-bottom pb-2 mb-2">
//                     <div className="d-flex justify-content-between align-items-start">
//                       <div>
//                         <strong>{payment.hr?.fullName}</strong>
//                         <br />
//                         <small className="text-dark">
//                           ₹{payment.amount.toFixed(2)} • {payment.planType}
//                         </small>
//                       </div>
//                       <small className="text-muted">{new Date(payment.completedAt).toLocaleDateString()}</small>
//                     </div>
//                   </div>
//                 ))
//               )}
//               {payments?.length > 0 && (
//                 <div className="text-center mt-3">
//                   <Link to="/admin/payments" className="btn btn-outline-success btn-sm">
//                     View All Payments
//                   </Link>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Right Column */}
//         <div className="col-md-6">
//           {/* Quick Actions */}
//           <div className="card">
//             <div className="card-header bg-primary text-white">
//               <h5 className="mb-0">
//                 <i className="fas fa-rocket me-2"></i>Quick Actions
//               </h5>
//             </div>
//             <div className="card-body">
//               <div className="row g-3">
//                 <div className="col-md-6">
//                   <Link to="/admin/hrs" className="btn btn-outline-primary w-100 h-100 py-3">
//                     <i className="fas fa-user-tie fa-2x mb-2"></i>
//                     <br />
//                     Manage HRs
//                   </Link>
//                 </div>
//                 <div className="col-md-6">
//                   <Link to="/admin/questions" className="btn btn-outline-success w-100 h-100 py-3">
//                     <i className="fas fa-question-circle fa-2x mb-2"></i>
//                     <br />
//                     Manage Questions
//                   </Link>
//                 </div>
//                 <div className="col-md-6">
//                   <Link to="/admin/candidates" className="btn btn-outline-info w-100 h-100 py-3">
//                     <i className="fas fa-users fa-2x mb-2"></i>
//                     <br />
//                     View Candidates
//                   </Link>
//                 </div>
//                 <div className="col-md-6">
//                   <Link to="/admin/candidates/pending" className="btn btn-outline-danger w-100 h-100 py-3">
//                     <i className="fas fa-user-check fa-2x mb-2"></i>
//                     <br />
//                     Verify Candidates
//                   </Link>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* System Overview */}
//           <div className="card mt-4">
//             <div className="card-header bg-info text-white">
//               <h5 className="mb-0">
//                 <i className="fas fa-chart-bar me-2"></i>System Overview
//               </h5>
//             </div>
//             <div className="card-body">
//               <div className="row text-center">
//                 <div className="col-4 border-end">
//                   <h4 className="text-success">{verifiedHrs}</h4>
//                   <small>Verified HRs</small>
//                 </div>
//                 <div className="col-4 border-end">
//                   <h4 className="text-warning">{unverifiedHrs}</h4>
//                   <small>Pending HRs</small>
//                 </div>
//                 <div className="col-4">
//                   <h4 className="text-danger">{pendingCandidates}</h4>
//                   <small>Pending Candidates</small>
//                 </div>
//               </div>
//               <hr />
//               <div className="row text-center">
//                 <div className="col-4 border-end">
//                   <h4 className="text-primary">{candidatesWithTest}</h4>
//                   <small>Tests Taken</small>
//                 </div>
//                 <div className="col-4 border-end">
//                   <h4 className="text-success">{paymentStats?.successfulPayments || 0}</h4>
//                   <small>Successful Payments</small>
//                 </div>
//                 <div className="col-4">
//                   <h4 className="text-info">{totalCandidates}</h4>
//                   <small>Total Candidates</small>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Recent Candidates Table */}
//       <div className="row mt-4">
//         <div className="col-12">
//           <div className="card">
//             <div className="card-header bg-dark text-white">
//               <h5 className="mb-0">
//                 <i className="fas fa-user-graduate me-2"></i>Recent Candidates
//               </h5>
//             </div>
//             <div className="card-body table-responsive">
//               <table className="table table-hover">
//                 <thead>
//                   <tr>
//                     <th>Name</th>
//                     <th>Email</th>
//                     <th>Skills</th>
//                     <th>Experience</th>
//                     <th>Score</th>
//                     <th>Badge</th>
//                     <th>Status</th>
//                     <th>Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {candidates?.length === 0 ? (
//                     <tr>
//                       <td colSpan="8" className="text-center text-muted py-4">
//                         <i className="fas fa-inbox fa-2x mb-2"></i>
//                         <p>No candidates found</p>
//                       </td>
//                     </tr>
//                   ) : (
//                     candidates.map((candidate) => (
//                       <tr key={candidate.id}>
//                         <td>{candidate.fullName}</td>
//                         <td>{candidate.email}</td>
//                         <td>
//                           <small>{candidate.skills}</small>
//                         </td>
//                         <td>{candidate.experience} years</td>
//                         <td>
//                           {candidate.score != null ? (
//                             <span className="badge bg-info">{candidate.score}%</span>
//                           ) : (
//                             <span className="text-muted">N/A</span>
//                           )}
//                         </td>
//                         <td>
//                           {candidate.badge && <span className="badge bg-success">{candidate.badge}</span>}
//                         </td>
//                         <td>
//                           {candidate.approved ? (
//                             <span className="badge bg-success">Approved</span>
//                           ) : (
//                             <span className="badge bg-warning">Pending</span>
//                           )}
//                         </td>
//                         <td>
//                           <Link
//                             to={`/admin/candidates/${candidate.id}`}
//                             className="btn btn-sm btn-outline-primary"
//                           >
//                             View Details
//                           </Link>
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default AdminDashboard;


// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { Link } from "react-router-dom";

// function AdminDashboard() {
//   const [data, setData] = useState({
//     totalCandidates: 0,
//     candidatesWithTest: 0,
//     totalHrs: 0,
//     verifiedHrs: 0,
//     unverifiedHrs: 0,
//     pendingCandidates: 0,
//     totalRevenue: 0,
//     payments: [],
//     candidates: [],
//     paymentStats: {},
//   });

//   useEffect(() => {
//     axios
//       .get("http://localhost:8080/api/admin/dashboard")
//       .then((res) => setData(res.data))
//       .catch((err) => console.error(err));
//   }, []);

//   const {
//     totalCandidates,
//     candidatesWithTest,
//     totalHrs,
//     verifiedHrs,
//     unverifiedHrs,
//     pendingCandidates,
//     totalRevenue,
//     payments,
//     candidates,
//     paymentStats,
//   } = data;

//   return (
//     /* FULL PAGE WRAPPER */
//     <div
//       className="admin-dashboard-wrapper"
//       style={{
//         minHeight: "100vh",
//         width: "100%",
//         backgroundColor: "#0f2027",
//         backgroundImage: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
//         padding: "20px",
//         color: "#ffffff",
//       }}
//     >
//       {/* FULL WIDTH CONTAINER */}
//       <div className="container-fluid px-4">

//         {/* ================= STAT CARDS ================= */}
//         <div className="row mb-4">
//           <div className="col-md-3">
//             <div className="card bg-primary text-white">
//               <div className="card-body d-flex justify-content-between">
//                 <div>
//                   <h4>{totalCandidates}</h4>
//                   <p>Total Candidates</p>
//                 </div>
//                 <i className="fas fa-users fa-2x"></i>
//               </div>
//             </div>
//           </div>

//           <div className="col-md-3">
//             <div className="card bg-success text-white">
//               <div className="card-body d-flex justify-content-between">
//                 <div>
//                   <h4>{candidatesWithTest}</h4>
//                   <p>Candidates Taken Test</p>
//                 </div>
//                 <i className="fas fa-clipboard-check fa-2x"></i>
//               </div>
//             </div>
//           </div>

//           <div className="col-md-3">
//             <div className="card bg-warning text-dark">
//               <div className="card-body d-flex justify-content-between">
//                 <div>
//                   <h4>{totalHrs}</h4>
//                   <p>Total HRs</p>
//                 </div>
//                 <i className="fas fa-user-tie fa-2x"></i>
//               </div>
//             </div>
//           </div>

//           <div className="col-md-3">
//             <div className="card bg-info text-white">
//               <div className="card-body d-flex justify-content-between">
//                 <div>
//                   <h4>₹{totalRevenue}</h4>
//                   <p>Total Revenue</p>
//                 </div>
//                 <i className="fas fa-money-bill-wave fa-2x"></i>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* ================= MAIN CONTENT ================= */}
//         <div className="row">
//           {/* LEFT */}
//           <div className="col-md-6">
//             <div className="card mb-4 text-dark">
//               <div className="card-header bg-warning fw-bold">
//                 HR Verification Queue
//               </div>
//               <div className="card-body">
//                 {unverifiedHrs === 0 ? (
//                   <p className="text-muted">No pending HR verifications</p>
//                 ) : (
//                   <>
//                     <p>
//                       There are <strong>{unverifiedHrs}</strong> HRs waiting.
//                     </p>
//                     <Link to="/admin/hrs?filter=unverified" className="btn btn-warning btn-sm">
//                       Review Pending HRs
//                     </Link>
//                   </>
//                 )}
//               </div>
//             </div>

//             <div className="card mb-4 text-dark">
//               <div className="card-header bg-danger text-white fw-bold">
//                 Candidate Verification Queue
//               </div>
//               <div className="card-body">
//                 {pendingCandidates === 0 ? (
//                   <p className="text-muted">No pending candidate verifications</p>
//                 ) : (
//                   <>
//                     <p>
//                       <strong>{pendingCandidates}</strong> candidates waiting.
//                     </p>
//                     <Link to="/admin/candidates/pending" className="btn btn-danger btn-sm">
//                       Verify Candidates
//                     </Link>
//                   </>
//                 )}
//               </div>
//             </div>

//             <div className="card text-dark">
//               <div className="card-header bg-success text-white fw-bold">
//                 Recent Payments
//               </div>
//               <div className="card-body">
//                 {payments?.length === 0 ? (
//                   <p className="text-muted">No payments yet</p>
//                 ) : (
//                   payments.map((payment) => (
//                     <div key={payment.id} className="border-bottom pb-2 mb-2">
//                       <strong>{payment.hr?.fullName}</strong>
//                       <div className="text-muted">
//                         ₹{payment.amount.toFixed(2)} • {payment.planType}
//                       </div>
//                     </div>
//                   ))
//                 )}
//               </div>
//             </div>
//           </div>

//           {/* RIGHT */}
//           <div className="col-md-6">
//             <div className="card text-dark">
//               <div className="card-header bg-primary text-white fw-bold">
//                 Quick Actions
//               </div>
//               <div className="card-body">
//                 <div className="row g-3">
//                   <div className="col-md-6">
//                     <Link to="/admin/hrs" className="btn btn-outline-primary w-100">
//                       Manage HRs
//                     </Link>
//                   </div>
//                   <div className="col-md-6">
//                     <Link to="/admin/questions" className="btn btn-outline-success w-100">
//                       Manage Questions
//                     </Link>
//                   </div>
//                   <div className="col-md-6">
//                     <Link to="/admin/candidates" className="btn btn-outline-info w-100">
//                       View Candidates
//                     </Link>
//                   </div>
//                   <div className="col-md-6">
//                     <Link to="/admin/candidates/pending" className="btn btn-outline-danger w-100">
//                       Verify Candidates
//                     </Link>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* ================= TABLE ================= */}
//         <div className="row mt-4">
//           <div className="col-12">
//             <div className="card text-dark">
//               <div className="card-header bg-dark text-white fw-bold">
//                 Recent Candidates
//               </div>
//               <div className="card-body table-responsive">
//                 <table className="table table-hover table-striped">
//                   <thead className="table-dark">
//                     <tr>
//                       <th>Name</th>
//                       <th>Email</th>
//                       <th>Skills</th>
//                       <th>Experience</th>
//                       <th>Score</th>
//                       <th>Status</th>
//                       <th>Action</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {candidates?.length === 0 ? (
//                       <tr>
//                         <td colSpan="7" className="text-center text-muted">
//                           No candidates found
//                         </td>
//                       </tr>
//                     ) : (
//                       candidates.map((c) => (
//                         <tr key={c.id}>
//                           <td>{c.fullName}</td>
//                           <td>{c.email}</td>
//                           <td>{c.skills}</td>
//                           <td>{c.experience} yrs</td>
//                           <td>{c.score ?? "N/A"}</td>
//                           <td>
//                             <span className={`badge ${c.approved ? "bg-success" : "bg-warning"}`}>
//                               {c.approved ? "Approved" : "Pending"}
//                             </span>
//                           </td>
//                           <td>
//                             <Link
//                               to={`/admin/candidates/${c.id}`}
//                               className="btn btn-sm btn-outline-primary"
//                             >
//                               View
//                             </Link>
//                           </td>
//                         </tr>
//                       ))
//                     )}
//                   </tbody>
//                 </table>
//               </div>
//             </div>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// }

// export default AdminDashboard;


// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { Link } from "react-router-dom";

// function AdminDashboard() {
//   const [data, setData] = useState({
//     totalCandidates: 0,
//     candidatesWithTest: 0,
//     totalHrs: 0,
//     verifiedHrs: 0,
//     unverifiedHrs: 0,
//     pendingCandidates: 0,
//     totalRevenue: 0,
//     payments: [],
//     candidates: [],
//     paymentStats: {},
//   });

//   useEffect(() => {
//     axios
//       .get("http://localhost:8080/api/admin/dashboard")
//       .then((res) => setData(res.data))
//       .catch((err) => console.error(err));
//   }, []);

//   const {
//     totalCandidates,
//     candidatesWithTest,
//     totalHrs,
//     verifiedHrs,
//     unverifiedHrs,
//     pendingCandidates,
//     totalRevenue,
//     payments,
//     candidates,
//     paymentStats,
//   } = data;

//   return (
//     <div style={{ backgroundColor: '#f8f9fa', minHeight: '100vh', padding: '20px' }}>
//       <div className="container-fluid my-4">
//         {/* Statistics Cards */}
//         <div className="row mb-4">
//           <div className="col-md-3">
//             <div className="card text-white bg-primary">
//               <div className="card-body d-flex justify-content-between">
//                 <div>
//                   <h5 className="card-title text-white">{totalCandidates}</h5>
//                   <p className="card-text text-white">Total Candidates</p>
//                 </div>
//                 <i className="fas fa-users fa-2x text-white"></i>
//               </div>
//             </div>
//           </div>

//           <div className="col-md-3">
//             <div className="card text-white bg-success">
//               <div className="card-body d-flex justify-content-between">
//                 <div>
//                   <h5 className="card-title text-white">{candidatesWithTest}</h5>
//                   <p className="card-text text-white">Candidates Taken Test</p>
//                 </div>
//                 <i className="fas fa-clipboard-check fa-2x text-white"></i>
//               </div>
//             </div>
//           </div>

//           <div className="col-md-3">
//             <div className="card text-dark bg-warning">
//               <div className="card-body d-flex justify-content-between">
//                 <div>
//                   <h5 className="card-title text-dark">{totalHrs}</h5>
//                   <p className="card-text text-dark">Total HRs</p>
//                 </div>
//                 <i className="fas fa-user-tie fa-2x text-dark"></i>
//               </div>
//             </div>
//           </div>

//           <div className="col-md-3">
//             <div className="card text-white bg-info">
//               <div className="card-body d-flex justify-content-between">
//                 <div>
//                   <h5 className="card-title text-white">₹{totalRevenue}</h5>
//                   <p className="card-text text-white">Total Revenue</p>
//                 </div>
//                 <i className="fas fa-money-bill-wave fa-2x text-white"></i>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="row">
//           {/* Left Column */}
//           <div className="col-md-6">
//             {/* HR Verification Queue */}
//             <div className="card mb-4" style={{ backgroundColor: '#fff' }}>
//               <div className="card-header bg-warning text-dark">
//                 <h5 className="mb-0">
//                   <i className="fas fa-user-check me-2"></i>
//                   HR Verification Queue
//                   <span className="badge bg-danger ms-2">{unverifiedHrs}</span>
//                 </h5>
//               </div>
//               <div className="card-body" style={{ color: '#212529' }}>
//                 {unverifiedHrs === 0 ? (
//                   <div className="text-center text-muted py-3">
//                     <i className="fas fa-check-circle fa-2x mb-2"></i>
//                     <p>No pending HR verifications</p>
//                   </div>
//                 ) : (
//                   <div>
//                     <p className="text-muted">
//                       There are <strong>{unverifiedHrs}</strong> HRs waiting for verification.
//                     </p>
//                     <Link to="/admin/hrs?filter=unverified" className="btn btn-warning btn-sm">
//                       Review Pending HRs
//                     </Link>
//                   </div>
//                 )}
//               </div>
//             </div>

//             {/* Candidate Verification Queue */}
//             <div className="card mb-4" style={{ backgroundColor: '#fff' }}>
//               <div className="card-header bg-danger text-white">
//                 <h5 className="mb-0">
//                   <i className="fas fa-user-graduate me-2"></i>
//                   Candidate Verification Queue
//                   <span className="badge bg-warning ms-2">{pendingCandidates}</span>
//                 </h5>
//               </div>
//               <div className="card-body" style={{ color: '#212529' }}>
//                 {pendingCandidates === 0 ? (
//                   <div className="text-center text-muted py-3">
//                     <i className="fas fa-check-circle fa-2x mb-2"></i>
//                     <p>No pending candidate verifications</p>
//                   </div>
//                 ) : (
//                   <div>
//                     <p className="text-muted">
//                       There are <strong>{pendingCandidates}</strong> candidates waiting for ID verification.
//                     </p>
//                     <Link to="/admin/candidates/pending" className="btn btn-danger btn-sm">
//                       <i className="fas fa-id-card me-1"></i>Verify Candidates
//                     </Link>
//                   </div>
//                 )}
//               </div>
//             </div>

//             {/* Recent Payments */}
//             <div className="card" style={{ backgroundColor: '#fff' }}>
//               <div className="card-header bg-success text-white">
//                 <h5 className="mb-0">
//                   <i className="fas fa-receipt me-2"></i>
//                   Recent Payments
//                   <span className="badge bg-light text-dark ms-2">{payments?.length || 0}</span>
//                 </h5>
//               </div>
//               <div className="card-body" style={{ color: '#212529' }}>
//                 {payments?.length === 0 ? (
//                   <div className="text-center text-muted py-3">
//                     <p>No payments yet</p>
//                   </div>
//                 ) : (
//                   payments.map((payment) => (
//                     <div key={payment.id} className="border-bottom pb-2 mb-2">
//                       <div className="d-flex justify-content-between align-items-start">
//                         <div style={{ color: '#212529' }}>
//                           <strong>{payment.hr?.fullName}</strong>
//                           <br />
//                           <small className="text-dark">
//                             ₹{payment.amount.toFixed(2)} • {payment.planType}
//                           </small>
//                         </div>
//                         <small className="text-muted">
//                           {new Date(payment.completedAt).toLocaleDateString()}
//                         </small>
//                       </div>
//                     </div>
//                   ))
//                 )}
//                 {payments?.length > 0 && (
//                   <div className="text-center mt-3">
//                     <Link to="/admin/payments" className="btn btn-outline-success btn-sm">
//                       View All Payments
//                     </Link>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>

//           {/* Right Column */}
//           <div className="col-md-6">
//             {/* Quick Actions */}
//             <div className="card" style={{ backgroundColor: '#fff' }}>
//               <div className="card-header bg-primary text-white">
//                 <h5 className="mb-0">
//                   <i className="fas fa-rocket me-2"></i>Quick Actions
//                 </h5>
//               </div>
//               <div className="card-body">
//                 <div className="row g-3">
//                   <div className="col-md-6">
//                     <Link
//                       to="/admin/hrs"
//                       className="btn btn-outline-primary w-100 h-100 py-3"
//                       style={{ textDecoration: 'none' }}
//                     >
//                       <i className="fas fa-user-tie fa-2x mb-2"></i>
//                       <br />
//                       Manage HRs
//                     </Link>
//                   </div>
//                   <div className="col-md-6">
//                     <Link
//                       to="/admin/questions"
//                       className="btn btn-outline-success w-100 h-100 py-3"
//                       style={{ textDecoration: 'none' }}
//                     >
//                       <i className="fas fa-question-circle fa-2x mb-2"></i>
//                       <br />
//                       Manage Questions
//                     </Link>
//                   </div>
//                   <div className="col-md-6">
//                     <Link
//                       to="/admin/candidates"
//                       className="btn btn-outline-info w-100 h-100 py-3"
//                       style={{ textDecoration: 'none' }}
//                     >
//                       <i className="fas fa-users fa-2x mb-2"></i>
//                       <br />
//                       View Candidates
//                     </Link>
//                   </div>
//                   <div className="col-md-6">
//                     <Link
//                       to="/admin/candidates/pending"
//                       className="btn btn-outline-danger w-100 h-100 py-3"
//                       style={{ textDecoration: 'none' }}
//                     >
//                       <i className="fas fa-user-check fa-2x mb-2"></i>
//                       <br />
//                       Verify Candidates
//                     </Link>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* System Overview */}
//             <div className="card mt-4" style={{ backgroundColor: '#fff' }}>
//               <div className="card-header bg-info text-white">
//                 <h5 className="mb-0">
//                   <i className="fas fa-chart-bar me-2"></i>System Overview
//                 </h5>
//               </div>
//               <div className="card-body" style={{ color: '#212529' }}>
//                 <div className="row text-center">
//                   <div className="col-4 border-end">
//                     <h4 className="text-success">{verifiedHrs}</h4>
//                     <small style={{ color: '#6c757d' }}>Verified HRs</small>
//                   </div>
//                   <div className="col-4 border-end">
//                     <h4 className="text-warning">{unverifiedHrs}</h4>
//                     <small style={{ color: '#6c757d' }}>Pending HRs</small>
//                   </div>
//                   <div className="col-4">
//                     <h4 className="text-danger">{pendingCandidates}</h4>
//                     <small style={{ color: '#6c757d' }}>Pending Candidates</small>
//                   </div>
//                 </div>
//                 <hr />
//                 <div className="row text-center">
//                   <div className="col-4 border-end">
//                     <h4 className="text-primary">{candidatesWithTest}</h4>
//                     <small style={{ color: '#6c757d' }}>Tests Taken</small>
//                   </div>
//                   <div className="col-4 border-end">
//                     <h4 className="text-success">{paymentStats?.successfulPayments || 0}</h4>
//                     <small style={{ color: '#6c757d' }}>Successful Payments</small>
//                   </div>
//                   <div className="col-4">
//                     <h4 className="text-info">{totalCandidates}</h4>
//                     <small style={{ color: '#6c757d' }}>Total Candidates</small>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Recent Candidates Table */}
//         <div className="row mt-4">
//           <div className="col-12">
//             <div className="card" style={{ backgroundColor: '#fff' }}>
//               <div className="card-header bg-dark text-white">
//                 <h5 className="mb-0">
//                   <i className="fas fa-user-graduate me-2"></i>Recent Candidates
//                 </h5>
//               </div>
//               <div className="card-body table-responsive">
//                 <table className="table table-hover">
//                   <thead>
//                     <tr style={{ color: '#212529' }}>
//                       <th>Name</th>
//                       <th>Email</th>
//                       <th>Skills</th>
//                       <th>Experience</th>
//                       <th>Score</th>
//                       <th>Badge</th>
//                       <th>Status</th>
//                       <th>Actions</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {candidates?.length === 0 ? (
//                       <tr>
//                         <td colSpan="8" className="text-center text-muted py-4">
//                           <i className="fas fa-inbox fa-2x mb-2"></i>
//                           <p>No candidates found</p>
//                         </td>
//                       </tr>
//                     ) : (
//                       candidates.map((candidate) => (
//                         <tr key={candidate.id} style={{ color: '#212529' }}>
//                           <td>{candidate.fullName}</td>
//                           <td>{candidate.email}</td>
//                           <td>
//                             <small>{candidate.skills}</small>
//                           </td>
//                           <td>{candidate.experience} years</td>
//                           <td>
//                             {candidate.score != null ? (
//                               <span className="badge bg-info">{candidate.score}%</span>
//                             ) : (
//                               <span className="text-muted">N/A</span>
//                             )}
//                           </td>
//                           <td>
//                             {candidate.badge && (
//                               <span className="badge bg-success">{candidate.badge}</span>
//                             )}
//                           </td>
//                           <td>
//                             {candidate.approved ? (
//                               <span className="badge bg-success">Approved</span>
//                             ) : (
//                               <span className="badge bg-warning text-dark">Pending</span>
//                             )}
//                           </td>
//                           <td>
//                             <Link
//                               to={`/admin/candidates/${candidate.id}`}
//                               className="btn btn-sm btn-outline-primary"
//                             >
//                               View Details
//                             </Link>
//                           </td>
//                         </tr>
//                       ))
//                     )}
//                   </tbody>
//                 </table>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default AdminDashboard;


import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function AdminDashboard() {
  const [data, setData] = useState({
    totalCandidates: 0,
    candidatesWithTest: 0,
    totalHrs: 0,
    verifiedHrs: 0,
    unverifiedHrs: 0,
    pendingCandidates: 0,
    totalRevenue: 0,
    payments: [],
    candidates: [],
    paymentStats: {},
  });

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/admin/dashboard")
      .then((res) => setData(res.data))
      .catch((err) => console.error(err));
  }, []);

  const {
    totalCandidates,
    candidatesWithTest,
    totalHrs,
    verifiedHrs,
    unverifiedHrs,
    pendingCandidates,
    totalRevenue,
    payments,
    candidates,
    paymentStats,
  } = data;

  return (
    <div style={{ 
      backgroundColor: '#f8f9fa', 
      minHeight: '100vh', 
      width: '100%',
      padding: '20px',
      marginLeft: '0',
      marginRight: '0'
    }}>
      <div style={{ maxWidth: '100%', width: '100%', margin: '0 auto' }}>
        {/* Statistics Cards */}
        <div className="row mb-4">
          <div className="col-md-3 mb-3">
            <div className="card text-white bg-primary">
              <div className="card-body d-flex justify-content-between">
                <div>
                  <h5 className="card-title text-white">{totalCandidates}</h5>
                  <p className="card-text text-white">Total Candidates</p>
                </div>
                <i className="fas fa-users fa-2x text-white"></i>
              </div>
            </div>
          </div>

          <div className="col-md-3 mb-3">
            <div className="card text-white bg-success">
              <div className="card-body d-flex justify-content-between">
                <div>
                  <h5 className="card-title text-white">{candidatesWithTest}</h5>
                  <p className="card-text text-white">Candidates Taken Test</p>
                </div>
                <i className="fas fa-clipboard-check fa-2x text-white"></i>
              </div>
            </div>
          </div>

          <div className="col-md-3 mb-3">
            <div className="card text-dark bg-warning">
              <div className="card-body d-flex justify-content-between">
                <div>
                  <h5 className="card-title text-dark">{totalHrs}</h5>
                  <p className="card-text text-dark">Total HRs</p>
                </div>
                <i className="fas fa-user-tie fa-2x text-dark"></i>
              </div>
            </div>
          </div>

          <div className="col-md-3 mb-3">
            <div className="card text-white bg-info">
              <div className="card-body d-flex justify-content-between">
                <div>
                  <h5 className="card-title text-white">₹{totalRevenue}</h5>
                  <p className="card-text text-white">Total Revenue</p>
                </div>
                <i className="fas fa-money-bill-wave fa-2x text-white"></i>
              </div>
            </div>
          </div>
        </div>

        <div className="row">
          {/* Left Column */}
          <div className="col-lg-6 col-md-12 mb-4">
            {/* HR Verification Queue */}
            <div className="card mb-4" style={{ backgroundColor: '#fff' }}>
              <div className="card-header bg-warning text-dark">
                <h5 className="mb-0">
                  <i className="fas fa-user-check me-2"></i>
                  HR Verification Queue
                  <span className="badge bg-danger ms-2">{unverifiedHrs}</span>
                </h5>
              </div>
              <div className="card-body" style={{ color: '#212529' }}>
                {unverifiedHrs === 0 ? (
                  <div className="text-center text-muted py-3">
                    <i className="fas fa-check-circle fa-2x mb-2"></i>
                    <p>No pending HR verifications</p>
                  </div>
                ) : (
                  <div>
                    <p className="text-muted">
                      There are <strong>{unverifiedHrs}</strong> HRs waiting for verification.
                    </p>
                    <Link to="/admin/hrs?filter=unverified" className="btn btn-warning btn-sm">
                      Review Pending HRs
                    </Link>
                  </div>
                )}
              </div>
            </div>

            {/* Candidate Verification Queue */}
            <div className="card mb-4" style={{ backgroundColor: '#fff' }}>
              <div className="card-header bg-danger text-white">
                <h5 className="mb-0">
                  <i className="fas fa-user-graduate me-2"></i>
                  Candidate Verification Queue
                  <span className="badge bg-warning ms-2">{pendingCandidates}</span>
                </h5>
              </div>
              <div className="card-body" style={{ color: '#212529' }}>
                {pendingCandidates === 0 ? (
                  <div className="text-center text-muted py-3">
                    <i className="fas fa-check-circle fa-2x mb-2"></i>
                    <p>No pending candidate verifications</p>
                  </div>
                ) : (
                  <div>
                    <p className="text-muted">
                      There are <strong>{pendingCandidates}</strong> candidates waiting for ID verification.
                    </p>
                    <Link to="/admin/candidates/pending" className="btn btn-danger btn-sm">
                      <i className="fas fa-id-card me-1"></i>Verify Candidates
                    </Link>
                  </div>
                )}
              </div>
            </div>

            {/* Recent Payments */}
            <div className="card" style={{ backgroundColor: '#fff' }}>
              <div className="card-header bg-success text-white">
                <h5 className="mb-0">
                  <i className="fas fa-receipt me-2"></i>
                  Recent Payments
                  <span className="badge bg-light text-dark ms-2">{payments?.length || 0}</span>
                </h5>
              </div>
              <div className="card-body" style={{ color: '#212529' }}>
                {payments?.length === 0 ? (
                  <div className="text-center text-muted py-3">
                    <p>No payments yet</p>
                  </div>
                ) : (
                  payments.map((payment) => (
                    <div key={payment.id} className="border-bottom pb-2 mb-2">
                      <div className="d-flex justify-content-between align-items-start">
                        <div style={{ color: '#212529' }}>
                          <strong>{payment.hr?.fullName}</strong>
                          <br />
                          <small className="text-dark">
                            ₹{payment.amount.toFixed(2)} • {payment.planType}
                          </small>
                        </div>
                        <small className="text-muted">
                          {new Date(payment.completedAt).toLocaleDateString()}
                        </small>
                      </div>
                    </div>
                  ))
                )}
                {payments?.length > 0 && (
                  <div className="text-center mt-3">
                    <Link to="/admin/payments" className="btn btn-outline-success btn-sm">
                      View All Payments
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="col-lg-6 col-md-12 mb-4">
            {/* Quick Actions */}
            <div className="card" style={{ backgroundColor: '#fff' }}>
              <div className="card-header bg-primary text-white">
                <h5 className="mb-0">
                  <i className="fas fa-rocket me-2"></i>Quick Actions
                </h5>
              </div>
              <div className="card-body">
                <div className="row g-3">
                  <div className="col-6">
                    <Link
                      to="/admin/hrs"
                      className="btn btn-outline-primary w-100 h-100 py-3"
                      style={{ textDecoration: 'none' }}
                    >
                      <i className="fas fa-user-tie fa-2x mb-2"></i>
                      <br />
                      Manage HRs
                    </Link>
                  </div>
                  <div className="col-6">
                    <Link
                      to="/admin/questions"
                      className="btn btn-outline-success w-100 h-100 py-3"
                      style={{ textDecoration: 'none' }}
                    >
                      <i className="fas fa-question-circle fa-2x mb-2"></i>
                      <br />
                      Manage Questions
                    </Link>
                  </div>
                  <div className="col-6">
                    <Link
                      to="/admin/candidates"
                      className="btn btn-outline-info w-100 h-100 py-3"
                      style={{ textDecoration: 'none' }}
                    >
                      <i className="fas fa-users fa-2x mb-2"></i>
                      <br />
                      View Candidates
                    </Link>
                  </div>
                  <div className="col-6">
                    <Link
                      to="/admin/candidates/pending"
                      className="btn btn-outline-danger w-100 h-100 py-3"
                      style={{ textDecoration: 'none' }}
                    >
                      <i className="fas fa-user-check fa-2x mb-2"></i>
                      <br />
                      Verify Candidates
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* System Overview */}
            <div className="card mt-4" style={{ backgroundColor: '#fff' }}>
              <div className="card-header bg-info text-white">
                <h5 className="mb-0">
                  <i className="fas fa-chart-bar me-2"></i>System Overview
                </h5>
              </div>
              <div className="card-body" style={{ color: '#212529' }}>
                <div className="row text-center">
                  <div className="col-4 border-end">
                    <h4 className="text-success">{verifiedHrs}</h4>
                    <small style={{ color: '#6c757d' }}>Verified HRs</small>
                  </div>
                  <div className="col-4 border-end">
                    <h4 className="text-warning">{unverifiedHrs}</h4>
                    <small style={{ color: '#6c757d' }}>Pending HRs</small>
                  </div>
                  <div className="col-4">
                    <h4 className="text-danger">{pendingCandidates}</h4>
                    <small style={{ color: '#6c757d' }}>Pending Candidates</small>
                  </div>
                </div>
                <hr />
                <div className="row text-center">
                  <div className="col-4 border-end">
                    <h4 className="text-primary">{candidatesWithTest}</h4>
                    <small style={{ color: '#6c757d' }}>Tests Taken</small>
                  </div>
                  <div className="col-4 border-end">
                    <h4 className="text-success">{paymentStats?.successfulPayments || 0}</h4>
                    <small style={{ color: '#6c757d' }}>Successful Payments</small>
                  </div>
                  <div className="col-4">
                    <h4 className="text-info">{totalCandidates}</h4>
                    <small style={{ color: '#6c757d' }}>Total Candidates</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Candidates Table */}
        <div className="row mt-4">
          <div className="col-12">
            <div className="card" style={{ backgroundColor: '#fff' }}>
              <div className="card-header bg-dark text-white">
                <h5 className="mb-0">
                  <i className="fas fa-user-graduate me-2"></i>Recent Candidates
                </h5>
              </div>
              <div className="card-body table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr style={{ color: '#212529' }}>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Skills</th>
                      <th>Experience</th>
                      <th>Score</th>
                      <th>Badge</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {candidates?.length === 0 ? (
                      <tr>
                        <td colSpan="8" className="text-center text-muted py-4">
                          <i className="fas fa-inbox fa-2x mb-2"></i>
                          <p>No candidates found</p>
                        </td>
                      </tr>
                    ) : (
                      candidates.map((candidate) => (
                        <tr key={candidate.id} style={{ color: '#212529' }}>
                          <td>{candidate.fullName}</td>
                          <td>{candidate.email}</td>
                          <td>
                            <small>{candidate.skills}</small>
                          </td>
                          <td>{candidate.experience} years</td>
                          <td>
                            {candidate.score != null ? (
                              <span className="badge bg-info">{candidate.score}%</span>
                            ) : (
                              <span className="text-muted">N/A</span>
                            )}
                          </td>
                          <td>
                            {candidate.badge && (
                              <span className="badge bg-success">{candidate.badge}</span>
                            )}
                          </td>
                          <td>
                            {candidate.approved ? (
                              <span className="badge bg-success">Approved</span>
                            ) : (
                              <span className="badge bg-warning text-dark">Pending</span>
                            )}
                          </td>
                          <td>
                            <Link
                              to={`/admin/candidates/${candidate.id}`}
                              className="btn btn-sm btn-outline-primary"
                            >
                              View Details
                            </Link>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;