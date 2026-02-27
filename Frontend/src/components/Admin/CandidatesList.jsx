// // AdminCandidatesList.jsx
// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const AdminCandidatesList = () => {
//   const [candidates, setCandidates] = useState([]);
//   const [stats, setStats] = useState({
//     total: 0,
//     takenAssessment: 0,
//     withBadges: 0,
//     experienced: 0,
//   });
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     fetchCandidates();
//   }, []);

//   const fetchCandidates = async () => {
//     try {
//       const res = await axios.get("http://localhost:8080/admin/candidates");
//       const data = res.data;

//       setCandidates(data);

//       // Calculate stats
//       setStats({
//         total: data.length,
//         takenAssessment: data.filter(c => c.assessmentTaken).length,
//         withBadges: data.filter(c => c.badge).length,
//         experienced: data.filter(c => c.experience > 0).length,
//       });

//       setLoading(false);
//     } catch (err) {
//       console.error(err);
//       setError("Failed to load candidates.");
//       setLoading(false);
//     }
//   };

//   if (loading) return <div className="p-4">Loading candidates...</div>;
//   if (error) return <div className="p-4 text-red-600">{error}</div>;

//   return (
//     <div className="p-4">
//       {/* Navbar */}
//       <nav className="flex justify-between items-center bg-gray-800 text-white p-4 rounded">
//         <a href="/admin/dashboard" className="flex items-center gap-2 font-bold text-lg">
//           <i className="fas fa-crown"></i> Admin Panel
//         </a>
//         <div className="flex gap-4">
//           <a href="/admin/dashboard" className="hover:underline">Dashboard</a>
//           <a href="/admin/hrs" className="hover:underline">HR Management</a>
//           <a href="/admin/questions" className="hover:underline">Question Bank</a>
//           <a href="/admin/candidates" className="hover:underline font-bold">Candidates</a>
//         </div>
//       </nav>

//       <div className="mt-6">
//         <h1 className="text-2xl font-bold flex items-center gap-2 mb-4">
//           <i className="fas fa-users"></i> All Candidates
//         </h1>

//         {/* Statistics */}
//         <div className="grid md:grid-cols-4 gap-4 mb-4">
//           <div className="bg-blue-600 text-white p-4 rounded text-center">
//             <h5 className="text-xl font-bold">{stats.total}</h5>
//             <p>Total Candidates</p>
//           </div>
//           <div className="bg-green-600 text-white p-4 rounded text-center">
//             <h5 className="text-xl font-bold">{stats.takenAssessment}</h5>
//             <p>Taken Assessment</p>
//           </div>
//           <div className="bg-teal-600 text-white p-4 rounded text-center">
//             <h5 className="text-xl font-bold">{stats.withBadges}</h5>
//             <p>With Badges</p>
//           </div>
//           <div className="bg-yellow-600 text-white p-4 rounded text-center">
//             <h5 className="text-xl font-bold">{stats.experienced}</h5>
//             <p>Experienced</p>
//           </div>
//         </div>

//         {/* Candidates Table */}
//         <div className="bg-gray-100 p-4 rounded shadow">
//           <div className="overflow-x-auto">
//             <table className="min-w-full border-collapse">
//               <thead className="bg-gray-200">
//                 <tr>
//                   <th className="border p-2">ID</th>
//                   <th className="border p-2">Name</th>
//                   <th className="border p-2">Email</th>
//                   <th className="border p-2">Phone</th>
//                   <th className="border p-2">Skills</th>
//                   <th className="border p-2">Experience</th>
//                   <th className="border p-2">Score</th>
//                   <th className="border p-2">Badge</th>
//                   <th className="border p-2">Assessment</th>
//                   <th className="border p-2">Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {candidates.length > 0 ? (
//                   candidates.map(c => (
//                     <tr key={c.id} className="hover:bg-gray-50">
//                       <td className="border p-2">{c.id}</td>
//                       <td className="border p-2">{c.fullName}</td>
//                       <td className="border p-2">{c.email}</td>
//                       <td className="border p-2">{c.phoneNumber}</td>
//                       <td className="border p-2"><small>{c.skills}</small></td>
//                       <td className="border p-2">{c.experience} years</td>
//                       <td className="border p-2">
//                         {c.score != null ? (
//                           <span className="bg-blue-400 text-white px-2 py-1 rounded">{c.score}%</span>
//                         ) : (
//                           <span className="text-gray-500">N/A</span>
//                         )}
//                       </td>
//                       <td className="border p-2">
//                         {c.badge ? (
//                           <span className="bg-green-500 text-white px-2 py-1 rounded">{c.badge}</span>
//                         ) : (
//                           <span className="text-gray-500">-</span>
//                         )}
//                       </td>
//                       <td className="border p-2">
//                         {c.assessmentTaken ? (
//                           <span className="bg-green-500 text-white px-2 py-1 rounded">Taken</span>
//                         ) : (
//                           <span className="bg-gray-400 text-white px-2 py-1 rounded">Not Taken</span>
//                         )}
//                       </td>
//                       <td className="border p-2 flex gap-2">
//                         <a href={`/admin/candidates/${c.id}`} className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600 flex items-center gap-1">
//                           <i className="fas fa-eye"></i> View
//                         </a>
//                         {c.resumePath && (
//                           <a
//                             href={`http://localhost:8080/admin/download/resume/${c.id}`}
//                             className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600 flex items-center gap-1"
//                           >
//                             <i className="fas fa-download"></i> Resume
//                           </a>
//                         )}
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td colSpan="10" className="text-center p-4 text-gray-500">
//                       <i className="fas fa-inbox fa-2x mb-2"></i>
//                       <p>No candidates found.</p>
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>

//         {/* Back Button */}
//         <div className="mt-3">
//           <a href="/admin/dashboard" className="bg-gray-500 text-white px-3 py-1 rounded hover:bg-gray-600 inline-flex items-center gap-2">
//             <i className="fas fa-arrow-left"></i> Back to Dashboard
//           </a>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminCandidatesList;




// import React, { useState, useEffect } from 'react';
// import {
//     Users,
//     Building,
//     BookOpen,
//     BarChart3,
//     LogOut,
//     Shield,
//     CheckCircle,
//     Clock,
//     XCircle,
//     TrendingUp,
//     Download,
//     Filter,
//     Eye,
//     ArrowLeft,
//     Search,
//     FileText,
//     DollarSign,
//     Mail,
//     Phone,
//     MapPin,
//     Award
// } from 'lucide-react';

