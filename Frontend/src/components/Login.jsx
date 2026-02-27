

// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { User, Lock, Mail, Phone, Building, Eye, EyeOff, UserCheck, Users, Shield, MapPin, Briefcase, Award, Linkedin, Globe, ArrowLeft } from 'lucide-react';
// import api from '../services/api'; // ✅ Axios instance

// // ✅ HARDCODED ADMIN CREDENTIALS
// const ADMIN_CREDENTIALS = {
//     username: 'admin',
//     password: 'admin123'
// };

// const validateAdminLogin = (username, password) => {
//     return username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password;
// };

// export default function Login({ onClose }) {
//     const [activeTab, setActiveTab] = useState('candidate');
//     const [showPassword, setShowPassword] = useState(false);
//     const [isRegistering, setIsRegistering] = useState(false);
//     const [error, setError] = useState('');
//     const [success, setSuccess] = useState('');
//     const [loading, setLoading] = useState(false);
//     const [loginForm, setLoginForm] = useState({ username: '', password: '' });
//     const [registerForm, setRegisterForm] = useState({
//         fullName: '', email: '', phone: '', password: '', confirmPassword: '',
//         company: '', address: '', city: '', state: '', zipCode: '', experience: '',
//         skills: '', linkedin: '', portfolio: '', education: '', currentPosition: '',
//         desiredRole: '', salaryExpectation: '', hrDepartment: '', hiringNeeds: '',
//         recruitmentSoftware: ''
//     });

//     const navigate = useNavigate();

//     const handleLoginChange = (e) => {
//         setLoginForm({ ...loginForm, [e.target.name]: e.target.value });
//         setError('');
//     };

//     const handleRegisterChange = (e) => {
//         setRegisterForm({ ...registerForm, [e.target.name]: e.target.value });
//         setError('');
//         setSuccess('');
//     };

//     // ============================================
//     // ADMIN LOGIN (HARDCODED - NO API)
//     // ============================================
//     const handleAdminLogin = () => {
//         if (validateAdminLogin(loginForm.username, loginForm.password)) {
//             setSuccess('Login successful! Redirecting...');
            
//             localStorage.setItem('admin_logged_in', 'true');
//             localStorage.setItem('user_role', 'admin');
//             localStorage.setItem('admin_user', JSON.stringify({
//                 username: ADMIN_CREDENTIALS.username,
//                 role: 'admin',
//                 loginTime: new Date().toISOString()
//             }));

//             setTimeout(() => {
//                 navigate('/admin/dashboard');
//             }, 1000);
//         } else {
//             setError('Invalid username or password!');
//         }
//     };

//     // ============================================
//     // CANDIDATE LOGIN (AXIOS)
//     // ============================================
//     const handleCandidateLogin = async () => {
//         setLoading(true);
//         setError('');
        
//         try {
//             console.log('🔍 Candidate Login Attempt');
//             console.log('Email:', loginForm.username);
//             console.log('API Base URL:', api.defaults.baseURL);
            
//             // Using URLSearchParams for form-urlencoded data
//             const loginData = new URLSearchParams();
//             loginData.append('email', loginForm.username);
//             loginData.append('password', loginForm.password);

//             // Axios POST request
//             const response = await api.post('/candidates/login', loginData, {
//                 headers: {
//                     'Content-Type': 'application/x-www-form-urlencoded'
//                 }
//             });

//             console.log('✅ Response Status:', response.status);
//             console.log('✅ Response Data:', response.data);

//             if (response.status === 200 && response.data.candidate) {
//                 setSuccess('Login successful! Redirecting...');
                
//                 // Store candidate info in localStorage
//                 localStorage.setItem('currentUser', JSON.stringify({
//                     id: response.data.candidate.id,
//                     firstName: response.data.candidate.firstName || 'Candidate',
//                     lastName: response.data.candidate.lastName || 'User',
//                     email: response.data.candidate.email,
//                     role: 'candidate',
//                     loginTime: new Date().toISOString()
//                 }));
//                 localStorage.setItem('user_role', 'candidate');

//                 // Redirect after delay
//                 setTimeout(() => {
//                     navigate('/candidate/welcome');
//                 }, 1000);
//             }
//         } catch (err) {
//             console.error('❌ Candidate Login Error:', err);
            
//             // Log detailed error info
//             if (err.response) {
//                 console.error('❌ Server Response Status:', err.response.status);
//                 console.error('❌ Server Error Message:', err.response.data);
//                 setError(err.response.data?.error || `Server Error: ${err.response.status}`);
//             } else if (err.request) {
//                 console.error('❌ No Response from Server');
//                 setError('❌ Network Error: Backend not responding. Is Spring Boot running on port 8080?');
//             } else {
//                 console.error('❌ Error:', err.message);
//                 setError(`❌ Error: ${err.message}`);
//             }
//         } finally {
//             setLoading(false);
//         }
//     };

//     // ============================================
//     // HR LOGIN (AXIOS)
//     // ============================================
//     const handleHRLogin = async () => {
//         setLoading(true);
//         setError('');
        
//         try {
//             console.log('🔍 HR Login Attempt');
//             console.log('Email:', loginForm.username);
//             console.log('API Base URL:', api.defaults.baseURL);
            
//             // Using URLSearchParams for form-urlencoded data
//             const loginData = new URLSearchParams();
//             loginData.append('email', loginForm.username);
//             loginData.append('password', loginForm.password);

//             // Axios POST request
//             const response = await api.post('/hrs/login', loginData, {
//                 headers: {
//                     'Content-Type': 'application/x-www-form-urlencoded'
//                 }
//             });

//             console.log('✅ Response Status:', response.status);
//             console.log('✅ Response Data:', response.data);

//             if (response.status === 200 && response.data.hr) {
//                 // Check if HR is verified
//                 if (!response.data.hr.verified) {
//                     setError('Your account is not verified yet. Please wait for admin approval.');
//                     setLoading(false);
//                     return;
//                 }

//                 setSuccess('Login successful! Redirecting...');
                
//                 // Store HR info in localStorage
//                 localStorage.setItem('current_hr_user', JSON.stringify({
//                     id: response.data.hr.id,
//                     email: response.data.hr.email,
//                     company: response.data.hr.company,
//                     role: 'hr',
//                     loginTime: new Date().toISOString()
//                 }));
//                 localStorage.setItem('user_role', 'hr');

//                 // Redirect after delay
//                 setTimeout(() => {
//                     navigate('/hr-home');
//                 }, 1000);
//             }
//         } catch (err) {
//             console.error('❌ HR Login Error:', err);
            
//             // Log detailed error info
//             if (err.response) {
//                 console.error('❌ Server Response Status:', err.response.status);
//                 console.error('❌ Server Error Message:', err.response.data);
//                 setError(err.response.data?.error || `Server Error: ${err.response.status}`);
//             } else if (err.request) {
//                 console.error('❌ No Response from Server');
//                 setError('❌ Network Error: Backend not responding. Is Spring Boot running on port 8080?');
//             } else {
//                 console.error('❌ Error:', err.message);
//                 setError(`❌ Error: ${err.message}`);
//             }
//         } finally {
//             setLoading(false);
//         }
//     };

//     // ============================================
//     // MAIN LOGIN HANDLER
//     // ============================================
//     const handleLogin = (e) => {
//         e.preventDefault();
//         setError('');

//         if (!loginForm.username || !loginForm.password) {
//             setError('Please fill in all fields!');
//             return;
//         }

//         if (activeTab === 'admin') {
//             handleAdminLogin();
//         } else if (activeTab === 'candidate') {
//             handleCandidateLogin();
//         } else if (activeTab === 'hr') {
//             handleHRLogin();
//         }
//     };

//     // ============================================
//     // REGISTRATION HANDLER
//     // ============================================
//     const handleRegister = (e) => {
//         e.preventDefault();
//         setError('');
//         setSuccess('');

//         if (!registerForm.fullName || !registerForm.email || !registerForm.password) {
//             setError('Please fill in all required fields!');
//             return;
//         }

//         if (registerForm.password !== registerForm.confirmPassword) {
//             setError('Passwords do not match!');
//             return;
//         }

//         if (registerForm.password.length < 6) {
//             setError('Password must be at least 6 characters long!');
//             return;
//         }

//         if (activeTab === 'hr' && !registerForm.company) {
//             setError('Company name is required for HR registration!');
//             return;
//         }

//         setLoginForm({
//             username: registerForm.email,
//             password: ''
//         });
        
//         setSuccess('Registration successful! Your email is auto-filled. Enter password and click Sign In.');

//         setTimeout(() => {
//             setIsRegistering(false);
//             setRegisterForm({
//                 fullName: '', email: '', phone: '', password: '', confirmPassword: '',
//                 company: '', address: '', city: '', state: '', zipCode: '', experience: '',
//                 skills: '', linkedin: '', portfolio: '', education: '', currentPosition: '',
//                 desiredRole: '', salaryExpectation: '', hrDepartment: '', hiringNeeds: '',
//                 recruitmentSoftware: ''
//             });
//         }, 1500);
//     };

//     const handleBack = () => {
//         if (isRegistering) {
//             setIsRegistering(false);
//             setError('');
//             setSuccess('');
//         } else {
//             if (onClose) {
//                 onClose();
//             } else {
//                 navigate('/');
//             }
//         }
//     };

//     return (
//         <div className="vh-login-wrapper">
//             <div className="vh-login-background">
//                 <div className="vh-bg-shape vh-shape-1"></div>
//                 <div className="vh-bg-shape vh-shape-2"></div>
//                 <div className="vh-bg-shape vh-shape-3"></div>
//             </div>

//             <div className="vh-login-container">
//                 <div className="vh-login-content">
//                     <div className="vh-login-left">
//                         <div className="vh-brand-section">
//                             <h1 className="vh-brand-title">VirtueHire</h1>
//                             <p className="vh-brand-subtitle">Empowering Talent, Enabling Success</p>
//                             <div className="vh-brand-features">
//                                 <div className="vh-feature-item">
//                                     <div className="vh-feature-icon">✓</div>
//                                     <p>Smart Recruitment Solutions</p>
//                                 </div>
//                                 <div className="vh-feature-item">
//                                     <div className="vh-feature-icon">✓</div>
//                                     <p>AI-Powered Matching</p>
//                                 </div>
//                                 <div className="vh-feature-item">
//                                     <div className="vh-feature-icon">✓</div>
//                                     <p>Seamless Hiring Process</p>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>

//                     <div className="vh-login-right">
//                         <div className="vh-form-container">
//                             <div className="vh-form-header">
//                                 <button
//                                     type="button"
//                                     className="vh-back-button"
//                                     onClick={handleBack}
//                                 >
//                                     <ArrowLeft size={20} />
//                                     Back
//                                 </button>
//                                 <h2 className="vh-form-title">
//                                     {isRegistering ? 'Create Account' : 'Welcome Back'}
//                                 </h2>
//                             </div>
//                             <p className="vh-form-subtitle">
//                                 {isRegistering
//                                     ? `Sign up as ${activeTab === 'candidate' ? 'a Candidate' : 'HR'}`
//                                     : 'Sign in to continue to VirtueHire'
//                                 }
//                             </p>

//                             {!isRegistering && (
//                                 <div className="vh-role-tabs">
//                                     <button
//                                         onClick={() => {
//                                             setActiveTab('candidate');
//                                             setError('');
//                                             setSuccess('');
//                                             setLoginForm({ username: '', password: '' });
//                                         }}
//                                         className={`vh-role-tab ${activeTab === 'candidate' ? 'active' : ''}`}
//                                     >
//                                         <UserCheck size={20} />
//                                         <span>Candidate</span>
//                                     </button>
//                                     <button
//                                         onClick={() => {
//                                             setActiveTab('hr');
//                                             setError('');
//                                             setSuccess('');
//                                             setLoginForm({ username: '', password: '' });
//                                         }}
//                                         className={`vh-role-tab ${activeTab === 'hr' ? 'active' : ''}`}
//                                     >
//                                         <Users size={20} />
//                                         <span>HR</span>
//                                     </button>
//                                     <button
//                                         onClick={() => {
//                                             setActiveTab('admin');
//                                             setError('');
//                                             setSuccess('');
//                                             setLoginForm({ username: '', password: '' });
//                                         }}
//                                         className={`vh-role-tab ${activeTab === 'admin' ? 'active' : ''}`}
//                                     >
//                                         <Shield size={20} />
//                                         <span>Admin</span>
//                                     </button>
//                                 </div>
//                             )}

//                             {error && (
//                                 <div className="vh-alert vh-alert-error">
//                                     {error}
//                                 </div>
//                             )}
//                             {success && (
//                                 <div className="vh-alert vh-alert-success">
//                                     {success}
//                                 </div>
//                             )}

//                             {!isRegistering ? (
//                                 <form className="vh-form" onSubmit={handleLogin}>
//                                     <div className="vh-form-group">
//                                         <label className="vh-label">
//                                             {activeTab === 'admin' ? 'Admin Username' : 'Email'}
//                                         </label>
//                                         <div className="vh-input-wrapper">
//                                             <User className="vh-input-icon" size={20} />
//                                             <input
//                                                 type={activeTab === 'admin' ? 'text' : 'email'}
//                                                 name="username"
//                                                 className="vh-input"
//                                                 placeholder={activeTab === 'admin' ? "Enter admin username" : "Enter your email"}
//                                                 value={loginForm.username}
//                                                 onChange={handleLoginChange}
//                                                 disabled={loading}
//                                                 required
//                                             />
//                                         </div>
//                                         {activeTab === 'candidate' && (
//                                             <p className="vh-input-hint">Use registered email</p>
//                                         )}
//                                         {activeTab === 'admin' && (
//                                             <p className="vh-input-hint">Demo: admin | admin123</p>
//                                         )}
//                                     </div>

//                                     <div className="vh-form-group">
//                                         <label className="vh-label">Password</label>
//                                         <div className="vh-input-wrapper">
//                                             <Lock className="vh-input-icon" size={20} />
//                                             <input
//                                                 type={showPassword ? 'text' : 'password'}
//                                                 name="password"
//                                                 className="vh-input"
//                                                 placeholder="Enter your password"
//                                                 value={loginForm.password}
//                                                 onChange={handleLoginChange}
//                                                 disabled={loading}
//                                                 required
//                                             />
//                                             <button
//                                                 type="button"
//                                                 className="vh-password-toggle"
//                                                 onClick={() => setShowPassword(!showPassword)}
//                                                 disabled={loading}
//                                             >
//                                                 {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
//                                             </button>
//                                         </div>
//                                     </div>

//                                     <div className="vh-form-footer">
//                                         <label className="vh-checkbox-label">
//                                             <input type="checkbox" disabled={loading} />
//                                             <span>Remember me</span>
//                                         </label>
//                                         <button type="button" className="vh-link-button" disabled={loading}>
//                                             Forgot Password?
//                                         </button>
//                                     </div>

