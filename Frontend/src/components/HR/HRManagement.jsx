// // AdminHRManagement.jsx
// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const AdminHRManagement = () => {
//   const [hrs, setHrs] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [rejectId, setRejectId] = useState(null);
//   const [rejectReason, setRejectReason] = useState("");

//   useEffect(() => {
//     fetchHRs();
//   }, []);

//   const fetchHRs = async () => {
//     try {
//       const res = await axios.get("http://localhost:8080/admin/hrs");
//       setHrs(res.data);
//       setLoading(false);
//     } catch (err) {
//       console.error(err);
//       setError("Failed to load HR accounts.");
//       setLoading(false);
//     }
//   };

//   const handleVerify = async (id) => {
//     try {
//       await axios.post(`http://localhost:8080/admin/verify/${id}`);
//       fetchHRs();
//     } catch (err) {
//       console.error(err);
//       setError("Failed to verify HR.");
//     }
//   };

//   const handleUnverify = async (id) => {
//     if (!rejectReason) return;
//     try {
//       await axios.post(`http://localhost:8080/admin/unverify/${id}`, { reason: rejectReason });
//       setRejectId(null);
//       setRejectReason("");
//       fetchHRs();
//     } catch (err) {
//       console.error(err);
//       setError("Failed to unverify HR.");
//     }
//   };

//   if (loading) return <div className="p-4">Loading HR accounts...</div>;
//   if (error) return <div className="p-4 text-danger">{error}</div>;

//   return (
//     <div className="container mt-4">
//       <h2>HR Management</h2>

//       {/* Filter Buttons */}
//       <div className="card mb-4">
//         <div className="card-body">
//           <div className="btn-group" role="group">
//             <button className="btn btn-outline-primary">All HRs</button>
//             <button className="btn btn-outline-success">Verified</button>
//             <button className="btn btn-outline-warning">Unverified</button>
//           </div>
//         </div>
//       </div>

//       {/* HR Table */}
//       <div className="card">
//         <div className="card-header bg-primary text-white">
//           <h5 className="mb-0">HR Accounts</h5>
//         </div>
//         <div className="card-body table-responsive">
//           {hrs.length === 0 ? (
//             <div className="text-center text-muted py-4">
//               <i className="fas fa-user-tie fa-2x mb-2"></i>
//               <p>No HR accounts found</p>
//             </div>
//           ) : (
//             <table className="table table-striped">
//               <thead>
//                 <tr>
//                   <th>ID</th>
//                   <th>Full Name</th>
//                   <th>Email</th>
//                   <th>Company</th>
//                   <th>Verification Status</th>
//                   <th>ID Proof</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {hrs.map((hr) => (
//                   <tr key={hr.id}>
//                     <td>{hr.id}</td>
//                     <td>{hr.fullName}</td>
//                     <td>{hr.email}</td>
//                     <td>{hr.companyName}</td>
//                     <td>
//                       {hr.verified ? (
//                         <span className="badge bg-success">Verified</span>
//                       ) : (
//                         <span className="badge bg-warning text-dark">Pending</span>
//                       )}
//                     </td>
//                     <td>
//                       {hr.idProofPath ? (
//                         <a
//                           href={`http://localhost:8080/hrs/file/${hr.idProofPath}`}
//                           target="_blank"
//                           rel="noopener noreferrer"
//                           className="btn btn-sm btn-outline-info"
//                         >
//                           View ID Proof
//                         </a>
//                       ) : (
//                         <span className="text-muted">Not Uploaded</span>
//                       )}
//                     </td>
//                     <td>
//                       {!hr.verified ? (
//                         <>
//                           <button
//                             className="btn btn-sm btn-success me-1"
//                             onClick={() => handleVerify(hr.id)}
//                           >
//                             Verify
//                           </button>
//                           <button
//                             className="btn btn-sm btn-danger"
//                             onClick={() => setRejectId(hr.id)}
//                           >
//                             Reject
//                           </button>
//                         </>
//                       ) : (
//                         <button
//                           className="btn btn-sm btn-warning"
//                           onClick={() => handleUnverify(hr.id)}
//                         >
//                           Unverify
//                         </button>
//                       )}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           )}
//         </div>
//       </div>