// const API_URL = 'http://localhost:8080/api/admin';

// export default function AdminCandidateManagement() {
//     const [activeTab, setActiveTab] = useState('list');
//     const [candidates, setCandidates] = useState([]);
//     const [selectedCandidate, setSelectedCandidate] = useState(null);
//     const [results, setResults] = useState([]);
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState('');
//     const [searchTerm, setSearchTerm] = useState('');
//     const [stats, setStats] = useState({
//         total: 0,
//         takenAssessment: 0,
//         withBadges: 0,
//         experienced: 0
//     });

//     useEffect(() => {
//         loadCandidates();
//     }, []);

//     const loadCandidates = async () => {
//         try {
//             setLoading(true);
//             const res = await fetch(`${API_URL}/candidates`);
//             if (!res.ok) throw new Error('Failed to load candidates');
//             const data = await res.json();
//             const candidateList = data.candidates || [];
//             setCandidates(candidateList);

//             // Calculate stats
//             setStats({
//                 total: candidateList.length,
//                 takenAssessment: candidateList.filter(c => c.assessmentTaken).length,
//                 withBadges: candidateList.filter(c => c.badge).length,
//                 experienced: candidateList.filter(c => c.experience > 0).length
//             });
//             setLoading(false);
//         } catch (err) {
//             console.error('Error loading candidates:', err);
//             setError('Failed to load candidates');
//             setLoading(false);
//         }
//     };

//     const loadCandidateDetails = async (id) => {
//         try {
//             setLoading(true);
//             const res = await fetch(`${API_URL}/candidates/${id}`);
//             if (!res.ok) throw new Error('Failed to load candidate details');
//             const data = await res.json();
//             setSelectedCandidate(data.candidate);
//             setResults(data.results || []);
//             setActiveTab('details');
//             setLoading(false);
//         } catch (err) {
//             console.error('Error loading candidate details:', err);
//             setError('Failed to load candidate details');
//             setLoading(false);
//         }
//     };

//     const downloadResume = async (candidateId) => {
//         try {
//             window.location.href = `${API_URL}/download/resume/${candidateId}`;
//         } catch (err) {
//             console.error('Error downloading resume:', err);
//         }
//     };

//     const approveCandidate = async (id) => {
//         try {
//             const res = await fetch(`${API_URL}/candidates/approve/${id}`, { method: 'POST' });
//             if (!res.ok) throw new Error('Failed to approve candidate');
//             alert('Candidate approved successfully');
//             loadCandidates();
//         } catch (err) {
//             console.error('Error:', err);
//             alert('Error approving candidate');
//         }
//     };

//     const filteredCandidates = candidates.filter(c =>
//         c.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         c.email?.toLowerCase().includes(searchTerm.toLowerCase())
//     );

//     return (
//         <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8f9fa', fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif" }}>
//             {/* Sidebar */}
//             <div style={{
//                 width: '280px',
//                 background: 'linear-gradient(135deg, #3d50b5 0%, #4A5FC8 100%)',
//                 color: '#fff',
//                 display: 'flex',
//                 flexDirection: 'column',
//                 position: 'fixed',
//                 height: '100vh',
//                 left: 0,
//                 top: 0,
//                 zIndex: 1000
//             }}>
//                 <div style={{
//                     padding: '32px 24px',
//                     borderBottom: '1px solid rgba(255,255,255,0.1)'
//                 }}>
//                     <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
//                         <Shield size={32} style={{ color: '#fff' }} />
//                         <div>
//                             <h2 style={{ fontSize: '20px', fontWeight: '700', margin: 0, color: '#fff' }}>
//                                 VirtueHire
//                             </h2>
//                             <p style={{ fontSize: '12px', opacity: 0.9, margin: 0, color: 'rgba(255,255,255,0.8)' }}>
//                                 Admin Panel
//                             </p>
//                         </div>
//                     </div>
//                 </div>

//                 <nav style={{ flex: 1, padding: '24px 0', display: 'flex', flexDirection: 'column', gap: '4px' }}>
//                     {[
//                         { label: 'Dashboard', icon: BarChart3 },
//                         { label: 'Question Management', icon: BookOpen },
//                         { label: 'Candidate Management', icon: Users, active: true },
//                         { label: 'HR Management', icon: Building }
//                     ].map((item, idx) => {
//                         const Icon = item.icon;
//                         return (
//                             <button
//                                 key={idx}
//                                 style={{
//                                     display: 'flex',
//                                     alignItems: 'center',
//                                     gap: '12px',
//                                     padding: '16px 24px',
//                                     background: item.active ? 'rgba(255,255,255,0.15)' : 'transparent',
//                                     border: 'none',
//                                     color: item.active ? '#fff' : 'rgba(255,255,255,0.8)',
//                                     fontSize: '14px',
//                                     fontWeight: '500',
//                                     cursor: 'pointer',
//                                     transition: 'all 0.3s ease',
//                                     borderRight: item.active ? '3px solid #FF7043' : 'none'
//                                 }}
//                                 onMouseEnter={(e) => {
//                                     if (!item.active) {
//                                         e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
//                                         e.currentTarget.style.color = '#fff';
//                                     }
//                                 }}
//                                 onMouseLeave={(e) => {
//                                     if (!item.active) {
//                                         e.currentTarget.style.background = 'transparent';
//                                         e.currentTarget.style.color = 'rgba(255,255,255,0.8)';
//                                     }
//                                 }}
//                             >
//                                 <Icon size={20} />
//                                 <span>{item.label}</span>
//                             </button>
//                         );
//                     })}
//                 </nav>

//                 <div style={{ padding: '24px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
//                     <button
//                         style={{
//                             display: 'flex',
//                             alignItems: 'center',
//                             gap: '12px',
//                             width: '100%',
//                             padding: '12px 16px',
//                             background: 'rgba(255,255,255,0.1)',
//                             border: '1px solid rgba(255,255,255,0.2)',
//                             borderRadius: '8px',
//                             color: '#fff',
//                             fontSize: '14px',
//                             fontWeight: '500',
//                             cursor: 'pointer',
//                             transition: 'all 0.3s ease'
//                         }}
//                         onMouseEnter={(e) => {
//                             e.currentTarget.style.background = 'rgba(255,255,255,0.2)';
//                             e.currentTarget.style.transform = 'translateY(-1px)';
//                         }}
//                         onMouseLeave={(e) => {
//                             e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
//                             e.currentTarget.style.transform = 'translateY(0)';
//                         }}
//                     >
//                         <LogOut size={20} />
//                         <span>Logout</span>
//                     </button>
//                 </div>
//             </div>