//                                     <button type="submit" className="vh-submit-btn" disabled={loading}>
//                                         {loading ? 'Signing In...' : 'Sign In'}
//                                     </button>

//                                     {activeTab !== 'admin' && (
//                                         <div className="vh-register-link">
//                                             Don't have an account?{' '}
//                                             <button 
//                                                 type="button" 
//                                                 onClick={() => setIsRegistering(true)}
//                                                 className="vh-link-button"
//                                                 disabled={loading}
//                                             >
//                                                 Register Now
//                                             </button>
//                                         </div>
//                                     )}
//                                 </form>
//                             ) : (
//                                 <form className="vh-form" onSubmit={handleRegister}>
//                                     <div className="vh-form-group">
//                                         <label className="vh-label">Full Name *</label>
//                                         <div className="vh-input-wrapper">
//                                             <User className="vh-input-icon" size={20} />
//                                             <input
//                                                 type="text"
//                                                 name="fullName"
//                                                 className="vh-input"
//                                                 placeholder="Enter your full name"
//                                                 value={registerForm.fullName}
//                                                 onChange={handleRegisterChange}
//                                                 required
//                                             />
//                                         </div>
//                                     </div>

//                                     <div className="vh-form-group">
//                                         <label className="vh-label">Email Address *</label>
//                                         <div className="vh-input-wrapper">
//                                             <Mail className="vh-input-icon" size={20} />
//                                             <input
//                                                 type="email"
//                                                 name="email"
//                                                 className="vh-input"
//                                                 placeholder="Enter your email"
//                                                 value={registerForm.email}
//                                                 onChange={handleRegisterChange}
//                                                 required
//                                             />
//                                         </div>  
//                                     </div>

//                                     <div className="vh-form-group">
//                                         <label className="vh-label">Phone Number</label>
//                                         <div className="vh-input-wrapper">
//                                             <Phone className="vh-input-icon" size={20} />
//                                             <input
//                                                 type="tel"
//                                                 name="phone"
//                                                 className="vh-input"
//                                                 placeholder="Enter your phone number"
//                                                 value={registerForm.phone}
//                                                 onChange={handleRegisterChange}
//                                             />
//                                         </div>
//                                     </div>

//                                     {activeTab === 'hr' && (
//                                         <div className="vh-form-group">
//                                             <label className="vh-label">Company Name *</label>
//                                             <div className="vh-input-wrapper">
//                                                 <Building className="vh-input-icon" size={20} />
//                                                 <input
//                                                     type="text"
//                                                     name="company"
//                                                     className="vh-input"
//                                                     placeholder="Enter your company name"
//                                                     value={registerForm.company}
//                                                     onChange={handleRegisterChange}
//                                                     required
//                                                 />
//                                             </div>
//                                         </div>
//                                     )}

//                                     <div className="vh-form-group">
//                                         <label className="vh-label">Password *</label>
//                                         <div className="vh-input-wrapper">
//                                             <Lock className="vh-input-icon" size={20} />
//                                             <input
//                                                 type={showPassword ? 'text' : 'password'}
//                                                 name="password"
//                                                 className="vh-input"
//                                                 placeholder="Create a password"
//                                                 value={registerForm.password}
//                                                 onChange={handleRegisterChange}
//                                                 required
//                                             />
//                                             <button
//                                                 type="button"
//                                                 className="vh-password-toggle"
//                                                 onClick={() => setShowPassword(!showPassword)}
//                                             >
//                                                 {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
//                                             </button>
//                                         </div>
//                                     </div>

//                                     <div className="vh-form-group">
//                                         <label className="vh-label">Confirm Password *</label>
//                                         <div className="vh-input-wrapper">
//                                             <Lock className="vh-input-icon" size={20} />
//                                             <input
//                                                 type={showPassword ? 'text' : 'password'}
//                                                 name="confirmPassword"
//                                                 className="vh-input"
//                                                 placeholder="Confirm your password"
//                                                 value={registerForm.confirmPassword}
//                                                 onChange={handleRegisterChange}
//                                                 required
//                                             />
//                                         </div>
//                                     </div>

//                                     <button type="submit" className="vh-submit-btn">
//                                         Create Account
//                                     </button>

//                                     <div className="vh-register-link">
//                                         Already have an account?{' '}
//                                         <button type="button" onClick={() => {
//                                             setIsRegistering(false);
//                                             setError('');
//                                             setSuccess('');
//                                         }} className="vh-link-button">
//                                             Sign In
//                                         </button>
//                                     </div>
//                                 </form>
//                             )}
//                         </div>
//                     </div>
//                 </div>
//             </div>
            
//             <style>{`
//                 * { margin: 0; padding: 0; box-sizing: border-box; }
//                 .vh-login-wrapper { position: fixed; top: 0; left: 0; right: 0; bottom: 0; width: 100vw; height: 100vh; overflow: hidden; background: linear-gradient(135deg, #4A5FC8 0%, #3d50b5 100%); z-index: 9999; }
//                 .vh-login-background { position: absolute; top: 0; left: 0; width: 100%; height: 100%; overflow: hidden; }
//                 .vh-bg-shape { position: absolute; border-radius: 50%; opacity: 0.1; }
//                 .vh-shape-1 { width: 500px; height: 500px; background: #6c7be8; top: -150px; right: -150px; animation: float 20s ease-in-out infinite; }
//                 .vh-shape-2 { width: 400px; height: 400px; background: #00BCD4; bottom: -100px; left: -100px; animation: float 15s ease-in-out infinite reverse; }
//                 .vh-shape-3 { width: 300px; height: 300px; background: #FF7043; top: 50%; left: 10%; animation: float 25s ease-in-out infinite; }
//                 @keyframes float { 0%, 100% { transform: translate(0, 0) rotate(0deg); } 33% { transform: translate(30px, -30px) rotate(5deg); } 66% { transform: translate(-20px, 20px) rotate(-5deg); } }
//                 .vh-login-container { position: relative; z-index: 1; height: 100%; display: flex; align-items: center; justify-content: center; padding: 40px 20px; overflow-y: auto; }
//                 .vh-login-content { display: flex; width: 100%; max-width: 1200px; background: #FFFFFF; border-radius: 24px; overflow: hidden; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15); animation: slideUp 0.6s ease-out; max-height: 90vh; overflow-y: auto; }
//                 @keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
//                 .vh-login-left { flex: 1; background: linear-gradient(135deg, #4A5FC8 0%, #3d50b5 100%); padding: 60px; display: flex; align-items: center; justify-content: center; position: relative; overflow: hidden; min-height: 600px; }
//                 .vh-login-right { flex: 1; padding: 60px; display: flex; align-items: flex-start; justify-content: center; background: #FFFFFF; min-height: 600px; overflow-y: auto; }
//                 .vh-form-container { width: 100%; max-width: 450px; }
//                 .vh-form-header { display: flex; align-items: center; gap: 16px; margin-bottom: 8px; }
//                 .vh-back-button { display: flex; align-items: center; gap: 8px; background: none; border: 2px solid #E9ECEF; border-radius: 8px; padding: 8px 16px; color: #6C757D; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.3s ease; }
//                 .vh-back-button:hover:not(:disabled) { border-color: #4A5FC8; color: #4A5FC8; transform: translateX(-2px); }
//                 .vh-form-title { font-size: 32px; font-weight: 700; color: #2C3E50; margin-bottom: 0; }
//                 .vh-form-subtitle { font-size: 16px; color: #6C757D; margin-bottom: 32px; }
//                 .vh-role-tabs { display: flex; gap: 12px; margin-bottom: 32px; background: #F8F9FA; padding: 8px; border-radius: 12px; }
//                 .vh-role-tab { flex: 1; display: flex; align-items: center; justify-content: center; gap: 8px; padding: 12px 16px; background: transparent; border: none; border-radius: 8px; color: #6C757D; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.3s ease; }
//                 .vh-role-tab:hover { background: rgba(74, 95, 200, 0.1); color: #4A5FC8; transform: translateY(-2px); }
//                 .vh-role-tab.active { background: #4A5FC8; color: #FFFFFF; box-shadow: 0 4px 12px rgba(74, 95, 200, 0.3); }
//                 .vh-alert { padding: 12px 16px; border-radius: 8px; margin-bottom: 24px; font-size: 14px; font-weight: 500; }
//                 .vh-alert-error { background: #fee; color: #c33; border: 1px solid #fcc; }
//                 .vh-alert-success { background: #efe; color: #3c3; border: 1px solid #cfc; }
//                 .vh-form { display: flex; flex-direction: column; gap: 20px; }
//                 .vh-form-group { display: flex; flex-direction: column; gap: 8px; }
//                 .vh-label { font-size: 14px; font-weight: 600; color: #2C3E50; }
//                 .vh-input-wrapper { position: relative; display: flex; align-items: center; }
//                 .vh-input-icon { position: absolute; left: 16px; color: #6C757D; pointer-events: none; }
//                 .vh-input { width: 100%; padding: 14px 16px 14px 48px; border: 2px solid #E9ECEF; border-radius: 12px; font-size: 15px; color: #2C3E50; transition: all 0.3s ease; }
//                 .vh-input:focus { outline: none; border-color: #4A5FC8; box-shadow: 0 0 0 4px rgba(74, 95, 200, 0.1); }
//                 .vh-input:disabled { background: #f5f5f5; cursor: not-allowed; }
//                 .vh-password-toggle { position: absolute; right: 16px; background: none; border: none; color: #6C757D; cursor: pointer; padding: 4px; display: flex; align-items: center; transition: all 0.3s ease; }
//                 .vh-password-toggle:hover:not(:disabled) { color: #4A5FC8; transform: scale(1.1); }
//                 .vh-form-footer { display: flex; justify-content: space-between; align-items: center; margin-top: -8px; }
//                 .vh-checkbox-label { display: flex; align-items: center; gap: 8px; font-size: 14px; color: #6C757D; cursor: pointer; }
//                 .vh-link-button { background: none; border: none; color: #4A5FC8; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.3s ease; }
//                 .vh-link-button:hover:not(:disabled) { color: #3d50b5; text-decoration: underline; }
//                 .vh-link-button:disabled { opacity: 0.6; cursor: not-allowed; }
//                 .vh-submit-btn { width: 100%; padding: 16px; background: linear-gradient(135deg, #4A5FC8 0%, #3d50b5 100%); color: #FFFFFF; border: none; border-radius: 12px; font-size: 16px; font-weight: 600; cursor: pointer; transition: all 0.3s ease; box-shadow: 0 4px 16px rgba(74, 95, 200, 0.3); }
//                 .vh-submit-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 6px 24px rgba(74, 95, 200, 0.4); }
//                 .vh-submit-btn:disabled { opacity: 0.7; cursor: not-allowed; }
//                 .vh-register-link { text-align: center; font-size: 14px; color: #6C757D; }
//                 .vh-input-hint { font-size: 12px; color: #999; margin-top: 4px; }
//                 @media (max-width: 992px) {
//                     .vh-login-left { display: none; }
//                     .vh-login-right { padding: 40px 30px; }
//                 }
//                 @media (max-width: 576px) {
//                     .vh-login-container { padding: 20px 10px; }
//                     .vh-login-right { padding: 30px 20px; }
//                     .vh-form-title { font-size: 26px; }
//                     .vh-role-tabs { flex-direction: column; gap: 8px; }
//                 }
//             `}</style>
//         </div>
//     );
// }



// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { User, Mail, Lock, Eye, EyeOff } from "lucide-react";

// function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [rememberMe, setRememberMe] = useState(false);
//   const [toast, setToast] = useState({ message: "", type: "" });
//   const navigate = useNavigate();

//   const showToast = (message, type) => {
//     setToast({ message, type });
//     setTimeout(() => setToast({ message: "", type: "" }), 3000);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       // Clear old data
//       localStorage.removeItem("candidate");
//       localStorage.removeItem("candidateResults");

//       // Send login request
//       const formData = new URLSearchParams();
//       formData.append("email", email);
//       formData.append("password", password);

//       const res = await fetch("http://localhost:8080/candidates/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/x-www-form-urlencoded" },
//         body: formData
//       });

//       const data = await res.json();
//       const candidate = data.candidate;

//       if (!candidate) {
//         showToast("❌ Invalid credentials!", "error");
//         return;
//       }

//       // Store candidate info and results separately
//       localStorage.setItem("candidate", JSON.stringify(candidate));
//       if (data.results) {
//         localStorage.setItem("candidateResults", JSON.stringify(data.results));
//       }

//       showToast("✅ Login Successful!", "success");
//       navigate("/candidates/welcome");
//     } catch (err) {
//       console.error(err);
//       showToast("❌ Invalid credentials!", "error");
//     }
//   };

//   const containerStyle = {
//     minHeight: '100vh',
//     background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: '20px',
//     margin: '0',
//     position: 'fixed',
//     top: '0',
//     left: '0',
//     right: '0',
//     bottom: '0',
//     overflow: 'auto'
//   };

//   const leftSideStyle = {
//     display: 'flex',
//     flexDirection: 'column',
//     color: 'white',
//     maxWidth: '450px',
//     marginRight: '80px'
//   };

//   const titleStyle = {
//     fontSize: '3.5rem',
//     fontWeight: 'bold',
//     marginBottom: '1rem',
//     color: 'white'
//   };

//   const subtitleStyle = {
//     fontSize: '1.25rem',
//     marginBottom: '2rem',
//     color: 'rgba(255, 255, 255, 0.9)'
//   };

//   const featureItemStyle = {
//     display: 'flex',
//     alignItems: 'start',
//     gap: '15px',
//     marginBottom: '20px'
//   };

//   const checkmarkStyle = {
//     fontSize: '1.5rem',
//     color: 'white'
//   };

//   const featureTitleStyle = {
//     fontWeight: '600',
//     fontSize: '1.125rem',
//     color: 'white'
//   };

//   const cardStyle = {
//     background: 'white',
//     borderRadius: '16px',
//     boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
//     padding: '40px',
//     width: '100%',
//     maxWidth: '450px',
//     position: 'relative'
//   };

//   const backButtonStyle = {
//     display: 'flex',
//     alignItems: 'center',
//     gap: '8px',
//     background: 'white',
//     border: '1px solid #e5e7eb',
//     borderRadius: '8px',
//     padding: '8px 16px',
//     cursor: 'pointer',
//     fontSize: '0.95rem',
//     color: '#6b7280',
//     marginBottom: '20px',
//     transition: 'all 0.2s'
//   };

//   const cardTitleStyle = {
//     fontSize: '2rem',
//     fontWeight: 'bold',
//     color: '#1f2937',
//     marginBottom: '0.5rem'
//   };