//       <div className="mt-3">
//         <a href="/admin/dashboard" className="btn btn-secondary">Back to Dashboard</a>
//       </div>

//       {/* Reject Modal */}
//       {rejectId && (
//         <div className="modal show d-block" tabIndex="-1" role="dialog">
//           <div className="modal-dialog">
//             <div className="modal-content">
//               <div className="modal-header">
//                 <h5 className="modal-title">Reject HR Verification</h5>
//                 <button
//                   type="button"
//                   className="btn-close"
//                   onClick={() => setRejectId(null)}
//                 ></button>
//               </div>
//               <div className="modal-body">
//                 <p>Please provide a reason for rejecting this HR's verification:</p>
//                 <textarea
//                   className="form-control"
//                   rows="3"
//                   value={rejectReason}
//                   onChange={(e) => setRejectReason(e.target.value)}
//                   placeholder="e.g., Invalid ID proof"
//                   required
//                 />
//               </div>
//               <div className="modal-footer">
//                 <button
//                   type="button"
//                   className="btn btn-secondary"
//                   onClick={() => setRejectId(null)}
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="button"
//                   className="btn btn-danger"
//                   onClick={() => handleUnverify(rejectId)}
//                 >
//                   Reject Verification
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default AdminHRManagement;


//mainnnnnnnnnnnnnnnnnnnnn
// import React, { useState, useEffect } from 'react';
// import { ChevronDown, User, Eye, EyeOff, Check, X } from 'lucide-react';

// export default function HRManagement() {
//   const [hrs, setHrs] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const [filter, setFilter] = useState('all');
//   const [rejectModal, setRejectModal] = useState({ open: false, hrId: null });
//   const [rejectReason, setRejectReason] = useState('');
//   const [message, setMessage] = useState('');
//   const [error, setError] = useState('');

//   // Fetch HRs from database on component mount
//   useEffect(() => {
//     const fetchHrs = async () => {
//       try {
//         const response = await fetch('/admin/hrs/api');
//         if (!response.ok) throw new Error('Failed to fetch HRs');
//         const data = await response.json();
//         setHrs(data);
//       } catch (err) {
//         setError('Failed to load HR data');
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchHrs();
//   }, []);

//   const filteredHrs = hrs.filter((hr) => {
//     if (filter === 'verified') return hr.verified;
//     if (filter === 'unverified') return !hr.verified;
//     return true;
//   });

//   const handleVerify = (id) => {
//     setHrs(hrs.map((hr) => (hr.id === id ? { ...hr, verified: true } : hr)));
//     setMessage('HR verification successful!');
//     setTimeout(() => setMessage(''), 3000);
//   };

//   const handleUnverify = (id, reason) => {
//     setHrs(hrs.map((hr) => (hr.id === id ? { ...hr, verified: false } : hr)));
//     setError(`Verification rejected. Reason: ${reason}`);
//     setRejectModal({ open: false, hrId: null });
//     setRejectReason('');
//     setTimeout(() => setError(''), 3000);
//   };

//   const openRejectModal = (id) => {
//     setRejectModal({ open: true, hrId: id });
//   };

//   const closeRejectModal = () => {
//     setRejectModal({ open: false, hrId: null });
//     setRejectReason('');
//   };

//   const submitReject = () => {
//     if (rejectReason.trim()) {
//       handleUnverify(rejectModal.hrId, rejectReason);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Navbar */}
//       <nav className="bg-gray-900 text-white">
//         <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
//           <div className="flex items-center gap-2 text-lg font-bold">
//             <span>👑</span>
//             <a href="/admin/dashboard" className="hover:text-gray-300">
//               Admin Dashboard
//             </a>
//           </div>
//           <div className="flex gap-6">
//             <a href="/admin/dashboard" className="hover:text-gray-300">
//               Dashboard
//             </a>
//             <a href="/admin/hrs" className="text-blue-400 font-semibold">
//               HR Management
//             </a>
//             <a href="/admin/questions" className="hover:text-gray-300">
//               Question Bank
//             </a>
//             <a href="/admin/candidates" className="hover:text-gray-300">
//               Candidates
//             </a>
//           </div>
//         </div>
//       </nav>