//             {/* Main Content */}
//             <div style={{ flex: 1, marginLeft: '280px', minHeight: '100vh' }}>
//                 <div style={{ padding: '32px' }}>
//                     {/* Candidates List View */}
//                     {activeTab === 'list' && (
//                         <>
//                             <div style={{ marginBottom: '32px' }}>
//                                 <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#2c3e50', margin: '0 0 8px 0' }}>
//                                     All Candidates
//                                 </h1>
//                                 <p style={{ color: '#6c757d', margin: 0 }}>Manage and view all registered candidates</p>
//                             </div>

//                             {/* Statistics */}
//                             <div style={{
//                                 display: 'grid',
//                                 gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
//                                 gap: '20px',
//                                 marginBottom: '32px'
//                             }}>
//                                 <div style={{
//                                     background: '#fff',
//                                     padding: '24px',
//                                     borderRadius: '16px',
//                                     boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
//                                     border: '1px solid #e9ecef'
//                                 }}>
//                                     <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
//                                         <div style={{
//                                             width: '40px',
//                                             height: '40px',
//                                             borderRadius: '8px',
//                                             backgroundColor: '#4A5FC815',
//                                             color: '#4A5FC8',
//                                             display: 'flex',
//                                             alignItems: 'center',
//                                             justifyContent: 'center'
//                                         }}>
//                                             <Users size={20} />
//                                         </div>
//                                         <div>
//                                             <p style={{ margin: 0, fontSize: '12px', color: '#6c757d', fontWeight: '500' }}>Total Candidates</p>
//                                             <h3 style={{ margin: 0, fontSize: '24px', fontWeight: '700', color: '#2c3e50' }}>
//                                                 {stats.total}
//                                             </h3>
//                                         </div>
//                                     </div>
//                                 </div>

//                                 <div style={{
//                                     background: '#fff',
//                                     padding: '24px',
//                                     borderRadius: '16px',
//                                     boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
//                                     border: '1px solid #e9ecef'
//                                 }}>
//                                     <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
//                                         <div style={{
//                                             width: '40px',
//                                             height: '40px',
//                                             borderRadius: '8px',
//                                             backgroundColor: '#10B98115',
//                                             color: '#10B981',
//                                             display: 'flex',
//                                             alignItems: 'center',
//                                             justifyContent: 'center'
//                                         }}>
//                                             <CheckCircle size={20} />
//                                         </div>
//                                         <div>
//                                             <p style={{ margin: 0, fontSize: '12px', color: '#6c757d', fontWeight: '500' }}>Assessment Taken</p>
//                                             <h3 style={{ margin: 0, fontSize: '24px', fontWeight: '700', color: '#2c3e50' }}>
//                                                 {stats.takenAssessment}
//                                             </h3>
//                                         </div>
//                                     </div>
//                                 </div>

//                                 <div style={{
//                                     background: '#fff',
//                                     padding: '24px',
//                                     borderRadius: '16px',
//                                     boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
//                                     border: '1px solid #e9ecef'
//                                 }}>
//                                     <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
//                                         <div style={{
//                                             width: '40px',
//                                             height: '40px',
//                                             borderRadius: '8px',
//                                             backgroundColor: '#FF704315',
//                                             color: '#FF7043',
//                                             display: 'flex',
//                                             alignItems: 'center',
//                                             justifyContent: 'center'
//                                         }}>
//                                             <Award size={20} />
//                                         </div>
//                                         <div>
//                                             <p style={{ margin: 0, fontSize: '12px', color: '#6c757d', fontWeight: '500' }}>With Badges</p>
//                                             <h3 style={{ margin: 0, fontSize: '24px', fontWeight: '700', color: '#2c3e50' }}>
//                                                 {stats.withBadges}
//                                             </h3>
//                                         </div>
//                                     </div>
//                                 </div>

//                                 <div style={{
//                                     background: '#fff',
//                                     padding: '24px',
//                                     borderRadius: '16px',
//                                     boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
//                                     border: '1px solid #e9ecef'
//                                 }}>
//                                     <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
//                                         <div style={{
//                                             width: '40px',
//                                             height: '40px',
//                                             borderRadius: '8px',
//                                             backgroundColor: '#00BCD415',
//                                             color: '#00BCD4',
//                                             display: 'flex',
//                                             alignItems: 'center',
//                                             justifyContent: 'center'
//                                         }}>
//                                             <TrendingUp size={20} />
//                                         </div>
//                                         <div>
//                                             <p style={{ margin: 0, fontSize: '12px', color: '#6c757d', fontWeight: '500' }}>Experienced</p>
//                                             <h3 style={{ margin: 0, fontSize: '24px', fontWeight: '700', color: '#2c3e50' }}>
//                                                 {stats.experienced}
//                                             </h3>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>

//                             {/* Search Bar */}
//                             <div style={{
//                                 background: '#fff',
//                                 padding: '24px',
//                                 borderRadius: '16px',
//                                 boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
//                                 border: '1px solid #e9ecef',
//                                 marginBottom: '24px'
//                             }}>
//                                 <div style={{ display: 'flex', alignItems: 'center', gap: '12px', backgroundColor: '#f8f9fa', padding: '12px 16px', borderRadius: '8px' }}>
//                                     <Search size={20} style={{ color: '#6c757d' }} />
//                                     <input
//                                         type="text"
//                                         placeholder="Search candidates by name or email..."
//                                         value={searchTerm}
//                                         onChange={(e) => setSearchTerm(e.target.value)}
//                                         style={{
//                                             flex: 1,
//                                             border: 'none',
//                                             background: 'transparent',
//                                             fontSize: '14px',
//                                             outline: 'none',
//                                             color: '#2c3e50'
//                                         }}
//                                     />
//                                 </div>
//                             </div>