//   const cardSubtitleStyle = {
//     color: '#6b7280',
//     marginBottom: '2rem'
//   };

//   const tabContainerStyle = {
//     display: 'flex',
//     gap: '12px',
//     marginBottom: '24px',
//     borderBottom: '1px solid #e5e7eb',
//     paddingBottom: '0'
//   };

//   const activeTabStyle = {
//     display: 'flex',
//     alignItems: 'center',
//     gap: '8px',
//     padding: '12px 20px',
//     background: '#4f46e5',
//     color: 'white',
//     border: 'none',
//     borderRadius: '8px 8px 0 0',
//     cursor: 'pointer',
//     fontWeight: '600',
//     fontSize: '0.95rem'
//   };

//   const inactiveTabStyle = {
//     display: 'flex',
//     alignItems: 'center',
//     gap: '8px',
//     padding: '12px 20px',
//     background: 'transparent',
//     color: '#6b7280',
//     border: 'none',
//     cursor: 'pointer',
//     fontWeight: '600',
//     fontSize: '0.95rem'
//   };

//   const formGroupStyle = {
//     marginBottom: '20px'
//   };

//   const labelStyle = {
//     display: 'block',
//     color: '#374151',
//     fontWeight: '600',
//     marginBottom: '8px',
//     fontSize: '0.95rem'
//   };

//   const inputContainerStyle = {
//     position: 'relative',
//     display: 'flex',
//     alignItems: 'center'
//   };

//   const inputIconStyle = {
//     position: 'absolute',
//     left: '12px',
//     color: '#9ca3af'
//   };

//   const inputStyle = {
//     width: '100%',
//     padding: '12px 12px 12px 42px',
//     border: '1px solid #d1d5db',
//     borderRadius: '8px',
//     fontSize: '1rem',
//     outline: 'none',
//     transition: 'all 0.2s'
//   };

//   const passwordInputStyle = {
//     ...inputStyle,
//     paddingRight: '42px'
//   };

//   const eyeIconStyle = {
//     position: 'absolute',
//     right: '12px',
//     color: '#9ca3af',
//     cursor: 'pointer'
//   };

//   const helperTextStyle = {
//     fontSize: '0.85rem',
//     color: '#6b7280',
//     marginTop: '4px'
//   };

//   const rememberRowStyle = {
//     display: 'flex',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: '24px'
//   };

//   const checkboxLabelStyle = {
//     display: 'flex',
//     alignItems: 'center',
//     gap: '8px',
//     color: '#374151',
//     fontSize: '0.9rem',
//     cursor: 'pointer'
//   };

//   const forgotLinkStyle = {
//     color: '#4f46e5',
//     fontSize: '0.9rem',
//     cursor: 'pointer',
//     textDecoration: 'none',
//     fontWeight: '600'
//   };

//   const signInButtonStyle = {
//     width: '100%',
//     background: '#4f46e5',
//     color: 'white',
//     fontWeight: '600',
//     padding: '14px',
//     borderRadius: '8px',
//     border: 'none',
//     cursor: 'pointer',
//     fontSize: '1rem',
//     marginBottom: '16px',
//     transition: 'all 0.2s'
//   };

//   const registerTextStyle = {
//     textAlign: 'center',
//     color: '#6b7280',
//     fontSize: '0.95rem'
//   };

//   const registerLinkStyle = {
//     color: '#4f46e5',
//     fontWeight: '600',
//     cursor: 'pointer',
//     textDecoration: 'none',
//     marginLeft: '4px'
//   };

//   const toastStyle = {
//     position: 'fixed',
//     top: '20px',
//     right: '20px',
//     padding: '16px 24px',
//     borderRadius: '8px',
//     color: 'white',
//     fontWeight: '600',
//     zIndex: 1000,
//     boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
//     background: toast.type === 'success' ? '#10b981' : '#ef4444'
//   };

//   return (
//     <div style={containerStyle}>
//       {/* Left Side - Branding */}
//       <div style={leftSideStyle}>
//         <h1 style={titleStyle}>VirtueHire</h1>
//         <p style={subtitleStyle}>
//           Empowering Talent, Enabling Success
//         </p>
        
//         <div>
//           <div style={featureItemStyle}>
//             <div style={checkmarkStyle}>✓</div>
//             <div>
//               <h3 style={featureTitleStyle}>Smart Recruitment Solutions</h3>
//             </div>
//           </div>
          
//           <div style={featureItemStyle}>
//             <div style={checkmarkStyle}>✓</div>
//             <div>
//               <h3 style={featureTitleStyle}>AI-Powered Matching</h3>
//             </div>
//           </div>
          
//           <div style={featureItemStyle}>
//             <div style={checkmarkStyle}>✓</div>
//             <div>
//               <h3 style={featureTitleStyle}>Seamless Hiring Process</h3>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Right Side - Login Card */}
//       <div style={cardStyle}>
//         <button 
//           style={backButtonStyle}
//           onClick={() => navigate('/landing')}
//           onMouseOver={(e) => e.currentTarget.style.background = '#f9fafb'}
//           onMouseOut={(e) => e.currentTarget.style.background = 'white'}
//         >
//           ← Back
//         </button>

//         <div style={{ marginBottom: '2rem' }}>
//           <h2 style={cardTitleStyle}>Welcome Back</h2>
//           <p style={cardSubtitleStyle}>Sign in to continue to VirtueHire</p>
//         </div>

//         {/* Role Tabs */}
//         <div style={tabContainerStyle}>
//           <button style={activeTabStyle}>
//             <User size={18} />
//             <span>Candidate</span>
//           </button>
//           <button style={inactiveTabStyle}>
//             <User size={18} />
//             <span>HR</span>
//           </button>
//           <button style={inactiveTabStyle}>
//             <User size={18} />
//             <span>Admin</span>
//           </button>
//         </div>

//         <div onSubmit={handleSubmit}>
//           {/* Email Field */}
//           <div style={formGroupStyle}>
//             <label style={labelStyle}>Email</label>
//             <div style={inputContainerStyle}>
//               <Mail size={18} style={inputIconStyle} />
//               <input
//                 type="email"
//                 placeholder="Enter your email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 style={inputStyle}
//                 required
//                 onFocus={(e) => e.currentTarget.style.borderColor = '#4f46e5'}
//                 onBlur={(e) => e.currentTarget.style.borderColor = '#d1d5db'}
//               />
//             </div>
//             <div style={helperTextStyle}>Use registered email</div>
//           </div>

//           {/* Password Field */}
//           <div style={formGroupStyle}>
//             <label style={labelStyle}>Password</label>
//             <div style={inputContainerStyle}>
//               <Lock size={18} style={inputIconStyle} />
//               <input
//                 type={showPassword ? "text" : "password"}
//                 placeholder="Enter your password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 style={passwordInputStyle}
//                 required
//                 onFocus={(e) => e.currentTarget.style.borderColor = '#4f46e5'}
//                 onBlur={(e) => e.currentTarget.style.borderColor = '#d1d5db'}
//               />
//               <div style={eyeIconStyle} onClick={() => setShowPassword(!showPassword)}>
//                 {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
//               </div>
//             </div>
//           </div>

//           {/* Remember Me & Forgot Password */}
//           <div style={rememberRowStyle}>
//             <label style={checkboxLabelStyle}>
//               <input
//                 type="checkbox"
//                 checked={rememberMe}
//                 onChange={(e) => setRememberMe(e.target.checked)}
//                 style={{ cursor: 'pointer' }}
//               />
//               <span>Remember me</span>
//             </label>
//             <span 
//               style={forgotLinkStyle}
//               onClick={() => navigate('/forgot-password')}
//             >
//               Forgot Password?
//             </span>
//           </div>

//           {/* Sign In Button */}
//           <button
//             type="button"
//             onClick={handleSubmit}
//             style={signInButtonStyle}
//             onMouseOver={(e) => e.currentTarget.style.background = '#4338ca'}
//             onMouseOut={(e) => e.currentTarget.style.background = '#4f46e5'}
//           >
//             Sign In
//           </button>
//         </div>

//         {/* Register Link */}
//         <div style={registerTextStyle}>
//           Don't have an account?
//           <span 
//             style={registerLinkStyle}
//             onClick={() => navigate('/candidate-registration')}
//           >
//             Register Now
//           </span>
//         </div>
//       </div>

//       {/* Toast Notification */}
//       {toast.message && (
//         <div style={toastStyle}>
//           {toast.message}
//         </div>
//       )}
//     </div>
//   );
// }

// export default Login;



// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { User, Mail, Lock, Eye, EyeOff } from "lucide-react";

// function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [rememberMe, setRememberMe] = useState(false);
//   const [toast, setToast] = useState({ message: "", type: "" });
//   const navigate = useNavigate();

//   const showToast = (message, type) => {
//     setToast({ message, type });
//     setTimeout(() => setToast({ message: "", type: "" }), 3000);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       // Clear old data
//       localStorage.removeItem("candidate");
//       localStorage.removeItem("candidateResults");

//       // Send login request
//       const formData = new URLSearchParams();
//       formData.append("email", email);
//       formData.append("password", password);

//       const res = await fetch("http://localhost:8080/candidates/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/x-www-form-urlencoded" },
//         body: formData
//       });

//       const data = await res.json();
//       const candidate = data.candidate;

//       if (!candidate) {
//         showToast("❌ Invalid credentials!", "error");
//         return;
//       }

//       // Store candidate info and results separately
//       localStorage.setItem("candidate", JSON.stringify(candidate));
//       if (data.results) {
//         localStorage.setItem("candidateResults", JSON.stringify(data.results));
//       }

//       showToast("✅ Login Successful!", "success");
//       navigate("/candidates/welcome");
//     } catch (err) {
//       console.error(err);
//       showToast("❌ Invalid credentials!", "error");
//     }
//   };

//   const containerStyle = {
//     minHeight: '100vh',
//     background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: '20px',
//     margin: '0',
//     position: 'fixed',
//     top: '0',
//     left: '0',
//     right: '0',
//     bottom: '0',
//     overflow: 'auto'
//   };

//   const leftSideStyle = {
//     display: 'flex',
//     flexDirection: 'column',
//     color: 'white',
//     maxWidth: '450px',
//     marginRight: '80px'
//   };

//   const titleStyle = {
//     fontSize: '3.5rem',
//     fontWeight: 'bold',
//     marginBottom: '1rem',
//     color: 'white'
//   };

//   const subtitleStyle = {
//     fontSize: '1.25rem',
//     marginBottom: '2rem',
//     color: 'rgba(255, 255, 255, 0.9)'
//   };

//   const featureItemStyle = {
//     display: 'flex',
//     alignItems: 'start',
//     gap: '15px',
//     marginBottom: '20px'
//   };

//   const checkmarkStyle = {
//     fontSize: '1.5rem',
//     color: 'white'
//   };

//   const featureTitleStyle = {
//     fontWeight: '600',
//     fontSize: '1.125rem',
//     color: 'white'
//   };

//   const cardStyle = {
//     background: 'white',
//     borderRadius: '16px',
//     boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
//     padding: '40px',
//     width: '100%',
//     maxWidth: '450px',
//     position: 'relative'
//   };

//   const backButtonStyle = {
//     display: 'flex',
//     alignItems: 'center',
//     gap: '8px',
//     background: 'white',
//     border: '1px solid #e5e7eb',
//     borderRadius: '8px',
//     padding: '8px 16px',
//     cursor: 'pointer',
//     fontSize: '0.95rem',
//     color: '#6b7280',
//     marginBottom: '20px',
//     transition: 'all 0.2s'
//   };

//   const cardTitleStyle = {
//     fontSize: '2rem',
//     fontWeight: 'bold',
//     color: '#1f2937',
//     marginBottom: '0.5rem'
//   };

//   const cardSubtitleStyle = {
//     color: '#6b7280',
//     marginBottom: '2rem'
//   };

//   const tabContainerStyle = {
//     display: 'flex',
//     gap: '12px',
//     marginBottom: '24px',
//     borderBottom: '1px solid #e5e7eb',
//     paddingBottom: '0'
//   };

//   const activeTabStyle = {
//     display: 'flex',
//     alignItems: 'center',
//     gap: '8px',
//     padding: '12px 20px',
//     background: '#4f46e5',
//     color: 'white',
//     border: 'none',
//     borderRadius: '8px 8px 0 0',
//     cursor: 'pointer',
//     fontWeight: '600',
//     fontSize: '0.95rem'
//   };

//   const inactiveTabStyle = {
//     display: 'flex',
//     alignItems: 'center',
//     gap: '8px',
//     padding: '12px 20px',
//     background: 'transparent',
//     color: '#6b7280',
//     border: 'none',
//     cursor: 'pointer',
//     fontWeight: '600',
//     fontSize: '0.95rem'
//   };

//   const formGroupStyle = {
//     marginBottom: '20px'
//   };

//   const labelStyle = {
//     display: 'block',
//     color: '#374151',
//     fontWeight: '600',
//     marginBottom: '8px',
//     fontSize: '0.95rem'
//   };

//   const inputContainerStyle = {
//     position: 'relative',
//     display: 'flex',
//     alignItems: 'center'
//   };

//   const inputIconStyle = {
//     position: 'absolute',
//     left: '12px',
//     color: '#9ca3af'
//   };

//   const inputStyle = {
//     width: '100%',
//     padding: '12px 12px 12px 42px',
//     border: '1px solid #d1d5db',
//     borderRadius: '8px',
//     fontSize: '1rem',
//     outline: 'none',
//     transition: 'all 0.2s'
//   };

//   const passwordInputStyle = {
//     ...inputStyle,
//     paddingRight: '42px'
//   };

//   const eyeIconStyle = {
//     position: 'absolute',
//     right: '12px',
//     color: '#9ca3af',
//     cursor: 'pointer'
//   };

//   const helperTextStyle = {
//     fontSize: '0.85rem',
//     color: '#6b7280',
//     marginTop: '4px'
//   };

//   const rememberRowStyle = {
//     display: 'flex',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: '24px'
//   };

//   const checkboxLabelStyle = {
//     display: 'flex',
//     alignItems: 'center',
//     gap: '8px',
//     color: '#374151',
//     fontSize: '0.9rem',
//     cursor: 'pointer'
//   };

//   const forgotLinkStyle = {
//     color: '#4f46e5',
//     fontSize: '0.9rem',
//     cursor: 'pointer',
//     textDecoration: 'none',
//     fontWeight: '600'
//   };

//   const signInButtonStyle = {
//     width: '100%',
//     background: '#4f46e5',
//     color: 'white',
//     fontWeight: '600',
//     padding: '14px',
//     borderRadius: '8px',
//     border: 'none',
//     cursor: 'pointer',
//     fontSize: '1rem',
//     marginBottom: '16px',
//     transition: 'all 0.2s'
//   };