//       <div className="max-w-7xl mx-auto px-4 py-8">
//         <h2 className="text-3xl font-bold mb-6">HR Management</h2>

//         {/* Filter Options */}
//         <div className="bg-white rounded-lg shadow p-4 mb-6">
//           <div className="flex gap-3">
//             <button
//               onClick={() => setFilter('all')}
//               className={`px-4 py-2 rounded-lg font-medium transition ${
//                 filter === 'all'
//                   ? 'bg-blue-500 text-white'
//                   : 'bg-white text-blue-500 border-2 border-blue-500 hover:bg-blue-50'
//               }`}
//             >
//               All HRs
//             </button>
//             <button
//               onClick={() => setFilter('verified')}
//               className={`px-4 py-2 rounded-lg font-medium transition ${
//                 filter === 'verified'
//                   ? 'bg-green-500 text-white'
//                   : 'bg-white text-green-500 border-2 border-green-500 hover:bg-green-50'
//               }`}
//             >
//               Verified
//             </button>
//             <button
//               onClick={() => setFilter('unverified')}
//               className={`px-4 py-2 rounded-lg font-medium transition ${
//                 filter === 'unverified'
//                   ? 'bg-yellow-500 text-white'
//                   : 'bg-white text-yellow-500 border-2 border-yellow-500 hover:bg-yellow-50'
//               }`}
//             >
//               Unverified
//             </button>
//           </div>
//         </div>

//         {/* Messages */}
//         {message && (
//           <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg mb-6">
//             {message}
//           </div>
//         )}
//         {error && (
//           <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg mb-6">
//             {error}
//           </div>
//         )}

//         {/* HRs Table */}
//         <div className="bg-white rounded-lg shadow overflow-hidden">
//           <div className="bg-blue-600 text-white px-6 py-4">
//             <h5 className="text-lg font-semibold">HR Accounts</h5>
//           </div>
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead className="bg-gray-100 border-b">
//                 <tr>
//                   <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
//                     ID
//                   </th>
//                   <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
//                     Full Name
//                   </th>
//                   <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
//                     Email
//                   </th>
//                   <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
//                     Company
//                   </th>
//                   <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
//                     Verification Status
//                   </th>
//                   <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
//                     ID Proof
//                   </th>
//                   <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
//                     Actions
//                   </th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {loading ? (
//                   <tr>
//                     <td colSpan="7" className="px-6 py-12 text-center text-gray-500">
//                       <p>Loading HR data...</p>
//                     </td>
//                   </tr>
//                 ) : filteredHrs.length > 0 ? (
//                   filteredHrs.map((hr, idx) => (
//                     <tr
//                       key={hr.id}
//                       className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
//                     >
//                       <td className="px-6 py-4 text-sm text-gray-900">{hr.id}</td>
//                       <td className="px-6 py-4 text-sm text-gray-900">
//                         {hr.fullName}
//                       </td>
//                       <td className="px-6 py-4 text-sm text-gray-900">
//                         {hr.email}
//                       </td>
//                       <td className="px-6 py-4 text-sm text-gray-900">
//                         {hr.companyName}
//                       </td>
//                       <td className="px-6 py-4 text-sm">
//                         {hr.verified ? (
//                           <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">
//                             Verified
//                           </span>
//                         ) : (
//                           <span className="inline-block bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-medium">
//                             Pending
//                           </span>
//                         )}
//                       </td>
//                       <td className="px-6 py-4 text-sm">
//                         {hr.idProofPath ? (
//                           <a
//                             href={`/hrs/file/${hr.idProofPath}`}
//                             target="_blank"
//                             rel="noopener noreferrer"
//                             className="inline-flex items-center gap-1 px-3 py-1 text-blue-600 border border-blue-300 rounded hover:bg-blue-50"
//                           >
//                             <Eye size={16} />
//                             View ID Proof
//                           </a>
//                         ) : (
//                           <span className="text-gray-500 text-sm">Not Uploaded</span>
//                         )}
//                       </td>
//                       <td className="px-6 py-4 text-sm">
//                         {!hr.verified ? (
//                           <div className="flex gap-2">
//                             <button
//                               onClick={() => handleVerify(hr.id)}
//                               className="inline-flex items-center gap-1 px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
//                             >
//                               <Check size={16} />
//                               Verify
//                             </button>
//                             <button
//                               onClick={() => openRejectModal(hr.id)}
//                               className="inline-flex items-center gap-1 px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
//                             >
//                               <X size={16} />
//                               Reject
//                             </button>
//                           </div>
//                         ) : (
//                           <button
//                             onClick={() =>
//                               handleUnverify(hr.id, 'Admin decision')
//                             }
//                             className="inline-flex items-center gap-1 px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
//                           >
//                             <EyeOff size={16} />
//                             Unverify
//                           </button>
//                         )}
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td colSpan="7" className="px-6 py-12 text-center text-gray-500">
//                       <div className="flex flex-col items-center gap-3">
//                         <User size={32} />
//                         <p>No HR accounts found</p>
//                       </div>
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>