//                             {/* Candidates Table */}
//                             <div style={{
//                                 background: '#fff',
//                                 borderRadius: '16px',
//                                 boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
//                                 border: '1px solid #e9ecef',
//                                 overflow: 'hidden'
//                             }}>
//                                 {loading ? (
//                                     <div style={{ padding: '40px', textAlign: 'center', color: '#6c757d' }}>
//                                         Loading candidates...
//                                     </div>
//                                 ) : error ? (
//                                     <div style={{ padding: '40px', textAlign: 'center', color: '#EF4444' }}>
//                                         {error}
//                                     </div>
//                                 ) : (
//                                     <div style={{ overflowX: 'auto' }}>
//                                         <table style={{ width: '100%', borderCollapse: 'collapse' }}>
//                                             <thead style={{ backgroundColor: '#f8f9fa', borderBottom: '1px solid #e9ecef' }}>
//                                                 <tr>
//                                                     <th style={{ padding: '16px', textAlign: 'left', fontWeight: '600', color: '#2c3e50', fontSize: '14px' }}>Name</th>
//                                                     <th style={{ padding: '16px', textAlign: 'left', fontWeight: '600', color: '#2c3e50', fontSize: '14px' }}>Email</th>
//                                                     <th style={{ padding: '16px', textAlign: 'left', fontWeight: '600', color: '#2c3e50', fontSize: '14px' }}>Skills</th>
//                                                     <th style={{ padding: '16px', textAlign: 'left', fontWeight: '600', color: '#2c3e50', fontSize: '14px' }}>Experience</th>
//                                                     <th style={{ padding: '16px', textAlign: 'left', fontWeight: '600', color: '#2c3e50', fontSize: '14px' }}>Score</th>
//                                                     <th style={{ padding: '16px', textAlign: 'left', fontWeight: '600', color: '#2c3e50', fontSize: '14px' }}>Badge</th>
//                                                     <th style={{ padding: '16px', textAlign: 'left', fontWeight: '600', color: '#2c3e50', fontSize: '14px' }}>Assessment</th>
//                                                     <th style={{ padding: '16px', textAlign: 'left', fontWeight: '600', color: '#2c3e50', fontSize: '14px' }}>Actions</th>
//                                                 </tr>
//                                             </thead>
//                                             <tbody>
//                                                 {filteredCandidates.length > 0 ? (
//                                                     filteredCandidates.map((c, idx) => (
//                                                         <tr key={idx} style={{
//                                                             borderBottom: '1px solid #e9ecef',
//                                                             transition: 'background-color 0.2s ease'
//                                                         }}
//                                                         onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f8f9fa'}
//                                                         onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
//                                                         >
//                                                             <td style={{ padding: '16px', color: '#2c3e50', fontSize: '14px', fontWeight: '500' }}>{c.fullName}</td>
//                                                             <td style={{ padding: '16px', color: '#6c757d', fontSize: '14px' }}>{c.email}</td>
//                                                             <td style={{ padding: '16px', color: '#6c757d', fontSize: '13px' }}>
//                                                                 {c.skills ? c.skills.substring(0, 30) + '...' : 'N/A'}
//                                                             </td>
//                                                             <td style={{ padding: '16px', color: '#2c3e50', fontSize: '14px' }}>{c.experience} yrs</td>
//                                                             <td style={{ padding: '16px', fontSize: '14px' }}>
//                                                                 {c.score != null ? (
//                                                                     <span style={{
//                                                                         background: '#4A5FC8',
//                                                                         color: '#fff',
//                                                                         padding: '4px 12px',
//                                                                         borderRadius: '20px',
//                                                                         fontSize: '12px',
//                                                                         fontWeight: '600'
//                                                                     }}>
//                                                                         {c.score}%
//                                                                     </span>
//                                                                 ) : (
//                                                                     <span style={{ color: '#6c757d' }}>N/A</span>
//                                                                 )}
//                                                             </td>
//                                                             <td style={{ padding: '16px', fontSize: '14px' }}>
//                                                                 {c.badge ? (
//                                                                     <span style={{
//                                                                         background: '#10B981',
//                                                                         color: '#fff',
//                                                                         padding: '4px 12px',
//                                                                         borderRadius: '20px',
//                                                                         fontSize: '12px',
//                                                                         fontWeight: '600'
//                                                                     }}>
//                                                                         {c.badge}
//                                                                     </span>
//                                                                 ) : (
//                                                                     <span style={{ color: '#6c757d' }}>-</span>
//                                                                 )}
//                                                             </td>
//                                                             <td style={{ padding: '16px', fontSize: '14px' }}>
//                                                                 {c.assessmentTaken ? (
//                                                                     <span style={{
//                                                                         background: '#10B981',
//                                                                         color: '#fff',
//                                                                         padding: '4px 12px',
//                                                                         borderRadius: '20px',
//                                                                         fontSize: '12px',
//                                                                         fontWeight: '600'
//                                                                     }}>
//                                                                         Taken
//                                                                     </span>
//                                                                 ) : (
//                                                                     <span style={{
//                                                                         background: '#e9ecef',
//                                                                         color: '#6c757d',
//                                                                         padding: '4px 12px',
//                                                                         borderRadius: '20px',
//                                                                         fontSize: '12px',
//                                                                         fontWeight: '600'
//                                                                     }}>
//                                                                         Not Taken
//                                                                     </span>
//                                                                 )}
//                                                             </td>
//                                                             <td style={{ padding: '16px', fontSize: '14px' }}>
//                                                                 <div style={{ display: 'flex', gap: '8px' }}>
//                                                                     <button
//                                                                         onClick={() => loadCandidateDetails(c.id)}
//                                                                         style={{
//                                                                             display: 'flex',
//                                                                             alignItems: 'center',
//                                                                             gap: '6px',
//                                                                             padding: '6px 12px',
//                                                                             background: '#4A5FC8',
//                                                                             color: '#fff',
//                                                                             border: 'none',
//                                                                             borderRadius: '6px',
//                                                                             fontSize: '12px',
//                                                                             fontWeight: '600',
//                                                                             cursor: 'pointer',
//                                                                             transition: 'all 0.2s ease'
//                                                                         }}
//                                                                         onMouseEnter={(e) => e.currentTarget.style.background = '#3d50b5'}
//                                                                         onMouseLeave={(e) => e.currentTarget.style.background = '#4A5FC8'}
//                                                                     >
//                                                                         <Eye size={14} /> View
//                                                                     </button>
//                                                                     {c.resumePath && (
//                                                                         <button
//                                                                             onClick={() => downloadResume(c.id)}
//                                                                             style={{
//                                                                                 display: 'flex',
//                                                                                 alignItems: 'center',
//                                                                                 gap: '6px',
//                                                                                 padding: '6px 12px',
//                                                                                 background: '#10B981',
//                                                                                 color: '#fff',
//                                                                                 border: 'none',
//                                                                                 borderRadius: '6px',
//                                                                                 fontSize: '12px',
//                                                                                 fontWeight: '600',
//                                                                                 cursor: 'pointer',
//                                                                                 transition: 'all 0.2s ease'
//                                                                             }}
//                                                                             onMouseEnter={(e) => e.currentTarget.style.background = '#059669'}
//                                                                             onMouseLeave={(e) => e.currentTarget.style.background = '#10B981'}
//                                                                         >
//                                                                             <Download size={14} />
//                                                                         </button>
//                                                                     )}
//                                                                 </div>
//                                                             </td>
//                                                         </tr>
//                                                     ))
//                                                 ) : (
//                                                     <tr>
//                                                         <td colSpan="8" style={{ padding: '40px', textAlign: 'center', color: '#6c757d' }}>
//                                                             No candidates found
//                                                         </td>
//                                                     </tr>
//                                                 )}
//                                             </tbody>
//                                         </table>
//                                     </div>
//                                 )}
//                             </div>
//                         </>
//                     )}