//   const registerTextStyle = {
//     textAlign: 'center',
//     color: '#6b7280',
//     fontSize: '0.95rem'
//   };

//   const registerLinkStyle = {
//     color: '#4f46e5',
//     fontWeight: '600',
//     cursor: 'pointer',
//     textDecoration: 'none',
//     marginLeft: '4px'
//   };

//   const toastStyle = {
//     position: 'fixed',
//     top: '20px',
//     right: '20px',
//     padding: '16px 24px',
//     borderRadius: '8px',
//     color: 'white',
//     fontWeight: '600',
//     zIndex: 1000,
//     boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
//     background: toast.type === 'success' ? '#10b981' : '#ef4444'
//   };

//   return (
//     <div style={containerStyle}>
//       {/* Left Side - Branding */}
//       <div style={leftSideStyle}>
//         <h1 style={titleStyle}>VirtueHire</h1>
//         <p style={subtitleStyle}>
//           Empowering Talent, Enabling Success
//         </p>
        
//         <div>
//           <div style={featureItemStyle}>
//             <div style={checkmarkStyle}>✓</div>
//             <div>
//               <h3 style={featureTitleStyle}>Smart Recruitment Solutions</h3>
//             </div>
//           </div>
          
//           <div style={featureItemStyle}>
//             <div style={checkmarkStyle}>✓</div>
//             <div>
//               <h3 style={featureTitleStyle}>AI-Powered Matching</h3>
//             </div>
//           </div>
          
//           <div style={featureItemStyle}>
//             <div style={checkmarkStyle}>✓</div>
//             <div>
//               <h3 style={featureTitleStyle}>Seamless Hiring Process</h3>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Right Side - Login Card */}
//       <div style={cardStyle}>
//         <button 
//           style={backButtonStyle}
//           onClick={() => navigate('/landing')}
//           onMouseOver={(e) => e.currentTarget.style.background = '#f9fafb'}
//           onMouseOut={(e) => e.currentTarget.style.background = 'white'}
//         >
//           ← Back
//         </button>

//         <div style={{ marginBottom: '2rem' }}>
//           <h2 style={cardTitleStyle}>Welcome Back</h2>
//           <p style={cardSubtitleStyle}>Sign in to continue to VirtueHire</p>
//         </div>

//         {/* Role Tab */}
//         <div style={tabContainerStyle}>
//           <button style={activeTabStyle}>
//             <User size={18} />
//             <span>Candidate</span>
//           </button>
//         </div>

//         <div onSubmit={handleSubmit}>
//           {/* Email Field */}
//           <div style={formGroupStyle}>
//             <label style={labelStyle}>Email</label>
//             <div style={inputContainerStyle}>
//               <Mail size={18} style={inputIconStyle} />
//               <input
//                 type="email"
//                 placeholder="Enter your email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 style={inputStyle}
//                 required
//                 onFocus={(e) => e.currentTarget.style.borderColor = '#4f46e5'}
//                 onBlur={(e) => e.currentTarget.style.borderColor = '#d1d5db'}
//               />
//             </div>
//             <div style={helperTextStyle}>Use registered email</div>
//           </div>

//           {/* Password Field */}
//           <div style={formGroupStyle}>
//             <label style={labelStyle}>Password</label>
//             <div style={inputContainerStyle}>
//               <Lock size={18} style={inputIconStyle} />
//               <input
//                 type={showPassword ? "text" : "password"}
//                 placeholder="Enter your password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 style={passwordInputStyle}
//                 required
//                 onFocus={(e) => e.currentTarget.style.borderColor = '#4f46e5'}
//                 onBlur={(e) => e.currentTarget.style.borderColor = '#d1d5db'}
//               />
//               <div style={eyeIconStyle} onClick={() => setShowPassword(!showPassword)}>
//                 {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
//               </div>
//             </div>
//           </div>

//           {/* Remember Me & Forgot Password */}
//           <div style={rememberRowStyle}>
//             <label style={checkboxLabelStyle}>
//               <input
//                 type="checkbox"
//                 checked={rememberMe}
//                 onChange={(e) => setRememberMe(e.target.checked)}
//                 style={{ cursor: 'pointer' }}
//               />
//               <span>Remember me</span>
//             </label>
//             <span 
//               style={forgotLinkStyle}
//               onClick={() => navigate('/forgot-password')}
//             >
//               Forgot Password?
//             </span>
//           </div>

//           {/* Sign In Button */}
//           <button
//             type="button"
//             onClick={handleSubmit}
//             style={signInButtonStyle}
//             onMouseOver={(e) => e.currentTarget.style.background = '#4338ca'}
//             onMouseOut={(e) => e.currentTarget.style.background = '#4f46e5'}
//           >
//             Sign In
//           </button>
//         </div>

//         {/* Register Link */}
//         <div style={registerTextStyle}>
//           Don't have an account?
//           <span 
//             style={registerLinkStyle}
//             onClick={() => navigate('/candidate-registration')}
//           >
//             Register Now
//           </span>
//         </div>
//       </div>

//       {/* Toast Notification */}
//       {toast.message && (
//         <div style={toastStyle}>
//           {toast.message}
//         </div>
//       )}
//     </div>
//   );
// }

// export default Login;

// //working code for candi login
// // src/components/NewComponents/candi/Login.jsx
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { User, Mail, Lock, Eye, EyeOff } from "lucide-react";
// import api from "../services/api"; // Make sure this is your Axios instance


// function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [toast, setToast] = useState({ message: "", type: "" });
//   const navigate = useNavigate();

//   const showToast = (message, type) => {
//     setToast({ message, type });
//     setTimeout(() => setToast({ message: "", type: "" }), 3000);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       // Clear old data
//       localStorage.removeItem("candidate");
//       localStorage.removeItem("candidateResults");

//       // Send login request using Axios
//       const res = await api.post("/candidates/login", null, {
//         params: { email, password },
//       });

//       const candidate = res.data.candidate;

//       if (!candidate) {
//         showToast("❌ Invalid credentials!", "error");
//         return;
//       }

//       // Store candidate info and results
//       localStorage.setItem("candidate", JSON.stringify(candidate));
//       if (res.data.results) {
//         localStorage.setItem("candidateResults", JSON.stringify(res.data.results));
//       }

//       showToast("✅ Login Successful!", "success");
//       navigate("/candidates/welcome");
//     } catch (err) {
//       console.error(err);
//       showToast("❌ Invalid credentials!", "error");
//     }
//   };

//   return (
//     <div className="login-page">
//       {/* Left Branding Panel */}
//       <div className="left-panel">
//         <div className="cyber-grid"></div>
//         <h1 className="brand">
//           Virtue <span>Hire</span>
//         </h1>
//         <p className="tagline">Connecting Talent with Opportunities ⚡</p>
//       </div>

//       {/* Right Login Card */}
//       <div className="right-panel">
//         <div className="login-card">
//           <h2 className="title">Welcome Back</h2>
//           <p className="subtitle">Sign in to continue to VirtueHire</p>

//           <form onSubmit={handleSubmit}>
//             {/* Email */}
//             <div className="input-group">
//               <Mail size={18} className="input-icon" />
//               <input
//                 type="email"
//                 placeholder="Enter your email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 required
//               />
//             </div>

//             {/* Password */}
//             <div className="input-group">
//               <Lock size={18} className="input-icon" />
//               <input
//                 type={showPassword ? "text" : "password"}
//                 placeholder="Enter your password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 required
//               />
//               <span
//                 className="eye-icon"
//                 onClick={() => setShowPassword(!showPassword)}
//               >
//                 {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
//               </span>
//             </div>

//             <div className="login-footer">
//               <label className="remember-me">
//                 <input type="checkbox" /> Remember me
//               </label>
//               <span className="forgot" onClick={() => navigate("/forgot-password")}>
//                 Forgot Password?
//               </span>
//             </div>

//             <button type="submit" className="login-btn">
//               Sign In
//             </button>
//           </form>

//           <div className="register-text">
//             Don't have an account?
//             <span onClick={() => navigate("/candidate-registration")}>
//               Register Now
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* Toast Notification */}
//       {toast.message && (
//         <div className={`toast ${toast.type}`}>
//           {toast.message}
//         </div>
//       )}
//     </div>
//   );
// }

// export default Login;



// // src/components/NewComponents/candi/Login.jsx
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { User, Mail, Lock, Eye, EyeOff } from "lucide-react";
// import api from "../services/api"; // Make sure this is your Axios instance

// function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [toast, setToast] = useState({ message: "", type: "" });
//   const navigate = useNavigate();

//   const showToast = (message, type) => {
//     setToast({ message, type });
//     setTimeout(() => setToast({ message: "", type: "" }), 3000);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       // Clear old data
//       localStorage.removeItem("candidate");
//       localStorage.removeItem("candidateResults");

//       // Send login request using Axios
//       const res = await api.post("/candidates/login", null, {
//         params: { email, password },
//       });

//       const candidate = res.data.candidate;

//       if (!candidate) {
//         showToast("❌ Invalid credentials!", "error");
//         return;
//       }

//       // Store candidate info and results
//       localStorage.setItem("candidate", JSON.stringify(candidate));
//       if (res.data.results) {
//         localStorage.setItem("candidateResults", JSON.stringify(res.data.results));
//       }

//       showToast("✅ Login Successful!", "success");
//       navigate("/candidates/welcome");
//     } catch (err) {
//       console.error(err);
//       showToast("❌ Invalid credentials!", "error");
//     }
//   };

//   const containerStyle = {
//     minHeight: '100vh !important',
//     background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important',
//     display: 'flex !important',
//     alignItems: 'center !important',
//     justifyContent: 'center !important',
//     padding: '20px !important',
//     margin: '0 !important',
//     position: 'fixed !important',
//     top: '0 !important',
//     left: '0 !important',
//     right: '0 !important',
//     bottom: '0 !important',
//     overflow: 'auto !important',
//     fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important'
//   };

//   const contentWrapperStyle = {
//     display: 'flex !important',
//     alignItems: 'center !important',
//     justifyContent: 'center !important',
//     gap: '80px !important',
//     maxWidth: '1400px !important',
//     width: '100% !important'
//   };

//   const leftSideStyle = {
//     display: 'flex !important',
//     flexDirection: 'column !important',
//     color: 'white !important',
//     maxWidth: '450px !important'
//   };

//   const titleStyle = {
//     fontSize: '3.5rem !important',
//     fontWeight: 'bold !important',
//     marginBottom: '1rem !important',
//     color: 'white !important',
//     lineHeight: '1.2 !important'
//   };

//   const subtitleStyle = {
//     fontSize: '1.25rem !important',
//     marginBottom: '2.5rem !important',
//     color: 'rgba(255, 255, 255, 0.95) !important',
//     lineHeight: '1.6 !important'
//   };

//   const featureItemStyle = {
//     display: 'flex !important',
//     alignItems: 'center !important',
//     gap: '15px !important',
//     marginBottom: '20px !important'
//   };

//   const checkIconStyle = {
//     width: '32px !important',
//     height: '32px !important',
//     borderRadius: '50% !important',
//     background: 'rgba(255, 255, 255, 0.2) !important',
//     display: 'flex !important',
//     alignItems: 'center !important',
//     justifyContent: 'center !important',
//     fontSize: '1.2rem !important',
//     color: 'white !important',
//     flexShrink: '0 !important'
//   };

//   const featureTitleStyle = {
//     fontWeight: '500 !important',
//     fontSize: '1.125rem !important',
//     color: 'white !important',
//     margin: '0 !important'
//   };

//   const cardStyle = {
//     background: 'white !important',
//     borderRadius: '20px !important',
//     boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25) !important',
//     padding: '48px !important',
//     width: '100% !important',
//     maxWidth: '500px !important',
//     position: 'relative !important'
//   };

//   const backButtonStyle = {
//     display: 'flex !important',
//     alignItems: 'center !important',
//     gap: '8px !important',
//     background: 'transparent !important',
//     border: '1px solid #e5e7eb !important',
//     borderRadius: '8px !important',
//     padding: '10px 18px !important',
//     cursor: 'pointer !important',
//     fontSize: '0.95rem !important',
//     color: '#6b7280 !important',
//     marginBottom: '24px !important',
//     transition: 'all 0.2s !important',
//     fontWeight: '500 !important'
//   };

//   const cardTitleStyle = {
//     fontSize: '2rem !important',
//     fontWeight: '700 !important',
//     color: '#1f2937 !important',
//     marginBottom: '0.5rem !important',
//     marginTop: '0 !important'
//   };

//   const cardSubtitleStyle = {
//     color: '#6b7280 !important',
//     marginBottom: '2rem !important',
//     fontSize: '1rem !important'
//   };

//   const tabContainerStyle = {
//     display: 'flex !important',
//     gap: '0 !important',
//     marginBottom: '32px !important',
//     background: '#f3f4f6 !important',
//     borderRadius: '10px !important',
//     padding: '4px !important'
//   };

//   const activeTabStyle = {
//     flex: '1 !important',
//     display: 'flex !important',
//     alignItems: 'center !important',
//     justifyContent: 'center !important',
//     gap: '8px !important',
//     padding: '12px 20px !important',
//     background: '#4f46e5 !important',
//     color: 'white !important',
//     border: 'none !important',
//     borderRadius: '8px !important',
//     cursor: 'pointer !important',
//     fontWeight: '600 !important',
//     fontSize: '0.95rem !important',
//     transition: 'all 0.2s !important'
//   };

//   const formGroupStyle = {
//     marginBottom: '24px !important'
//   };

//   const labelStyle = {
//     display: 'block !important',
//     color: '#1f2937 !important',
//     fontWeight: '600 !important',
//     marginBottom: '8px !important',
//     fontSize: '0.95rem !important'
//   };

//   const inputContainerStyle = {
//     position: 'relative !important',
//     display: 'flex !important',
//     alignItems: 'center !important'
//   };

//   const inputIconStyle = {
//     position: 'absolute !important',
//     left: '14px !important',
//     color: '#9ca3af !important',
//     pointerEvents: 'none !important'
//   };

//   const inputStyle = {
//     width: '100% !important',
//     padding: '14px 14px 14px 46px !important',
//     border: '1px solid #d1d5db !important',
//     borderRadius: '10px !important',
//     fontSize: '1rem !important',
//     outline: 'none !important',
//     transition: 'all 0.2s !important',
//     background: 'white !important',
//     color: '#1f2937 !important',
//     boxSizing: 'border-box !important'
//   };

//   const passwordInputStyle = {
//     width: '100% !important',
//     padding: '14px 46px 14px 46px !important',
//     border: '1px solid #d1d5db !important',
//     borderRadius: '10px !important',
//     fontSize: '1rem !important',
//     outline: 'none !important',
//     transition: 'all 0.2s !important',
//     background: 'white !important',
//     color: '#1f2937 !important',
//     boxSizing: 'border-box !important'
//   };