//         <div className="mt-6">
//           <a
//             href="/admin/dashboard"
//             className="inline-block px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600"
//           >
//             Back to Dashboard
//           </a>
//         </div>
//       </div>

//       {/* Reject Modal */}
//       {rejectModal.open && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white rounded-lg shadow-lg max-w-md w-full mx-4">
//             <div className="px-6 py-4 border-b border-gray-200">
//               <h5 className="text-lg font-semibold text-gray-900">
//                 Reject HR Verification
//               </h5>
//             </div>
//             <div className="px-6 py-4">
//               <p className="text-gray-700 mb-4">
//                 Please provide a reason for rejecting this HR's verification:
//               </p>
//               <textarea
//                 value={rejectReason}
//                 onChange={(e) => setRejectReason(e.target.value)}
//                 placeholder="e.g., Invalid ID proof, insufficient details..."
//                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
//                 rows="3"
//               />
//             </div>
//             <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-3">
//               <button
//                 onClick={closeRejectModal}
//                 className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={submitReject}
//                 disabled={!rejectReason.trim()}
//                 className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed"
//               >
//                 Reject Verification
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }



import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import axios from 'axios';
import { Eye, EyeOff, Check, X, User } from 'lucide-react';

export default function HRManagement() {
  const location = useLocation();
  const [filter, setFilter] = useState('all');
  const [hrs, setHrs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rejectModal, setRejectModal] = useState({ open: false, hrId: null });
  const [rejectReason, setRejectReason] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // Read filter from URL query params
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const filterFromUrl = params.get('filter') || 'all';
    setFilter(filterFromUrl);
  }, [location.search]);

  // Fetch HRs from backend
  useEffect(() => {
    const fetchHrs = async () => {
      try {
        const response = await axios.get('http://localhost:8080/admin/hrs/api');
        setHrs(response.data);
      } catch (err) {
        setError('Failed to load HR data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchHrs();
  }, []);

  // Filter HRs
  const filteredHrs = hrs.filter(hr => {
    if (filter === 'verified') return hr.verified;
    if (filter === 'unverified') return !hr.verified;
    return true;
  });

  // Verify HR
  const handleVerify = async (id) => {
    try {
      await axios.put(`http://localhost:8080/admin/hrs/verify/${id}`);
      setHrs(hrs.map(hr => (hr.id === id ? { ...hr, verified: true } : hr)));
      setMessage('HR verification successful!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setError('Failed to verify HR');
      setTimeout(() => setError(''), 3000);
      console.error(err);
    }
  };

  // Unverify / Reject HR
  const handleUnverify = async (id, reason) => {
    try {
      await axios.put(`http://localhost:8080/admin/hrs/reject/${id}`, { reason });
      setHrs(hrs.map(hr => (hr.id === id ? { ...hr, verified: false } : hr)));
      setError(`Verification rejected. Reason: ${reason}`);
      setRejectModal({ open: false, hrId: null });
      setRejectReason('');
      setTimeout(() => setError(''), 3000);
    } catch (err) {
      setError('Failed to reject HR verification');
      setTimeout(() => setError(''), 3000);
      console.error(err);
    }
  };

  const openRejectModal = (id) => {
    setRejectModal({ open: true, hrId: id });
  };

  const closeRejectModal = () => {
    setRejectModal({ open: false, hrId: null });
    setRejectReason('');
  };

  const submitReject = () => {
    if (rejectReason.trim()) {
      handleUnverify(rejectModal.hrId, rejectReason);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 text-lg font-bold">
            <span>👑</span>
            <Link to="/admin/dashboard" className="hover:text-gray-300">
              Admin Dashboard
            </Link>
          </div>
          <div className="flex gap-6">
            <Link to="/admin/dashboard" className="hover:text-gray-300">
              Dashboard
            </Link>
            <Link to="/admin/hrs" className="text-blue-400 font-semibold">
              HR Management
            </Link>
            <Link to="/admin/questions" className="hover:text-gray-300">
              Question Bank
            </Link>
            <Link to="/admin/candidates" className="hover:text-gray-300">
              Candidates
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold mb-6">HR Management</h2>

        {/* Filter Buttons */}
        <div className="bg-white rounded-lg shadow p-4 mb-6">
          <div className="flex gap-3">
            {['all', 'verified', 'unverified'].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  filter === f
                    ? 'bg-blue-500 text-white'
                    : 'bg-white text-blue-500 border-2 border-blue-500 hover:bg-blue-50'
                }`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)} HRs
              </button>
            ))}
          </div>
        </div>

        {/* Messages */}
        {message && <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg mb-6">{message}</div>}
        {error && <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg mb-6">{error}</div>}

        {/* HR Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="bg-blue-600 text-white px-6 py-4">
            <h5 className="text-lg font-semibold">HR Accounts</h5>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">ID</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Full Name</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Email</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Company</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Verification Status</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">ID Proof</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="7" className="px-6 py-12 text-center text-gray-500">Loading HR data...</td>
                  </tr>
                ) : filteredHrs.length > 0 ? (
                  filteredHrs.map((hr, idx) => (
                    <tr key={hr.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-6 py-4 text-sm text-gray-900">{hr.id}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">{hr.fullName}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">{hr.email}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">{hr.companyName}</td>
                      <td className="px-6 py-4 text-sm">
                        {hr.verified ? (
                          <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">Verified</span>
                        ) : (
                          <span className="inline-block bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-medium">Pending</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        {hr.idProofPath ? (
                          <a href={`/hrs/file/${hr.idProofPath}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-3 py-1 text-blue-600 border border-blue-300 rounded hover:bg-blue-50">
                            <Eye size={16} /> View ID Proof
                          </a>
                        ) : <span className="text-gray-500 text-sm">Not Uploaded</span>}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        {!hr.verified ? (
                          <div className="flex gap-2">
                            <button onClick={() => handleVerify(hr.id)} className="inline-flex items-center gap-1 px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"><Check size={16}/> Verify</button>
                            <button onClick={() => openRejectModal(hr.id)} className="inline-flex items-center gap-1 px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"><X size={16}/> Reject</button>
                          </div>
                        ) : (
                          <button onClick={() => handleUnverify(hr.id, 'Admin decision')} className="inline-flex items-center gap-1 px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"><EyeOff size={16}/> Unverify</button>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="px-6 py-12 text-center text-gray-500">
                      <div className="flex flex-col items-center gap-3">
                        <User size={32} />
                        <p>No HR accounts found</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Back to Dashboard */}
        <div className="mt-6">
          <Link to="/admin/dashboard" className="inline-block px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600">
            Back to Dashboard
          </Link>
        </div>
      </div>

      {/* Reject Modal */}
      {rejectModal.open && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg max-w-md w-full mx-4">
            <div className="px-6 py-4 border-b border-gray-200">
              <h5 className="text-lg font-semibold text-gray-900">Reject HR Verification</h5>
            </div>
            <div className="px-6 py-4">
              <p className="text-gray-700 mb-4">Please provide a reason for rejecting this HR's verification:</p>
              <textarea
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder="e.g., Invalid ID proof, insufficient details..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                rows="3"
              />
            </div>
            <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-3">
              <button onClick={closeRejectModal} className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600">Cancel</button>
              <button onClick={submitReject} disabled={!rejectReason.trim()} className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed">Reject Verification</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