//                     {/* Candidate Details View */}
//                     {activeTab === 'details' && selectedCandidate && (
//                         <>
//                             <button
//                                 onClick={() => { setActiveTab('list'); setSelectedCandidate(null); }}
//                                 style={{
//                                     display: 'flex',
//                                     alignItems: 'center',
//                                     gap: '8px',
//                                     padding: '10px 16px',
//                                     background: '#6c757d',
//                                     color: '#fff',
//                                     border: 'none',
//                                     borderRadius: '8px',
//                                     fontSize: '14px',
//                                     fontWeight: '500',
//                                     cursor: 'pointer',
//                                     marginBottom: '24px',
//                                     transition: 'all 0.2s ease'
//                                 }}
//                                 onMouseEnter={(e) => e.currentTarget.style.background = '#5a6268'}
//                                 onMouseLeave={(e) => e.currentTarget.style.background = '#6c757d'}
//                             >
//                                 <ArrowLeft size={18} /> Back to List
//                             </button>

//                             <div style={{ marginBottom: '32px' }}>
//                                 <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#2c3e50', margin: '0 0 8px 0' }}>
//                                     Candidate Details
//                                 </h1>
//                                 <p style={{ color: '#6c757d', margin: 0 }}>{selectedCandidate.fullName}</p>
//                             </div>

//                             {/* Personal Information */}
//                             <div style={{
//                                 background: '#fff',
//                                 padding: '24px',
//                                 borderRadius: '16px',
//                                 boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
//                                 border: '1px solid #e9ecef',
//                                 marginBottom: '24px'
//                             }}>
//                                 <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#2c3e50', marginBottom: '20px', margin: 0 }}>
//                                     Personal Information
//                                 </h2>
//                                 <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginTop: '20px' }}>
//                                     <div>
//                                         <p style={{ fontSize: '12px', color: '#6c757d', fontWeight: '600', marginBottom: '4px', margin: 0 }}>Email</p>
//                                         <p style={{ fontSize: '14px', color: '#2c3e50', margin: 0, fontWeight: '500' }}>{selectedCandidate.email}</p>
//                                     </div>
//                                     <div>
//                                         <p style={{ fontSize: '12px', color: '#6c757d', fontWeight: '600', marginBottom: '4px', margin: 0 }}>Phone</p>
//                                         <p style={{ fontSize: '14px', color: '#2c3e50', margin: 0, fontWeight: '500' }}>{selectedCandidate.phoneNumber}</p>
//                                     </div>
//                                     <div>
//                                         <p style={{ fontSize: '12px', color: '#6c757d', fontWeight: '600', marginBottom: '4px', margin: 0 }}>Location</p>
//                                         <p style={{ fontSize: '14px', color: '#2c3e50', margin: 0, fontWeight: '500' }}>{selectedCandidate.city}, {selectedCandidate.state}</p>
//                                     </div>
//                                     <div>
//                                         <p style={{ fontSize: '12px', color: '#6c757d', fontWeight: '600', marginBottom: '4px', margin: 0 }}>Gender</p>
//                                         <p style={{ fontSize: '14px', color: '#2c3e50', margin: 0, fontWeight: '500' }}>{selectedCandidate.gender}</p>
//                                     </div>
//                                     <div>
//                                         <p style={{ fontSize: '12px', color: '#6c757d', fontWeight: '600', marginBottom: '4px', margin: 0 }}>Experience Level</p>
//                                         <p style={{ fontSize: '14px', color: '#2c3e50', margin: 0, fontWeight: '500' }}>{selectedCandidate.experienceLevel}</p>
//                                     </div>
//                                     <div>
//                                         <p style={{ fontSize: '12px', color: '#6c757d', fontWeight: '600', marginBottom: '4px', margin: 0 }}>Language Preference</p>
//                                         <p style={{ fontSize: '14px', color: '#2c3e50', margin: 0, fontWeight: '500' }}>{selectedCandidate.languagePreference}</p>
//                                     </div>
//                                 </div>
//                             </div>

//                             {/* Assessment Information */}
//                             <div style={{
//                                 background: '#fff',
//                                 padding: '24px',
//                                 borderRadius: '16px',
//                                 boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
//                                 border: '1px solid #e9ecef',
//                                 marginBottom: '24px'
//                             }}>
//                                 <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#2c3e50', margin: '0 0 20px 0' }}>
//                                     Assessment Information
//                                 </h2>
//                                 <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
//                                     <div>
//                                         <p style={{ fontSize: '12px', color: '#6c757d', fontWeight: '600', marginBottom: '4px', margin: 0 }}>Score</p>
//                                         {selectedCandidate.score != null ? (
//                                             <span style={{
//                                                 background: '#4A5FC8',
//                                                 color: '#fff',
//                                                 padding: '8px 16px',
//                                                 borderRadius: '6px',
//                                                 fontSize: '14px',
//                                                 fontWeight: '600',
//                                                 display: 'inline-block'
//                                             }}>
//                                                 {selectedCandidate.score}%
//                                             </span>
//                                         ) : (
//                                             <span style={{ color: '#6c757d', fontSize: '14px' }}>Not taken</span>
//                                         )}
//                                     </div>
//                                     <div>
//                                         <p style={{ fontSize: '12px', color: '#6c757d', fontWeight: '600', marginBottom: '4px', margin: 0 }}>Badge</p>
//                                         {selectedCandidate.badge ? (
//                                             <span style={{
//                                                 background: '#10B981',
//                                                 color: '#fff',
//                                                 padding: '8px 16px',
//                                                 borderRadius: '6px',
//                                                 fontSize: '14px',
//                                                 fontWeight: '600',
//                                                 display: 'inline-block'
//                                             }}>
//                                                 {selectedCandidate.badge}
//                                             </span>
//                                         ) : (
//                                             <span style={{ color: '#6c757d', fontSize: '14px' }}>No badge</span>
//                                         )}
//                                     </div>
//                                     <div>
//                                         <p style={{ fontSize: '12px', color: '#6c757d', fontWeight: '600', marginBottom: '4px', margin: 0 }}>Assessment Taken</p>
//                                         {selectedCandidate.assessmentTaken ? (
//                                             <span style={{
//                                                 background: '#10B981',
//                                                 color: '#fff',
//                                                 padding: '8px 16px',
//                                                 borderRadius: '6px',
//                                                 fontSize: '14px',
//                                                 fontWeight: '600',
//                                                 display: 'inline-block'
//                                             }}>
//                                                 Yes
//                                             </span>
//                                         ) : (
//                                             <span style={{
//                                                 background: '#e9ecef',
//                                                 color: '#6c757d',
//                                                 padding: '8px 16px',
//                                                 borderRadius: '6px',
//                                                 fontSize: '14px',
//                                                 fontWeight: '600',
//                                                 display: 'inline-block'
//                                             }}>
//                                                 No
//                                             </span>
//                                         )}
//                                     </div>
//                                 </div>
//                             </div>