//   const eyeIconStyle = {
//     position: 'absolute !important',
//     right: '14px !important',
//     color: '#9ca3af !important',
//     cursor: 'pointer !important',
//     zIndex: '10 !important'
//   };

//   const helperTextStyle = {
//     fontSize: '0.85rem !important',
//     color: '#6b7280 !important',
//     marginTop: '6px !important'
//   };

//   const rememberRowStyle = {
//     display: 'flex !important',
//     justifyContent: 'space-between !important',
//     alignItems: 'center !important',
//     marginBottom: '28px !important'
//   };

//   const checkboxLabelStyle = {
//     display: 'flex !important',
//     alignItems: 'center !important',
//     gap: '8px !important',
//     color: '#374151 !important',
//     fontSize: '0.9rem !important',
//     cursor: 'pointer !important'
//   };

//   const forgotLinkStyle = {
//     color: '#4f46e5 !important',
//     fontSize: '0.9rem !important',
//     cursor: 'pointer !important',
//     textDecoration: 'none !important',
//     fontWeight: '600 !important',
//     border: 'none !important',
//     background: 'transparent !important',
//     padding: '0 !important'
//   };

//   const signInButtonStyle = {
//     width: '100% !important',
//     background: '#4f46e5 !important',
//     color: 'white !important',
//     fontWeight: '600 !important',
//     padding: '16px !important',
//     borderRadius: '10px !important',
//     border: 'none !important',
//     cursor: 'pointer !important',
//     fontSize: '1rem !important',
//     marginBottom: '20px !important',
//     transition: 'all 0.2s !important'
//   };

//   const registerTextStyle = {
//     textAlign: 'center !important',
//     color: '#6b7280 !important',
//     fontSize: '0.95rem !important'
//   };

//   const registerLinkStyle = {
//     color: '#4f46e5 !important',
//     fontWeight: '600 !important',
//     cursor: 'pointer !important',
//     textDecoration: 'none !important',
//     marginLeft: '4px !important'
//   };

//   const toastStyle = {
//     position: 'fixed !important',
//     top: '20px !important',
//     right: '20px !important',
//     padding: '16px 24px !important',
//     borderRadius: '10px !important',
//     color: 'white !important',
//     fontWeight: '600 !important',
//     zIndex: '10000 !important',
//     boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2) !important',
//     background: toast.type === 'success' ? '#10b981 !important' : '#ef4444 !important'
//   };

//   return (
//     <div style={containerStyle}>
//       <div style={contentWrapperStyle}>
//         {/* Left Side - Branding */}
//         <div style={leftSideStyle}>
//           <h1 style={titleStyle}>VirtueHire</h1>
//           <p style={subtitleStyle}>
//             Empowering Talent, Enabling Success
//           </p>
          
//           <div>
//             <div style={featureItemStyle}>
//               <div style={checkIconStyle}>✓</div>
//               <h3 style={featureTitleStyle}>Smart Recruitment Solutions</h3>
//             </div>
            
//             <div style={featureItemStyle}>
//               <div style={checkIconStyle}>✓</div>
//               <h3 style={featureTitleStyle}>AI-Powered Matching</h3>
//             </div>
            
//             <div style={featureItemStyle}>
//               <div style={checkIconStyle}>✓</div>
//               <h3 style={featureTitleStyle}>Seamless Hiring Process</h3>
//             </div>
//           </div>
//         </div>

//         {/* Right Side - Login Card */}
//         <div style={cardStyle}>
//           <button 
//             style={backButtonStyle}
//             onClick={() => navigate('/landing')}
//             onMouseOver={(e) => {
//               e.currentTarget.style.background = '#f9fafb';
//               e.currentTarget.style.borderColor = '#9ca3af';
//             }}
//             onMouseOut={(e) => {
//               e.currentTarget.style.background = 'transparent';
//               e.currentTarget.style.borderColor = '#e5e7eb';
//             }}
//           >
//             ← Back
//           </button>

//           <div>
//             <h2 style={cardTitleStyle}>Welcome Back</h2>
//             <p style={cardSubtitleStyle}>Sign in to continue to VirtueHire</p>
//           </div>

//           {/* Role Tab - Only Candidate (Centered) */}
//           <div style={tabContainerStyle}>
//             <button style={activeTabStyle}>
//               <User size={18} />
//               <span>Candidate</span>
//             </button>
//           </div>

//           <form onSubmit={handleSubmit}>
//             {/* Email Field */}
//             <div style={formGroupStyle}>
//               <label style={labelStyle}>Email</label>
//               <div style={inputContainerStyle}>
//                 <Mail size={18} style={inputIconStyle} />
//                 <input
//                   type="email"
//                   placeholder="Enter your email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   style={inputStyle}
//                   required
//                   onFocus={(e) => e.currentTarget.style.borderColor = '#4f46e5'}
//                   onBlur={(e) => e.currentTarget.style.borderColor = '#d1d5db'}
//                 />
//               </div>
//               <div style={helperTextStyle}>Use registered email</div>
//             </div>

//             {/* Password Field */}
//             <div style={formGroupStyle}>
//               <label style={labelStyle}>Password</label>
//               <div style={inputContainerStyle}>
//                 <Lock size={18} style={inputIconStyle} />
//                 <input
//                   type={showPassword ? "text" : "password"}
//                   placeholder="Enter your password"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   style={passwordInputStyle}
//                   required
//                   onFocus={(e) => e.currentTarget.style.borderColor = '#4f46e5'}
//                   onBlur={(e) => e.currentTarget.style.borderColor = '#d1d5db'}
//                 />
//                 <div style={eyeIconStyle} onClick={() => setShowPassword(!showPassword)}>
//                   {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
//                 </div>
//               </div>
//             </div>

//             {/* Remember Me & Forgot Password */}
//             <div style={rememberRowStyle}>
//               <label style={checkboxLabelStyle}>
//                 <input
//                   type="checkbox"
//                   style={{ cursor: 'pointer' }}
//                 />
//                 <span>Remember me</span>
//               </label>
//               <button 
//                 type="button"
//                 style={forgotLinkStyle}
//                 onClick={() => navigate('/forgot-password')}
//               >
//                 Forgot Password?
//               </button>
//             </div>

//             {/* Sign In Button */}
//             <button
//               type="submit"
//               style={signInButtonStyle}
//               onMouseOver={(e) => e.currentTarget.style.background = '#4338ca'}
//               onMouseOut={(e) => e.currentTarget.style.background = '#4f46e5'}
//             >
//               Sign In
//             </button>
//           </form>

//           {/* Register Link */}
//           <div style={registerTextStyle}>
//             Don't have an account?
//             <span 
//               style={registerLinkStyle}
//               onClick={() => navigate('/candidate-registration')}
//             >
//               Register Now
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* Toast Notification */}
//       {toast.message && (
//         <div style={toastStyle}>
//           {toast.message}
//         </div>
//       )}
//     </div>
//   );
// }

// export default Login;



// // src/components/NewComponents/candi/Login.jsx
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { User, Mail, Lock, Eye, EyeOff } from "lucide-react";
// import api from "../services/api"; // Make sure this is your Axios instance

// function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [toast, setToast] = useState({ message: "", type: "" });
//   const navigate = useNavigate();

//   const showToast = (message, type) => {
//     setToast({ message, type });
//     setTimeout(() => setToast({ message: "", type: "" }), 3000);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       // Clear old data
//       localStorage.removeItem("candidate");
//       localStorage.removeItem("candidateResults");

//       // Send login request using Axios
//       const res = await api.post("/candidates/login", null, {
//         params: { email, password },
//       });

//       const candidate = res.data.candidate;

//       if (!candidate) {
//         showToast("❌ Invalid credentials!", "error");
//         return;
//       }

//       // Store candidate info and results
//       localStorage.setItem("candidate", JSON.stringify(candidate));
//       if (res.data.results) {
//         localStorage.setItem("candidateResults", JSON.stringify(res.data.results));
//       }

//       showToast("✅ Login Successful!", "success");
//       navigate("/candidates/welcome");
//     } catch (err) {
//       console.error(err);
//       showToast("❌ Invalid credentials!", "error");
//     }
//   };

//   const containerStyle = {
//     minHeight: '100vh !important',
//     background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important',
//     display: 'flex !important',
//     alignItems: 'center !important',
//     justifyContent: 'center !important',
//     padding: '20px !important',
//     margin: '0 !important',
//     position: 'fixed !important',
//     top: '0 !important',
//     left: '0 !important',
//     right: '0 !important',
//     bottom: '0 !important',
//     overflow: 'auto !important',
//     fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important'
//   };

//   const contentWrapperStyle = {
//     display: 'flex !important',
//     alignItems: 'center !important',
//     justifyContent: 'center !important',
//     gap: '80px !important',
//     maxWidth: '1400px !important',
//     width: '100% !important'
//   };

//   const leftSideStyle = {
//     display: 'flex !important',
//     flexDirection: 'column !important',
//     color: 'white !important',
//     maxWidth: '450px !important'
//   };

//   const titleStyle = {
//     fontSize: '3.5rem !important',
//     fontWeight: 'bold !important',
//     marginBottom: '1rem !important',
//     color: 'white !important',
//     lineHeight: '1.2 !important'
//   };

//   const subtitleStyle = {
//     fontSize: '1.25rem !important',
//     marginBottom: '2.5rem !important',
//     color: 'rgba(255, 255, 255, 0.95) !important',
//     lineHeight: '1.6 !important'
//   };

//   const featureItemStyle = {
//     display: 'flex !important',
//     alignItems: 'center !important',
//     gap: '15px !important',
//     marginBottom: '20px !important'
//   };

//   const checkIconStyle = {
//     width: '32px !important',
//     height: '32px !important',
//     borderRadius: '50% !important',
//     background: 'rgba(255, 255, 255, 0.2) !important',
//     display: 'flex !important',
//     alignItems: 'center !important',
//     justifyContent: 'center !important',
//     fontSize: '1.2rem !important',
//     color: 'white !important',
//     flexShrink: '0 !important'
//   };

//   const featureTitleStyle = {
//     fontWeight: '500 !important',
//     fontSize: '1.125rem !important',
//     color: 'white !important',
//     margin: '0 !important'
//   };

//   const cardStyle = {
//     background: 'white !important',
//     borderRadius: '20px !important',
//     boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25) !important',
//     padding: '48px !important',
//     width: '100% !important',
//     maxWidth: '500px !important',
//     position: 'relative !important'
//   };

//   const backButtonStyle = {
//     display: 'flex !important',
//     alignItems: 'center !important',
//     gap: '8px !important',
//     background: 'transparent !important',
//     border: '1px solid #e5e7eb !important',
//     borderRadius: '8px !important',
//     padding: '10px 18px !important',
//     cursor: 'pointer !important',
//     fontSize: '0.95rem !important',
//     color: '#6b7280 !important',
//     marginBottom: '24px !important',
//     transition: 'all 0.2s !important',
//     fontWeight: '500 !important'
//   };

//   const cardTitleStyle = {
//     fontSize: '2rem !important',
//     fontWeight: '700 !important',
//     color: '#1f2937 !important',
//     marginBottom: '0.5rem !important',
//     marginTop: '0 !important'
//   };

//   const cardSubtitleStyle = {
//     color: '#6b7280 !important',
//     marginBottom: '2rem !important',
//     fontSize: '1rem !important'
//   };

//   const tabContainerStyle = {
//     display: 'flex !important',
//     gap: '0 !important',
//     marginBottom: '32px !important',
//     background: '#f3f4f6 !important',
//     borderRadius: '10px !important',
//     padding: '4px !important'
//   };

//   const activeTabStyle = {
//     flex: '1 !important',
//     display: 'flex !important',
//     alignItems: 'center !important',
//     justifyContent: 'center !important',
//     gap: '8px !important',
//     padding: '12px 20px !important',
//     background: '#4f46e5 !important',
//     color: 'white !important',
//     border: 'none !important',
//     borderRadius: '8px !important',
//     cursor: 'pointer !important',
//     fontWeight: '600 !important',
//     fontSize: '0.95rem !important',
//     transition: 'all 0.2s !important'
//   };

//   const formGroupStyle = {
//     marginBottom: '24px !important'
//   };

//   const labelStyle = {
//     display: 'block !important',
//     color: '#1f2937 !important',
//     fontWeight: '600 !important',
//     marginBottom: '8px !important',
//     fontSize: '0.95rem !important'
//   };

//   const inputContainerStyle = {
//     position: 'relative !important',
//     display: 'flex !important',
//     alignItems: 'center !important'
//   };

//   const inputIconStyle = {
//     position: 'absolute !important',
//     left: '14px !important',
//     color: '#9ca3af !important',
//     pointerEvents: 'none !important'
//   };

//   const inputStyle = {
//     width: '100% !important',
//     padding: '14px 14px 14px 46px !important',
//     border: '1px solid #d1d5db !important',
//     borderRadius: '10px !important',
//     fontSize: '1rem !important',
//     outline: 'none !important',
//     transition: 'all 0.2s !important',
//     background: 'white !important',
//     color: '#1f2937 !important',
//     boxSizing: 'border-box !important'
//   };

//   const passwordInputStyle = {
//     width: '100% !important',
//     padding: '14px 46px 14px 46px !important',
//     border: '1px solid #d1d5db !important',
//     borderRadius: '10px !important',
//     fontSize: '1rem !important',
//     outline: 'none !important',
//     transition: 'all 0.2s !important',
//     background: 'white !important',
//     color: '#1f2937 !important',
//     boxSizing: 'border-box !important'
//   };

//   const eyeIconStyle = {
//     position: 'absolute !important',
//     right: '14px !important',
//     color: '#9ca3af !important',
//     cursor: 'pointer !important',
//     zIndex: '10 !important'
//   };

//   const helperTextStyle = {
//     fontSize: '0.85rem !important',
//     color: '#6b7280 !important',
//     marginTop: '6px !important'
//   };

//   const rememberRowStyle = {
//     display: 'flex !important',
//     justifyContent: 'space-between !important',
//     alignItems: 'center !important',
//     marginBottom: '28px !important'
//   };

//   const checkboxLabelStyle = {
//     display: 'flex !important',
//     alignItems: 'center !important',
//     gap: '8px !important',
//     color: '#374151 !important',
//     fontSize: '0.9rem !important',
//     cursor: 'pointer !important'
//   };

//   const forgotLinkStyle = {
//     color: '#4f46e5 !important',
//     fontSize: '0.9rem !important',
//     cursor: 'pointer !important',
//     textDecoration: 'none !important',
//     fontWeight: '600 !important',
//     border: 'none !important',
//     background: 'transparent !important',
//     padding: '0 !important'
//   };