//                             {/* Education & Professional Info */}
//                             <div style={{
//                                 display: 'grid',
//                                 gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
//                                 gap: '24px',
//                                 marginBottom: '24px'
//                             }}>
//                                 <div style={{
//                                     background: '#fff',
//                                     padding: '24px',
//                                     borderRadius: '16px',
//                                     boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
//                                     border: '1px solid #e9ecef'
//                                 }}>
//                                     <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#2c3e50', margin: '0 0 20px 0' }}>
//                                         Education
//                                     </h2>
//                                     <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
//                                         {selectedCandidate.highestEducation && (
//                                             <div>
//                                                 <p style={{ fontSize: '12px', color: '#6c757d', fontWeight: '600', margin: 0 }}>Highest Education</p>
//                                                 <p style={{ fontSize: '14px', color: '#2c3e50', margin: 0 }}>{selectedCandidate.highestEducation}</p>
//                                             </div>
//                                         )}
//                                         {selectedCandidate.collegeUniversity && (
//                                             <div>
//                                                 <p style={{ fontSize: '12px', color: '#6c757d', fontWeight: '600', margin: 0 }}>College/University</p>
//                                                 <p style={{ fontSize: '14px', color: '#2c3e50', margin: 0 }}>{selectedCandidate.collegeUniversity}</p>
//                                             </div>
//                                         )}
//                                         {selectedCandidate.yearOfGraduation && (
//                                             <div>
//                                                 <p style={{ fontSize: '12px', color: '#6c757d', fontWeight: '600', margin: 0 }}>Graduation Year</p>
//                                                 <p style={{ fontSize: '14px', color: '#2c3e50', margin: 0 }}>{selectedCandidate.yearOfGraduation}</p>
//                                             </div>
//                                         )}
//                                     </div>
//                                 </div>

//                                 <div style={{
//                                     background: '#fff',
//                                     padding: '24px',
//                                     borderRadius: '16px',
//                                     boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
//                                     border: '1px solid #e9ecef'
//                                 }}>
//                                     <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#2c3e50', margin: '0 0 20px 0' }}>
//                                         Professional Info
//                                     </h2>
//                                     <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
//                                         <div>
//                                             <p style={{ fontSize: '12px', color: '#6c757d', fontWeight: '600', margin: 0 }}>Skills</p>
//                                             <p style={{ fontSize: '14px', color: '#2c3e50', margin: 0 }}>{selectedCandidate.skills}</p>
//                                         </div>
//                                         <div>
//                                             <p style={{ fontSize: '12px', color: '#6c757d', fontWeight: '600', margin: 0 }}>Experience</p>
//                                             <p style={{ fontSize: '14px', color: '#2c3e50', margin: 0 }}>{selectedCandidate.experience} years</p>
//                                         </div>
//                                         <div>
//                                             <p style={{ fontSize: '12px', color: '#6c757d', fontWeight: '600', margin: 0 }}>Level Attempted</p>
//                                             <p style={{ fontSize: '14px', color: '#2c3e50', margin: 0 }}>{selectedCandidate.levelAttempted}</p>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>

//                             {/* Assessment Results */}
//                             {results.length > 0 && (
//                                 <div style={{
//                                     background: '#fff',
//                                     padding: '24px',
//                                     borderRadius: '16px',
//                                     boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
//                                     border: '1px solid #e9ecef',
//                                     marginBottom: '24px',
//                                     overflow: 'hidden'
//                                 }}>
//                                     <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#2c3e50', margin: '0 0 20px 0' }}>
//                                         Assessment Results
//                                     </h2>
//                                     <div style={{ overflowX: 'auto' }}>
//                                         <table style={{ width: '100%', borderCollapse: 'collapse' }}>
//                                             <thead style={{ backgroundColor: '#f8f9fa', borderBottom: '1px solid #e9ecef' }}>
//                                                 <tr>
//                                                     <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600', color: '#2c3e50', fontSize: '13px' }}>Level</th>
//                                                     <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600', color: '#2c3e50', fontSize: '13px' }}>Score</th>
//                                                     <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600', color: '#2c3e50', fontSize: '13px' }}>Date & Time</th>
//                                                     <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600', color: '#2c3e50', fontSize: '13px' }}>Status</th>
//                                                 </tr>
//                                             </thead>
//                                             <tbody>
//                                                 {results.map((r, idx) => (
//                                                     <tr key={idx} style={{ borderBottom: '1px solid #e9ecef' }}>
//                                                         <td style={{ padding: '12px', fontSize: '13px' }}>
//                                                             {r.level === 1 && <span style={{ background: '#10B981', color: '#fff', padding: '4px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: '600' }}>Level 1 (Easy)</span>}
//                                                             {r.level === 2 && <span style={{ background: '#FF7043', color: '#fff', padding: '4px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: '600' }}>Level 2 (Medium)</span>}
//                                                             {r.level === 3 && <span style={{ background: '#EF4444', color: '#fff', padding: '4px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: '600' }}>Level 3 (Hard)</span>}
//                                                         </td>
//                                                         <td style={{ padding: '12px', fontSize: '13px', fontWeight: '600', color: r.score >= 75 ? '#10B981' : '#EF4444' }}>{r.score}%</td>
//                                                         <td style={{ padding: '12px', fontSize: '13px', color: '#6c757d' }}>{new Date(r.attemptedAt).toLocaleString()}</td>
//                                                         <td style={{ padding: '12px', fontSize: '13px' }}>
//                                                             {r.score >= 75 ? (
//                                                                 <span style={{ background: '#10B981', color: '#fff', padding: '4px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: '600' }}>Passed</span>
//                                                             ) : (
//                                                                 <span style={{ background: '#EF4444', color: '#fff', padding: '4px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: '600' }}>Failed</span>
//                                                             )}
//                                                         </td>
//                                                     </tr>
//                                                 ))}
//                                             </tbody>
//                                         </table>
//                                     </div>
//                                 </div>
//                             )}