//   const signInButtonStyle = {
//     width: '100% !important',
//     background: '#4f46e5 !important',
//     color: 'white !important',
//     fontWeight: '600 !important',
//     padding: '16px !important',
//     borderRadius: '10px !important',
//     border: 'none !important',
//     cursor: 'pointer !important',
//     fontSize: '1rem !important',
//     marginBottom: '20px !important',
//     transition: 'all 0.2s !important'
//   };

//   const registerTextStyle = {
//     textAlign: 'center !important',
//     color: '#6b7280 !important',
//     fontSize: '0.95rem !important'
//   };

//   const registerLinkStyle = {
//     color: '#4f46e5 !important',
//     fontWeight: '600 !important',
//     cursor: 'pointer !important',
//     textDecoration: 'none !important',
//     marginLeft: '4px !important'
//   };

//   const toastStyle = {
//     position: 'fixed !important',
//     top: '20px !important',
//     right: '20px !important',
//     padding: '16px 24px !important',
//     borderRadius: '10px !important',
//     color: 'white !important',
//     fontWeight: '600 !important',
//     zIndex: '10000 !important',
//     boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2) !important',
//     background: toast.type === 'success' ? '#10b981 !important' : '#ef4444 !important'
//   };

//   return (
//     <div style={containerStyle}>
//       <div style={contentWrapperStyle}>
//         {/* Left Side - Branding */}
//         <div style={leftSideStyle}>
//           <h1 style={titleStyle}>VirtueHire</h1>
//           <p style={subtitleStyle}>
//             Empowering Talent, Enabling Success
//           </p>
          
//           <div>
//             <div style={featureItemStyle}>
//               <div style={checkIconStyle}>✓</div>
//               <h3 style={featureTitleStyle}>Smart Recruitment Solutions</h3>
//             </div>
            
//             <div style={featureItemStyle}>
//               <div style={checkIconStyle}>✓</div>
//               <h3 style={featureTitleStyle}>AI-Powered Matching</h3>
//             </div>
            
//             <div style={featureItemStyle}>
//               <div style={checkIconStyle}>✓</div>
//               <h3 style={featureTitleStyle}>Seamless Hiring Process</h3>
//             </div>
//           </div>
//         </div>

//         {/* Right Side - Login Card */}
//         <div style={cardStyle}>
//           <button 
//             style={backButtonStyle}
//             onClick={() => navigate('/landing')}
//             onMouseOver={(e) => {
//               e.currentTarget.style.background = '#f9fafb';
//               e.currentTarget.style.borderColor = '#9ca3af';
//             }}
//             onMouseOut={(e) => {
//               e.currentTarget.style.background = 'transparent';
//               e.currentTarget.style.borderColor = '#e5e7eb';
//             }}
//           >
//             ← Back
//           </button>

//           <div>
//             <h2 style={cardTitleStyle}>Welcome Back</h2>
//             <p style={cardSubtitleStyle}>Sign in to continue to VirtueHire</p>
//           </div>

//           {/* Role Tab - Only Candidate (Centered) */}
//           <div style={tabContainerStyle}>
//             <button style={activeTabStyle}>
//               <User size={18} />
//               <span>Candidate</span>
//             </button>
//           </div>

//           <form onSubmit={handleSubmit}>
//             {/* Email Field */}
//             <div style={formGroupStyle}>
//               <label style={labelStyle}>Email</label>
//               <div style={inputContainerStyle}>
//                 <Mail size={18} style={inputIconStyle} />
//                 <input
//                   type="email"
//                   placeholder="Enter your email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   style={inputStyle}
//                   required
//                   onFocus={(e) => e.currentTarget.style.borderColor = '#4f46e5'}
//                   onBlur={(e) => e.currentTarget.style.borderColor = '#d1d5db'}
//                 />
//               </div>
//               <div style={helperTextStyle}>Use registered email</div>
//             </div>

//             {/* Password Field */}
//             <div style={formGroupStyle}>
//               <label style={labelStyle}>Password</label>
//               <div style={inputContainerStyle}>
//                 <Lock size={18} style={inputIconStyle} />
//                 <input
//                   type={showPassword ? "text" : "password"}
//                   placeholder="Enter your password"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   style={passwordInputStyle}
//                   required
//                   onFocus={(e) => e.currentTarget.style.borderColor = '#4f46e5'}
//                   onBlur={(e) => e.currentTarget.style.borderColor = '#d1d5db'}
//                 />
//                 <div style={eyeIconStyle} onClick={() => setShowPassword(!showPassword)}>
//                   {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
//                 </div>
//               </div>
//             </div>

//             {/* Remember Me & Forgot Password */}
//             <div style={rememberRowStyle}>
//               <label style={checkboxLabelStyle}>
//                 <input
//                   type="checkbox"
//                   style={{ cursor: 'pointer' }}
//                 />
//                 <span>Remember me</span>
//               </label>
//               <button 
//                 type="button"
//                 style={forgotLinkStyle}
//                 onClick={() => navigate('/forgot-password')}
//               >
//                 Forgot Password?
//               </button>
//             </div>

//             {/* Sign In Button */}
//             <button
//               type="submit"
//               style={signInButtonStyle}
//               onMouseOver={(e) => e.currentTarget.style.background = '#4338ca'}
//               onMouseOut={(e) => e.currentTarget.style.background = '#4f46e5'}
//             >
//               Sign In
//             </button>
//           </form>

//           {/* Register Link */}
//           <div style={registerTextStyle}>
//             Don't have an account?
//             <span 
//               style={registerLinkStyle}
//               onClick={() => navigate('/candidate-registration')}
//             >
//               Register Now
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* Toast Notification */}
//       {toast.message && (
//         <div style={toastStyle}>
//           {toast.message}
//         </div>
//       )}
//     </div>
//   );
// }

// export default Login;


// // src/components/candidate/Login.jsx
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../services/api"; // Axios instance

// function CandidateLogin() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [toast, setToast] = useState({ message: "", type: "" });
//   const navigate = useNavigate();

//   const showToast = (message, type) => {
//     setToast({ message, type });
//     setTimeout(() => setToast({ message: "", type: "" }), 3000);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       // Clear old data
//       localStorage.removeItem("candidate");
//       localStorage.removeItem("candidateResults");

//       // Send login request
//       const res = await api.post("/candidates/login", null, {
//         params: { email, password },
//       });

//       const candidate = res.data.candidate;

//       if (!candidate) {
//         showToast("❌ Invalid credentials!", "error");
//         return;
//       }

//       // Store candidate info and results
//       localStorage.setItem("candidate", JSON.stringify(candidate));
//       if (res.data.results) {
//         localStorage.setItem("candidateResults", JSON.stringify(res.data.results));
//       }

//       showToast("✅ Login Successful!", "success");
//       navigate("/candidates/welcome");
//     } catch (err) {
//       console.error(err);
//       showToast("❌ Invalid credentials!", "error");
//     }
//   };

//   const containerStyle = {
//     fontFamily: "Arial, sans-serif",
//     backgroundColor: "#f4f7f8",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     minHeight: "100vh",
//     margin: 0
//   };

//   const formStyle = {
//     backgroundColor: "#ffffff",
//     padding: "30px 40px",
//     borderRadius: "10px",
//     boxShadow: "0 4px 15px rgba(0, 0, 0, 0.1)",
//     width: "350px"
//   };

//   const titleStyle = {
//     textAlign: "center",
//     color: "#333333",
//     marginBottom: "25px"
//   };

//   const inputStyle = {
//     width: "100%",
//     padding: "10px",
//     margin: "8px 0 15px 0",
//     border: "1px solid #ccc",
//     borderRadius: "5px",
//     boxSizing: "border-box",
//     transition: "0.3s",
//       color: "#000"
//   };

//   const inputFocusStyle = {
//     borderColor: "#4CAF50",
//     outline: "none"
//   };

//   const buttonStyle = {
//     width: "100%",
//     backgroundColor: "#4CAF50",
//     color: "white",
//     padding: "12px",
//     border: "none",
//     borderRadius: "5px",
//     cursor: "pointer",
//     fontSize: "16px",
//     transition: "0.3s"
//   };

//   const buttonHoverStyle = {
//     backgroundColor: "#45a049"
//   };

//   const linkStyle = {
//     display: "block",
//     textAlign: "center",
//     marginTop: "20px",
//     color: "#4CAF50",
//     textDecoration: "none",
//     fontWeight: "bold",
//     cursor: "pointer"
//   };

//   const toastStyle = {
//     position: "fixed",
//     top: "20px",
//     right: "20px",
//     padding: "16px 24px",
//     borderRadius: "8px",
//     color: "white",
//     fontWeight: "600",
//     zIndex: 1000,
//     background: toast.type === "success" ? "#10b981" : "#ef4444"
//   };

//   return (
//     <div style={containerStyle}>
//       <form style={formStyle} onSubmit={handleSubmit}>
//         <h2 style={titleStyle}>Candidate Login</h2>

//         <input
//           type="email"
//           placeholder="Email Address"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//           style={inputStyle}
//           onFocus={(e) => e.target.style.borderColor = "#4CAF50"}
//           onBlur={(e) => e.target.style.borderColor = "#ccc"}
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//           style={inputStyle}
//           onFocus={(e) => e.target.style.borderColor = "#4CAF50"}
//           onBlur={(e) => e.target.style.borderColor = "#ccc"}
//         />

//         <button
//           type="submit"
//           style={buttonStyle}
//           onMouseOver={(e) => e.currentTarget.style.backgroundColor = "#45a049"}
//           onMouseOut={(e) => e.currentTarget.style.backgroundColor = "#4CAF50"}
//         >
//           Login
//         </button>

//         <span style={linkStyle} onClick={() => navigate("/candidate-registration")}>
//           Register as Candidate
//         </span>

//         <span style={linkStyle} onClick={() => navigate("/forgot-password")}>
//           Forgot Password?
//         </span>
//       </form>

//       {toast.message && <div style={toastStyle}>{toast.message}</div>}
//     </div>
//   );
// }

// export default CandidateLogin;



// // src/components/candidate/Login.jsx
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../services/api"; // Axios instance

// function CandidateLogin() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [rememberMe, setRememberMe] = useState(false);
//   const [toast, setToast] = useState({ message: "", type: "" });
//   const navigate = useNavigate();

//   const showToast = (message, type) => {
//     setToast({ message, type });
//     setTimeout(() => setToast({ message: "", type: "" }), 3000);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       // Clear old data
//       localStorage.removeItem("candidate");
//       localStorage.removeItem("candidateResults");

//       // Send login request
//       const res = await api.post("/candidates/login", null, {
//         params: { email, password },
//       });

//       const candidate = res.data.candidate;

//       if (!candidate) {
//         showToast("❌ Invalid credentials!", "error");
//         return;
//       }

//       // Store candidate info and results
//       localStorage.setItem("candidate", JSON.stringify(candidate));
//       if (res.data.results) {
//         localStorage.setItem("candidateResults", JSON.stringify(res.data.results));
//       }

//       showToast("✅ Login Successful!", "success");
//       navigate("/candidates/welcome");
//     } catch (err) {
//       console.error(err);
//       showToast("❌ Invalid credentials!", "error");
//     }
//   };

//   // Styles
//   const pageStyle = {
//     minHeight: '100vh',
//     background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: '20px',
//     margin: '0',
//     position: 'fixed',
//     top: '0',
//     left: '0',
//     right: '0',
//     bottom: '0',
//     overflow: 'auto',
//     fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
//   };

//   const contentWrapperStyle = {
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: '80px',
//     maxWidth: '1400px',
//     width: '100%'
//   };

//   const leftPanelStyle = {
//     display: 'flex',
//     flexDirection: 'column',
//     color: 'white',
//     maxWidth: '450px'
//   };

//   const brandStyle = {
//     fontSize: '3.5rem',
//     fontWeight: 'bold',
//     marginBottom: '1rem',
//     color: 'white',
//     lineHeight: '1.2'
//   };

//   const taglineStyle = {
//     fontSize: '1.25rem',
//     marginBottom: '2.5rem',
//     color: 'rgba(255, 255, 255, 0.95)',
//     lineHeight: '1.6'
//   };

//   const featureItemStyle = {
//     display: 'flex',
//     alignItems: 'center',
//     gap: '15px',
//     marginBottom: '20px'
//   };

//   const checkIconStyle = {
//     width: '32px',
//     height: '32px',
//     borderRadius: '50%',
//     background: 'rgba(255, 255, 255, 0.2)',
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     fontSize: '1.2rem',
//     color: 'white',
//     flexShrink: '0'
//   };

//   const featureTitleStyle = {
//     fontWeight: '500',
//     fontSize: '1.125rem',
//     color: 'white',
//     margin: '0'
//   };

//   const cardStyle = {
//     background: 'white',
//     borderRadius: '20px',
//     boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
//     padding: '48px',
//     width: '100%',
//     maxWidth: '500px',
//     position: 'relative'
//   };

//   const backButtonStyle = {
//     display: 'flex',
//     alignItems: 'center',
//     gap: '8px',
//     background: 'transparent',
//     border: '1px solid #e5e7eb',
//     borderRadius: '8px',
//     padding: '10px 18px',
//     cursor: 'pointer',
//     fontSize: '0.95rem',
//     color: '#6b7280',
//     marginBottom: '24px',
//     transition: 'all 0.2s',
//     fontWeight: '500'
//   };

//   const cardTitleStyle = {
//     fontSize: '2rem',
//     fontWeight: '700',
//     color: '#1f2937',
//     marginBottom: '0.5rem',
//     marginTop: '0'
//   };

//   const cardSubtitleStyle = {
//     color: '#6b7280',
//     marginBottom: '2rem',
//     fontSize: '1rem'
//   };

//   const tabContainerStyle = {
//     display: 'flex',
//     gap: '12px',
//     marginBottom: '32px'
//   };

//   const activeTabStyle = {
//     flex: '1',
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: '8px',
//     padding: '12px 20px',
//     background: '#4f46e5',
//     color: 'white',
//     border: 'none',
//     borderRadius: '8px',
//     cursor: 'pointer',
//     fontWeight: '600',
//     fontSize: '0.95rem',
//     transition: 'all 0.2s'
//   };

//   const inactiveTabStyle = {
//     flex: '1',
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: '8px',
//     padding: '12px 20px',
//     background: 'transparent',
//     color: '#6b7280',
//     border: '1px solid #e5e7eb',
//     borderRadius: '8px',
//     cursor: 'pointer',
//     fontWeight: '600',
//     fontSize: '0.95rem',
//     transition: 'all 0.2s'
//   };

//   const formGroupStyle = {
//     marginBottom: '24px'
//   };

//   const labelStyle = {
//     display: 'block',
//     color: '#1f2937',
//     fontWeight: '600',
//     marginBottom: '8px',
//     fontSize: '0.95rem'
//   };