//                             {/* Resume Section */}
//                             <div style={{
//                                 background: '#fff',
//                                 padding: '24px',
//                                 borderRadius: '16px',
//                                 boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
//                                 border: '1px solid #e9ecef'
//                             }}>
//                                 <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#2c3e50', margin: '0 0 20px 0' }}>
//                                     Resume
//                                 </h2>
//                                 {selectedCandidate.resumePath ? (
//                                     <div>
//                                         <p style={{ fontSize: '14px', color: '#2c3e50', marginBottom: '16px', margin: 0 }}>
//                                             <strong>File:</strong> {selectedCandidate.resumePath}
//                                         </p>
//                                         <button
//                                             onClick={() => downloadResume(selectedCandidate.id)}
//                                             style={{
//                                                 display: 'flex',
//                                                 alignItems: 'center',
//                                                 gap: '8px',
//                                                 padding: '10px 16px',
//                                                 background: '#4A5FC8',
//                                                 color: '#fff',
//                                                 border: 'none',
//                                                 borderRadius: '8px',
//                                                 fontSize: '14px',
//                                                 fontWeight: '600',
//                                                 cursor: 'pointer',
//                                                 transition: 'all 0.2s ease'
//                                             }}
//                                             onMouseEnter={(e) => e.currentTarget.style.background = '#3d50b5'}
//                                             onMouseLeave={(e) => e.currentTarget.style.background = '#4A5FC8'}
//                                         >
//                                             <Download size={18} /> Download Resume
//                                         </button>
//                                     </div>
//                                 ) : (
//                                     <p style={{ fontSize: '14px', color: '#6c757d' }}>No resume uploaded</p>
//                                 )}
//                             </div>
//                         </>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// }


// // src/pages/admin/CandidatesList.jsx
// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { Link } from "react-router-dom";

// const CandidatesList = () => {
//   const [candidates, setCandidates] = useState([]);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     // Fetch candidates from backend
//     axios
//       .get("http://localhost:8080/api/admin/candidates", { withCredentials: true })
//       .then((res) => {
//         setCandidates(res.data);
//       })
//       .catch((err) => {
//         console.error(err);
//         setError("Failed to load candidates");
//       });
//   }, []);

//   // Statistics
//   const totalCandidates = candidates.length;
//   const assessmentTaken = candidates.filter(c => c.assessmentTaken).length;
//   const withBadges = candidates.filter(c => c.badge).length;
//   const experienced = candidates.filter(c => c.experience > 0).length;

//   return (
//     <div className="container my-4">
//       <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
//         <div className="container">
//           <Link className="navbar-brand" to="/admin/dashboard">
//             <i className="fas fa-crown me-2"></i>Admin Panel
//           </Link>
//           <div className="navbar-nav ms-auto">
//             <Link className="nav-link" to="/admin/dashboard">Dashboard</Link>
//             <Link className="nav-link" to="/admin/hrs">HR Management</Link>
//             <Link className="nav-link" to="/admin/questions">Question Bank</Link>
//             <Link className="nav-link active" to="/admin/candidates">Candidates</Link>
//           </div>
//         </div>
//       </nav>

//       <h1><i className="fas fa-users me-2"></i>All Candidates</h1>

//       {/* Statistics */}
//       <div className="row mb-4">
//         <div className="col-md-3">
//           <div className="card text-white bg-primary">
//             <div className="card-body">
//               <h5 className="card-title">{totalCandidates}</h5>
//               <p className="card-text">Total Candidates</p>
//             </div>
//           </div>
//         </div>
//         <div className="col-md-3">
//           <div className="card text-white bg-success">
//             <div className="card-body">
//               <h5 className="card-title">{assessmentTaken}</h5>
//               <p className="card-text">Taken Assessment</p>
//             </div>
//           </div>
//         </div>
//         <div className="col-md-3">
//           <div className="card text-white bg-info">
//             <div className="card-body">
//               <h5 className="card-title">{withBadges}</h5>
//               <p className="card-text">With Badges</p>
//             </div>
//           </div>
//         </div>
//         <div className="col-md-3">
//           <div className="card text-white bg-warning">
//             <div className="card-body">
//               <h5 className="card-title">{experienced}</h5>
//               <p className="card-text">Experienced</p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {error && <div className="alert alert-danger">{error}</div>}

//       {/* Candidates Table */}
//       <div className="card">
//         <div className="card-header bg-primary text-white">
//           <h5 className="mb-0">Candidate List</h5>
//         </div>
//         <div className="card-body">
//           <div className="table-responsive">
//             <table className="table table-striped">
//               <thead>
//                 <tr>
//                   <th>ID</th>
//                   <th>Name</th>
//                   <th>Email</th>
//                   <th>Phone</th>
//                   <th>Skills</th>
//                   <th>Experience</th>
//                   <th>Score</th>
//                   <th>Badge</th>
//                   <th>Assessment</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {candidates.length > 0 ? (
//                   candidates.map(candidate => (
//                     <tr key={candidate.id}>
//                       <td>{candidate.id}</td>
//                       <td>{candidate.fullName}</td>
//                       <td>{candidate.email}</td>
//                       <td>{candidate.phoneNumber}</td>
//                       <td><small>{candidate.skills}</small></td>
//                       <td>{candidate.experience} years</td>
//                       <td>
//                         {candidate.score != null ? (
//                           <span className="badge bg-info">{candidate.score}%</span>
//                         ) : (
//                           <span className="text-muted">N/A</span>
//                         )}
//                       </td>
//                       <td>
//                         {candidate.badge ? (
//                           <span className="badge bg-success">{candidate.badge}</span>
//                         ) : (
//                           <span className="text-muted">-</span>
//                         )}
//                       </td>
//                       <td>
//                         {candidate.assessmentTaken ? (
//                           <span className="badge bg-success">Taken</span>
//                         ) : (
//                           <span className="badge bg-secondary">Not Taken</span>
//                         )}
//                       </td>
//                       <td>
//                         <Link to={`/admin/candidates/${candidate.id}`} className="btn btn-sm btn-outline-primary me-1">
//                           <i className="fas fa-eye"></i> View
//                         </Link>
//                         {candidate.resumePath && (
//                           <a
//                             href={`http://localhost:8080/api/admin/download/resume/${candidate.id}`}
//                             className="btn btn-sm btn-outline-success"
//                             target="_blank"
//                             rel="noopener noreferrer"
//                           >
//                             <i className="fas fa-download"></i> Resume
//                           </a>
//                         )}
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td colSpan="10" className="text-center text-muted py-4">
//                       <i className="fas fa-inbox fa-2x mb-2"></i>
//                       <p>No candidates found.</p>
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>

//       <div className="mt-3">
//         <Link to="/admin/dashboard" className="btn btn-secondary">
//           <i className="fas fa-arrow-left me-2"></i>Back to Dashboard
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default CandidatesList;


// // src/pages/admin/CandidatesList.jsx
// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const CandidatesList = () => {
//   const [candidates, setCandidates] = useState([]); // Always initialize as array
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     axios
//       .get("http://localhost:8080/api/admin/candidates", { withCredentials: true })
//       .then((res) => {
//         // Ensure we have an array
//         const data = res.data.candidates;
//         setCandidates(Array.isArray(data) ? data : []);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error(err);
//         setError("Failed to load candidates");
//         setCandidates([]);
//         setLoading(false);
//       });
//   }, []);

//   // Safely compute stats
//   const candidateArray = Array.isArray(candidates) ? candidates : [];
//   const totalCandidates = candidateArray.length;
//   const assessmentTaken = candidateArray.filter(c => c.assessmentTaken).length;
//   const withBadges = candidateArray.filter(c => c.badge).length;
//   const experienced = candidateArray.filter(c => c.experience > 0).length;

//   if (loading) return <p>Loading candidates...</p>;
//   if (error) return <p className="text-danger">{error}</p>;

//   return (
//     <div className="container my-4">
//       <h1>All Candidates</h1>

//       {/* Stats cards */}
//       <div className="row mb-4">
//         <div className="col-md-3">
//           <div className="card text-white bg-primary">
//             <div className="card-body">
//               <h5 className="card-title">{totalCandidates}</h5>
//               <p className="card-text">Total Candidates</p>
//             </div>
//           </div>
//         </div>
//         <div className="col-md-3">
//           <div className="card text-white bg-success">
//             <div className="card-body">
//               <h5 className="card-title">{assessmentTaken}</h5>
//               <p className="card-text">Taken Assessment</p>
//             </div>
//           </div>
//         </div>
//         <div className="col-md-3">
//           <div className="card text-white bg-info">
//             <div className="card-body">
//               <h5 className="card-title">{withBadges}</h5>
//               <p className="card-text">With Badges</p>
//             </div>
//           </div>
//         </div>
//         <div className="col-md-3">
//           <div className="card text-white bg-warning">
//             <div className="card-body">
//               <h5 className="card-title">{experienced}</h5>
//               <p className="card-text">Experienced</p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Candidates table */}
//       <div className="card">
//         <div className="card-header bg-primary text-white">
//           Candidate List
//         </div>
//         <div className="card-body">
//           <div className="table-responsive">
//             <table className="table table-striped">
//               <thead>
//                 <tr>
//                   <th>ID</th>
//                   <th>Name</th>
//                   <th>Email</th>
//                   <th>Phone</th>
//                   <th>Skills</th>
//                   <th>Experience</th>
//                   <th>Score</th>
//                   <th>Badge</th>
//                   <th>Assessment</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {candidateArray.length === 0 ? (
//                   <tr>
//                     <td colSpan="10" className="text-center text-muted py-4">
//                       <p>No candidates found.</p>
//                     </td>
//                   </tr>
//                 ) : (
//                   candidateArray.map((candidate) => (
//                     <tr key={candidate.id}>
//                       <td>{candidate.id}</td>
//                       <td>{candidate.fullName}</td>
//                       <td>{candidate.email}</td>
//                       <td>{candidate.phoneNumber}</td>
//                       <td><small>{candidate.skills}</small></td>
//                       <td>{candidate.experience} years</td>
//                       <td>
//                         {candidate.score != null ? (
//                           <span className="badge bg-info">{candidate.score}%</span>
//                         ) : (
//                           <span className="text-muted">N/A</span>
//                         )}
//                       </td>
//                       <td>
//                         {candidate.badge ? (
//                           <span className="badge bg-success">{candidate.badge}</span>
//                         ) : (
//                           <span className="text-muted">-</span>
//                         )}
//                       </td>
//                       <td>
//                         {candidate.assessmentTaken ? (
//                           <span className="badge bg-success">Taken</span>
//                         ) : (
//                           <span className="badge bg-secondary">Not Taken</span>
//                         )}
//                       </td>
//                       <td>
//                         <a
//                           href={`/admin/candidates/${candidate.id}`}
//                           className="btn btn-sm btn-outline-primary me-1"
//                         >
//                           View
//                         </a>
//                         {candidate.resumePath && (
//                           <a
//                             href={`/admin/download/resume/${candidate.id}`}
//                             className="btn btn-sm btn-outline-success"
//                           >
//                             Resume
//                           </a>
//                         )}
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

// export default CandidatesList;



import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CandidateList() {
  const [candidates, setCandidates] = useState([]);
  const [skills, setSkills] = useState("");
  const navigate = useNavigate();

  const loadCandidates = () => {
    axios.get("/api/hrs/candidates", { withCredentials: true })
      .then(res => setCandidates(res.data.candidates));
  };

  const search = () => {
    axios.get("/api/hrs/candidates/search", {
      params: { skills },
      withCredentials: true,
    }).then(res => setCandidates(res.data.candidates));
  };

  useEffect(loadCandidates, []);

  return (
    <div>
      <h2>Candidates</h2>

      <input placeholder="Skill" onChange={e => setSkills(e.target.value)} />
      <button onClick={search}>Search</button>

      <ul>
        {candidates.map(c => (
          <li key={c.id}>
            {c.fullName}
            <button onClick={() => navigate(`/hr/candidates/${c.id}`)}>
              View Details
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CandidateList;