//   const inputContainerStyle = {
//     position: 'relative',
//     display: 'flex',
//     alignItems: 'center'
//   };

//   const inputIconStyle = {
//     position: 'absolute',
//     left: '14px',
//     color: '#9ca3af',
//     width: '18px',
//     height: '18px'
//   };

//   const inputStyle = {
//     width: '100%',
//     padding: '14px 14px 14px 46px',
//     border: '1px solid #d1d5db',
//     borderRadius: '10px',
//     fontSize: '1rem',
//     outline: 'none',
//     transition: 'all 0.2s',
//     background: 'white',
//     color: '#1f2937',
//     boxSizing: 'border-box'
//   };

//   const passwordInputStyle = {
//     width: '100%',
//     padding: '14px 46px 14px 46px',
//     border: '1px solid #d1d5db',
//     borderRadius: '10px',
//     fontSize: '1rem',
//     outline: 'none',
//     transition: 'all 0.2s',
//     background: 'white',
//     color: '#1f2937',
//     boxSizing: 'border-box'
//   };

//   const eyeIconStyle = {
//     position: 'absolute',
//     right: '14px',
//     color: '#9ca3af',
//     cursor: 'pointer',
//     width: '18px',
//     height: '18px'
//   };

//   const helperTextStyle = {
//     fontSize: '0.85rem',
//     color: '#6b7280',
//     marginTop: '6px'
//   };

//   const rememberRowStyle = {
//     display: 'flex',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: '28px'
//   };

//   const checkboxLabelStyle = {
//     display: 'flex',
//     alignItems: 'center',
//     gap: '8px',
//     color: '#374151',
//     fontSize: '0.9rem',
//     cursor: 'pointer'
//   };

//   const forgotLinkStyle = {
//     color: '#4f46e5',
//     fontSize: '0.9rem',
//     cursor: 'pointer',
//     textDecoration: 'none',
//     fontWeight: '600',
//     border: 'none',
//     background: 'transparent',
//     padding: '0'
//   };

//   const signInButtonStyle = {
//     width: '100%',
//     background: '#4f46e5',
//     color: 'white',
//     fontWeight: '600',
//     padding: '16px',
//     borderRadius: '10px',
//     border: 'none',
//     cursor: 'pointer',
//     fontSize: '1rem',
//     marginBottom: '20px',
//     transition: 'all 0.2s'
//   };

//   const registerTextStyle = {
//     textAlign: 'center',
//     color: '#6b7280',
//     fontSize: '0.95rem'
//   };

//   const registerLinkStyle = {
//     color: '#4f46e5',
//     fontWeight: '600',
//     cursor: 'pointer',
//     textDecoration: 'none',
//     marginLeft: '4px'
//   };

//   const toastStyle = {
//     position: 'fixed',
//     top: '20px',
//     right: '20px',
//     padding: '16px 24px',
//     borderRadius: '10px',
//     color: 'white',
//     fontWeight: '600',
//     zIndex: 10000,
//     boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
//     background: toast.type === 'success' ? '#10b981' : '#ef4444'
//   };

//   // SVG Icons as inline components
//   const UserIcon = () => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//       <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
//       <circle cx="12" cy="7" r="4"></circle>
//     </svg>
//   );

//   const MailIcon = () => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={inputIconStyle}>
//       <rect x="2" y="4" width="20" height="16" rx="2"></rect>
//       <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
//     </svg>
//   );

//   const LockIcon = () => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={inputIconStyle}>
//       <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
//       <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
//     </svg>
//   );

//   const EyeIcon = () => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={eyeIconStyle}>
//       <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
//       <circle cx="12" cy="12" r="3"></circle>
//     </svg>
//   );

//   const EyeOffIcon = () => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={eyeIconStyle}>
//       <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
//       <line x1="1" y1="1" x2="23" y2="23"></line>
//     </svg>
//   );

//   return (
//     <div style={pageStyle}>
//       <div style={contentWrapperStyle}>
//         {/* Left Panel - Branding */}
//         <div style={leftPanelStyle}>
//           <h1 style={brandStyle}>VirtueHire</h1>
//           <p style={taglineStyle}>Empowering Talent, Enabling Success</p>
          
//           <div>
//             <div style={featureItemStyle}>
//               <div style={checkIconStyle}>✓</div>
//               <h3 style={featureTitleStyle}>Smart Recruitment Solutions</h3>
//             </div>
            
//             <div style={featureItemStyle}>
//               <div style={checkIconStyle}>✓</div>
//               <h3 style={featureTitleStyle}>AI-Powered Matching</h3>
//             </div>
            
//             <div style={featureItemStyle}>
//               <div style={checkIconStyle}>✓</div>
//               <h3 style={featureTitleStyle}>Seamless Hiring Process</h3>
//             </div>
//           </div>
//         </div>

//         {/* Right Panel - Login Card */}
//         <div style={cardStyle}>
//           <button 
//             style={backButtonStyle}
//             onClick={() => navigate('/landing')}
//             onMouseOver={(e) => {
//               e.currentTarget.style.background = '#f9fafb';
//               e.currentTarget.style.borderColor = '#9ca3af';
//             }}
//             onMouseOut={(e) => {
//               e.currentTarget.style.background = 'transparent';
//               e.currentTarget.style.borderColor = '#e5e7eb';
//             }}
//           >
//             ← Back
//           </button>

//           <div>
//             <h2 style={cardTitleStyle}>Welcome Back</h2>
//             <p style={cardSubtitleStyle}>Sign in to continue to VirtueHire</p>
//           </div>

//           {/* Role Tabs */}
//           <div style={tabContainerStyle}>
//             <button style={activeTabStyle}>
//               <UserIcon />
//               <span>Candidate</span>
//             </button>
//             <button style={inactiveTabStyle}>
//               <UserIcon />
//               <span>HR</span>
//             </button>
//             <button style={inactiveTabStyle}>
//               <UserIcon />
//               <span>Admin</span>
//             </button>
//           </div>

//           <form onSubmit={handleSubmit}>
//             {/* Email Field */}
//             <div style={formGroupStyle}>
//               <label style={labelStyle}>Email</label>
//               <div style={inputContainerStyle}>
//                 <MailIcon />
//                 <input
//                   type="email"
//                   placeholder="Enter your email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   style={inputStyle}
//                   required
//                   onFocus={(e) => e.currentTarget.style.borderColor = '#4f46e5'}
//                   onBlur={(e) => e.currentTarget.style.borderColor = '#d1d5db'}
//                 />
//               </div>
//               <div style={helperTextStyle}>Use registered email OR 'candidate' for test</div>
//             </div>

//             {/* Password Field */}
//             <div style={formGroupStyle}>
//               <label style={labelStyle}>Password</label>
//               <div style={inputContainerStyle}>
//                 <LockIcon />
//                 <input
//                   type={showPassword ? "text" : "password"}
//                   placeholder="Enter your password"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   style={passwordInputStyle}
//                   required
//                   onFocus={(e) => e.currentTarget.style.borderColor = '#4f46e5'}
//                   onBlur={(e) => e.currentTarget.style.borderColor = '#d1d5db'}
//                 />
//                 <div onClick={() => setShowPassword(!showPassword)}>
//                   {showPassword ? <EyeOffIcon /> : <EyeIcon />}
//                 </div>
//               </div>
//               <div style={helperTextStyle}>Use registered password OR 'candidate123' for test</div>
//             </div>

//             {/* Remember Me & Forgot Password */}
//             <div style={rememberRowStyle}>
//               <label style={checkboxLabelStyle}>
//                 <input
//                   type="checkbox"
//                   checked={rememberMe}
//                   onChange={(e) => setRememberMe(e.target.checked)}
//                   style={{ cursor: 'pointer' }}
//                 />
//                 <span>Remember me</span>
//               </label>
//               <button 
//                 type="button"
//                 style={forgotLinkStyle}
//                 onClick={() => navigate('/forgot-password')}
//               >
//                 Forgot Password?
//               </button>
//             </div>

//             {/* Sign In Button */}
//             <button
//               type="submit"
//               style={signInButtonStyle}
//               onMouseOver={(e) => e.currentTarget.style.background = '#4338ca'}
//               onMouseOut={(e) => e.currentTarget.style.background = '#4f46e5'}
//             >
//               Sign In
//             </button>
//           </form>

//           {/* Register Link */}
//           <div style={registerTextStyle}>
//             Don't have an account?
//             <span 
//               style={registerLinkStyle}
//               onClick={() => navigate('/candidate-registration')}
//             >
//               Register Now
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* Toast Notification */}
//       {toast.message && (
//         <div style={toastStyle}>
//           {toast.message}
//         </div>
//       )}
//     </div>
//   );
// }

// export default CandidateLogin;


// // src/components/candidate/Login.jsx
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../services/api"; // Axios instance

// function CandidateLogin() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [rememberMe, setRememberMe] = useState(false);
//   const [toast, setToast] = useState({ message: "", type: "" });
//   const navigate = useNavigate();

//   const showToast = (message, type) => {
//     setToast({ message, type });
//     setTimeout(() => setToast({ message: "", type: "" }), 3000);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       // Clear old data
//       localStorage.removeItem("candidate");
//       localStorage.removeItem("candidateResults");

//       // Send login request
//       const res = await api.post("/candidates/login", null, {
//         params: { email, password },
//       });

//       const candidate = res.data.candidate;

//       if (!candidate) {
//         showToast("❌ Invalid credentials!", "error");
//         return;
//       }

//       // Store candidate info and results
//       localStorage.setItem("candidate", JSON.stringify(candidate));
//       if (res.data.results) {
//         localStorage.setItem("candidateResults", JSON.stringify(res.data.results));
//       }

//       showToast("✅ Login Successful!", "success");
//       navigate("/candidates/welcome");
//     } catch (err) {
//       console.error(err);
//       showToast("❌ Invalid credentials!", "error");
//     }
//   };

//   // Styles
//   const pageStyle = {
//     minHeight: '100vh',
//     background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: '20px',
//     margin: '0',
//     position: 'fixed',
//     top: '0',
//     left: '0',
//     right: '0',
//     bottom: '0',
//     overflow: 'auto',
//     fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
//   };

//   const contentWrapperStyle = {
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: '80px',
//     maxWidth: '1400px',
//     width: '100%'
//   };

//   const leftPanelStyle = {
//     display: 'flex',
//     flexDirection: 'column',
//     color: 'white',
//     maxWidth: '450px'
//   };

//   const brandStyle = {
//     fontSize: '3.5rem',
//     fontWeight: 'bold',
//     marginBottom: '1rem',
//     color: 'white',
//     lineHeight: '1.2'
//   };

//   const taglineStyle = {
//     fontSize: '1.25rem',
//     marginBottom: '2.5rem',
//     color: 'rgba(255, 255, 255, 0.95)',
//     lineHeight: '1.6'
//   };

//   const featureItemStyle = {
//     display: 'flex',
//     alignItems: 'center',
//     gap: '15px',
//     marginBottom: '20px'
//   };

//   const checkIconStyle = {
//     width: '32px',
//     height: '32px',
//     borderRadius: '50%',
//     background: 'rgba(255, 255, 255, 0.2)',
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     fontSize: '1.2rem',
//     color: 'white',
//     flexShrink: '0'
//   };

//   const featureTitleStyle = {
//     fontWeight: '500',
//     fontSize: '1.125rem',
//     color: 'white',
//     margin: '0'
//   };

//   const cardStyle = {
//     background: 'white',
//     borderRadius: '20px',
//     boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
//     padding: '40px',
//     width: '100%',
//     maxWidth: '420px',
//     position: 'relative'
//   };

//   const backButtonStyle = {
//     display: 'flex',
//     alignItems: 'center',
//     gap: '8px',
//     background: 'transparent',
//     border: '1px solid #e5e7eb',
//     borderRadius: '8px',
//     padding: '10px 18px',
//     cursor: 'pointer',
//     fontSize: '0.95rem',
//     color: '#6b7280',
//     marginBottom: '16px',
//     transition: 'all 0.2s',
//     fontWeight: '500'
//   };

//   const cardTitleStyle = {
//     fontSize: '2rem',
//     fontWeight: '700',
//     color: '#1f2937',
//     marginBottom: '0.5rem',
//     marginTop: '0'
//   };

//   const cardSubtitleStyle = {
//     color: '#6b7280',
//     marginBottom: '20px',
//     fontSize: '1rem'
//   };

//   const candidateButtonStyle = {
//     width: '100%',
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: '8px',
//     padding: '12px 20px',
//     background: '#4f46e5',
//     color: 'white',
//     border: 'none',
//     borderRadius: '8px',
//     cursor: 'pointer',
//     fontWeight: '600',
//     fontSize: '0.95rem',
//     transition: 'all 0.2s',
//     marginBottom: '24px'
//   };

//   const formGroupStyle = {
//     marginBottom: '24px'
//   };

//   const labelStyle = {
//     display: 'block',
//     color: '#1f2937',
//     fontWeight: '600',
//     marginBottom: '8px',
//     fontSize: '0.95rem'
//   };

//   const inputContainerStyle = {
//     position: 'relative',
//     display: 'flex',
//     alignItems: 'center'
//   };

//   const inputIconStyle = {
//     position: 'absolute',
//     left: '14px',
//     color: '#9ca3af',
//     width: '18px',
//     height: '18px'
//   };

//   const inputStyle = {
//     width: '100%',
//     padding: '14px 14px 14px 46px',
//     border: '1px solid #d1d5db',
//     borderRadius: '10px',
//     fontSize: '1rem',
//     outline: 'none',
//     transition: 'all 0.2s',
//     background: 'white',
//     color: '#1f2937',
//     boxSizing: 'border-box'
//   };

//   const passwordInputStyle = {
//     width: '100%',
//     padding: '14px 46px 14px 46px',
//     border: '1px solid #d1d5db',
//     borderRadius: '10px',
//     fontSize: '1rem',
//     outline: 'none',
//     transition: 'all 0.2s',
//     background: 'white',
//     color: '#1f2937',
//     boxSizing: 'border-box'
//   };

//   const eyeIconStyle = {
//     position: 'absolute',
//     right: '14px',
//     color: '#9ca3af',
//     cursor: 'pointer',
//     width: '18px',
//     height: '18px'
//   };

//   const helperTextStyle = {
//     fontSize: '0.85rem',
//     color: '#6b7280',
//     marginTop: '6px'
//   };

//   const rememberRowStyle = {
//     display: 'flex',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: '28px'
//   };

//   const checkboxLabelStyle = {
//     display: 'flex',
//     alignItems: 'center',
//     gap: '8px',
//     color: '#374151',
//     fontSize: '0.9rem',
//     cursor: 'pointer'
//   };

//   const forgotLinkStyle = {
//     color: '#4f46e5',
//     fontSize: '0.9rem',
//     cursor: 'pointer',
//     textDecoration: 'none',
//     fontWeight: '600',
//     border: 'none',
//     background: 'transparent',
//     padding: '0'
//   };

//   const signInButtonStyle = {
//     width: '100%',
//     background: '#4f46e5',
//     color: 'white',
//     fontWeight: '600',
//     padding: '16px',
//     borderRadius: '10px',
//     border: 'none',
//     cursor: 'pointer',
//     fontSize: '1rem',
//     marginBottom: '20px',
//     transition: 'all 0.2s'
//   };

//   const registerTextStyle = {
//     textAlign: 'center',
//     color: '#6b7280',
//     fontSize: '0.95rem'
//   };

//   const registerLinkStyle = {
//     color: '#4f46e5',
//     fontWeight: '600',
//     cursor: 'pointer',
//     textDecoration: 'none',
//     marginLeft: '4px'
//   };

//   const toastStyle = {
//     position: 'fixed',
//     top: '20px',
//     right: '20px',
//     padding: '16px 24px',
//     borderRadius: '10px',
//     color: 'white',
//     fontWeight: '600',
//     zIndex: 10000,
//     boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
//     background: toast.type === 'success' ? '#10b981' : '#ef4444'
//   };

//   // SVG Icons as inline components
//   const UserIcon = () => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//       <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
//       <circle cx="12" cy="7" r="4"></circle>
//     </svg>
//   );

//   const MailIcon = () => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={inputIconStyle}>
//       <rect x="2" y="4" width="20" height="16" rx="2"></rect>
//       <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
//     </svg>
//   );

//   const LockIcon = () => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={inputIconStyle}>
//       <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
//       <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
//     </svg>
//   );

//   const EyeIcon = () => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={eyeIconStyle}>
//       <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
//       <circle cx="12" cy="12" r="3"></circle>
//     </svg>
//   );

//   const EyeOffIcon = () => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={eyeIconStyle}>
//       <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
//       <line x1="1" y1="1" x2="23" y2="23"></line>
//     </svg>
//   );

//   return (
//     <div style={pageStyle}>
//       <div style={contentWrapperStyle}>
//         {/* Left Panel - Branding */}
//         <div style={leftPanelStyle}>
//           <h1 style={brandStyle}>VirtueHire</h1>
//           <p style={taglineStyle}>Empowering Talent, Enabling Success</p>
          
//           <div>
//             <div style={featureItemStyle}>
//               <div style={checkIconStyle}>✓</div>
//               <h3 style={featureTitleStyle}>Smart Recruitment Solutions</h3>
//             </div>
            
//             <div style={featureItemStyle}>
//               <div style={checkIconStyle}>✓</div>
//               <h3 style={featureTitleStyle}>AI-Powered Matching</h3>
//             </div>
            
//             <div style={featureItemStyle}>
//               <div style={checkIconStyle}>✓</div>
//               <h3 style={featureTitleStyle}>Seamless Hiring Process</h3>
//             </div>
//           </div>
//         </div>

//         {/* Right Panel - Login Card */}
//         <div style={cardStyle}>
//           <button 
//             style={backButtonStyle}
//             onClick={() => navigate('/landing')}
//             onMouseOver={(e) => {
//               e.currentTarget.style.background = '#f9fafb';
//               e.currentTarget.style.borderColor = '#9ca3af';
//             }}
//             onMouseOut={(e) => {
//               e.currentTarget.style.background = 'transparent';
//               e.currentTarget.style.borderColor = '#e5e7eb';
//             }}
//           >
//             ← Back
//           </button>

//           <div>
//             <h2 style={cardTitleStyle}>Welcome Back</h2>
//             <p style={cardSubtitleStyle}>Sign in to continue to VirtueHire</p>
//           </div>

//           {/* Candidate Button - Centered */}
//           <button style={candidateButtonStyle}>
//             <UserIcon />
//             <span>Candidate</span>
//           </button>

//           <form onSubmit={handleSubmit}>
//             {/* Email Field */}
//             <div style={formGroupStyle}>
//               <label style={labelStyle}>Email</label>
//               <div style={inputContainerStyle}>
//                 <MailIcon />
//                 <input
//                   type="email"
//                   placeholder="Enter your email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   style={inputStyle}
//                   required
//                   onFocus={(e) => e.currentTarget.style.borderColor = '#4f46e5'}
//                   onBlur={(e) => e.currentTarget.style.borderColor = '#d1d5db'}
//                 />
//               </div>
//               <div style={helperTextStyle}>Use registered email OR 'candidate' for test</div>
//             </div>

//             {/* Password Field */}
//             <div style={formGroupStyle}>
//               <label style={labelStyle}>Password</label>
//               <div style={inputContainerStyle}>
//                 <LockIcon />
//                 <input
//                   type={showPassword ? "text" : "password"}
//                   placeholder="Enter your password"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   style={passwordInputStyle}
//                   required
//                   onFocus={(e) => e.currentTarget.style.borderColor = '#4f46e5'}
//                   onBlur={(e) => e.currentTarget.style.borderColor = '#d1d5db'}
//                 />
//                 <div onClick={() => setShowPassword(!showPassword)}>
//                   {showPassword ? <EyeOffIcon /> : <EyeIcon />}
//                 </div>
//               </div>
//               <div style={helperTextStyle}>Use registered password OR 'candidate123' for test</div>
//             </div>

//             {/* Remember Me & Forgot Password */}
//             <div style={rememberRowStyle}>
//               <label style={checkboxLabelStyle}>
//                 <input
//                   type="checkbox"
//                   checked={rememberMe}
//                   onChange={(e) => setRememberMe(e.target.checked)}
//                   style={{ cursor: 'pointer' }}
//                 />
//                 <span>Remember me</span>
//               </label>
//               <button 
//                 type="button"
//                 style={forgotLinkStyle}
//                 onClick={() => navigate('/forgot-password')}
//               >
//                 Forgot Password?
//               </button>
//             </div>

//             {/* Sign In Button */}
//             <button
//               type="submit"
//               style={signInButtonStyle}
//               onMouseOver={(e) => e.currentTarget.style.background = '#4338ca'}
//               onMouseOut={(e) => e.currentTarget.style.background = '#4f46e5'}
//             >
//               Sign In
//             </button>
//           </form>

//           {/* Register Link */}
//           <div style={registerTextStyle}>
//             Don't have an account?
//             <span 
//               style={registerLinkStyle}
//               onClick={() => navigate('/candidate-registration')}
//             >
//               Register Now
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* Toast Notification */}
//       {toast.message && (
//         <div style={toastStyle}>
//           {toast.message}
//         </div>
//       )}
//     </div>
//   );
// }

// export default CandidateLogin;



import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api"; // Axios instance

function CandidateLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [toast, setToast] = useState({ message: "", type: "" });
  const navigate = useNavigate();

  const showToast = (message, type) => {
    setToast({ message, type });
    setTimeout(() => setToast({ message: "", type: "" }), 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Clear old data
      localStorage.removeItem("candidate");
      localStorage.removeItem("candidateResults");

      // Send login request
      const res = await api.post("/candidates/login", null, {
        params: { email, password },
      });

      const candidate = res.data.candidate;

      if (!candidate) {
        showToast("❌ Invalid credentials!", "error");
        return;
      }

      // Store candidate info and results
      localStorage.setItem("candidate", JSON.stringify(candidate));
      if (res.data.results) {
        localStorage.setItem("candidateResults", JSON.stringify(res.data.results));
      }

      showToast("✅ Login Successful!", "success");
      navigate("/candidates/welcome");
    } catch (err) {
      console.error(err);
      showToast("❌ Invalid credentials!", "error");
    }
  };

  // Styles
  const pageStyle = {
    minHeight: '100vh',
    background: '#f4f7f8',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    margin: '0',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
  };

  const contentWrapperStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    maxWidth: '1400px',
    width: '100%'
  };

  const cardStyle = {
    background: 'white',
    borderRadius: '20px',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
    padding: '40px',
    width: '100%',
    maxWidth: '420px',
    position: 'relative'
  };

  const backButtonStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    background: 'transparent',
    border:   '2px solid red',
    borderRadius: '8px',
    padding: '10px 18px',
    cursor: 'pointer',
    fontSize: '0.95rem',
    color: '#6b7280',
    marginBottom: '16px',
    transition: 'all 0.2s',
    fontWeight: '500'
  };

  const cardTitleStyle = {
    fontSize: '2rem',
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: '0.5rem',
    marginTop: '0'
  };

  const cardSubtitleStyle = {
    color: '#6b7280',
    marginBottom: '20px',
    fontSize: '1rem'
  };

  const candidateButtonStyle = {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    padding: '12px 20px',
    background: '#4f46e5',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '0.95rem',
    transition: 'all 0.2s',
    marginBottom: '24px'
  };

  const formGroupStyle = {
    marginBottom: '24px'
  };

  const labelStyle = {
    display: 'block',
    color: '#1f2937',
    fontWeight: '600',
    marginBottom: '8px',
    fontSize: '0.95rem'
  };

  const inputContainerStyle = {
    position: 'relative',
    display: 'flex',
    alignItems: 'center'
  };

  const inputIconStyle = {
    position: 'absolute',
    left: '14px',
    color: '#9ca3af',
    width: '18px',
    height: '18px'
  };

  const inputStyle = {
    width: '100%',
    padding: '14px 14px 14px 46px',
    border: '1px solid #d1d5db',
    borderRadius: '10px',
    fontSize: '1rem',
    outline: 'none',
    transition: 'all 0.2s',
    background: 'white',
    color: '#1f2937',
    boxSizing: 'border-box'
  };

  const passwordInputStyle = {
    width: '100%',
    padding: '14px 46px 14px 46px',
    border: '1px solid #d1d5db',
    borderRadius: '10px',
    fontSize: '1rem',
    outline: 'none',
    transition: 'all 0.2s',
    background: 'white',
    color: '#1f2937',
    boxSizing: 'border-box'
  };

  const eyeIconStyle = {
    position: 'absolute',
    right: '14px',
    color: '#9ca3af',
    cursor: 'pointer',
    width: '18px',
    height: '18px'
  };

  const helperTextStyle = {
    fontSize: '0.85rem',
    color: '#6b7280',
    marginTop: '6px'
  };

  const rememberRowStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '28px'
  };

  const checkboxLabelStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    color: '#374151',
    fontSize: '0.9rem',
    cursor: 'pointer'
  };

  const forgotLinkStyle = {
    color: '#4f46e5',
    fontSize: '0.9rem',
    cursor: 'pointer',
    textDecoration: 'none',
    fontWeight: '600',
    border: 'none',
    background: 'transparent',
    padding: '0'
  };

  const signInButtonStyle = {
    width: '100%',
    background: '#4f46e5',
    color: 'white',
    fontWeight: '600',
    padding: '16px',
    borderRadius: '10px',
    border: 'none',
    cursor: 'pointer',
    fontSize: '1rem',
    marginBottom: '20px',
    transition: 'all 0.2s'
  };

  const registerTextStyle = {
    textAlign: 'center',
    color: '#6b7280',
    fontSize: '0.95rem'
  };

  const registerLinkStyle = {
    color: '#4f46e5',
    fontWeight: '600',
    cursor: 'pointer',
    textDecoration: 'none',
    marginLeft: '4px'
  };

  const toastStyle = {
    position: 'fixed',
    top: '20px',
    right: '20px',
    padding: '16px 24px',
    borderRadius: '10px',
    color: 'white',
    fontWeight: '600',
    zIndex: 10000,
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
    background: toast.type === 'success' ? '#10b981' : '#ef4444'
  };

  // SVG Icons as inline components
  const UserIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  );

  const MailIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={inputIconStyle}>
      <rect x="2" y="4" width="20" height="16" rx="2"></rect>
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
    </svg>
  );

  const LockIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={inputIconStyle}>
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
    </svg>
  );

  const EyeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={eyeIconStyle}>
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
      <circle cx="12" cy="12" r="3"></circle>
    </svg>
  );

  const EyeOffIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={eyeIconStyle}>
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
      <line x1="1" y1="1" x2="23" y2="23"></line>
    </svg>
  );

  return (
    <div style={pageStyle}>
      <div style={contentWrapperStyle}>
        <div style={cardStyle}>
          <button 
            style={backButtonStyle}
            onClick={() => navigate('/landing')}
            onMouseOver={(e) => {
              e.currentTarget.style.background = '#f9fafb';
              e.currentTarget.style.borderColor = '#9ca3af';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.borderColor = '#e5e7eb';
            }}
          >
            ← Back
          </button>

          <div>
            <h2 style={cardTitleStyle}>Welcome Back</h2>
            <p style={cardSubtitleStyle}>Sign in to continue to VirtueHire</p>
          </div>

          <button style={candidateButtonStyle}>
            <UserIcon />
            <span>Candidate</span>
          </button>

          <form onSubmit={handleSubmit}>
            <div style={formGroupStyle}>
              <label style={labelStyle}>Email</label>
              <div style={inputContainerStyle}>
                <MailIcon />
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={inputStyle}
                  required
                  onFocus={(e) => e.currentTarget.style.borderColor = '#4f46e5'}
                  onBlur={(e) => e.currentTarget.style.borderColor = '#d1d5db'}
                />
              </div>
              <div style={helperTextStyle}>Use registered email OR 'candidate' for test</div>
            </div>

            <div style={formGroupStyle}>
              <label style={labelStyle}>Password</label>
              <div style={inputContainerStyle}>
                <LockIcon />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={passwordInputStyle}
                  required
                  onFocus={(e) => e.currentTarget.style.borderColor = '#4f46e5'}
                  onBlur={(e) => e.currentTarget.style.borderColor = '#d1d5db'}
                />
                <div onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                </div>
              </div>
              <div style={helperTextStyle}>Use registered password OR 'candidate123' for test</div>
            </div>

            <div style={rememberRowStyle}>
              <label style={checkboxLabelStyle}>
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  style={{ cursor: 'pointer' }}
                />
                <span>Remember me</span>
              </label>
              <button 
                type="button"
                style={forgotLinkStyle}
                onClick={() => navigate('/forgot-password')}
              >
                Forgot Password?
              </button>
            </div>

            <button
              type="submit"
              style={signInButtonStyle}
              onMouseOver={(e) => e.currentTarget.style.background = '#4338ca'}
              onMouseOut={(e) => e.currentTarget.style.background = '#4f46e5'}
            >
              Sign In
            </button>
          </form>

          <div style={registerTextStyle}>
            Don't have an account?
            <span 
              style={registerLinkStyle}
              onClick={() => navigate('/candidate-registration')}
            >
              Register Now
            </span>
          </div>
        </div>
      </div>

      {toast.message && (
        <div style={toastStyle}>
          {toast.message}
        </div>
      )}
    </div>
  );
}

export default CandidateLogin;