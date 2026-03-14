// import React, { useState, useEffect } from 'react';
// import { employeeApi, attendanceApi } from '../services/api';
// import toast from 'react-hot-toast';
// import './Attendance.css';

// const Attendance = () => {
//   const [employees, setEmployees] = useState([]);
//   const [attendance, setAttendance] = useState([]);
//   const [selectedEmployee, setSelectedEmployee] = useState('');
//   const [loading, setLoading] = useState(true);
//   const [showMarkForm, setShowMarkForm] = useState(false);
//   const [summary, setSummary] = useState({});
//   const [formData, setFormData] = useState({
//     employeeId: '',
//     date: new Date().toISOString().split('T')[0],
//     status: 'Present'
//   });
//   const [filters, setFilters] = useState({
//     startDate: '',
//     endDate: ''
//   });

//   useEffect(() => {
//     fetchEmployees();
//   }, []);

//   const fetchEmployees = async () => {
//     try {
//       const response = await employeeApi.getAll();
//       setEmployees(response.data);
//       setLoading(false);
//     } catch (error) {
//       console.error('Error fetching employees:', error);
//       toast.error('Failed to load employees');
//       setLoading(false);
//     }
//   };

//   const fetchAttendance = async (employeeId) => {
//     try {
//       setLoading(true);
//       const response = await attendanceApi.getByEmployee(employeeId, filters);
//       setAttendance(response.data.attendance || []);
//       setSummary(response.data.summary || {});
//     } catch (error) {
//       console.error('Error fetching attendance:', error);
//       toast.error('Failed to load attendance');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleEmployeeSelect = (e) => {
//     const employeeId = e.target.value;
//     setSelectedEmployee(employeeId);
//     if (employeeId) {
//       fetchAttendance(employeeId);
//     } else {
//       setAttendance([]);
//       setSummary({});
//     }
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleFilterChange = (e) => {
//     const { name, value } = e.target;
//     setFilters(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     if (!formData.employeeId) {
//       toast.error('Please select an employee');
//       return;
//     }

//     try {
//       await attendanceApi.mark(formData);
//       toast.success('Attendance marked successfully');
//       setShowMarkForm(false);
//       setFormData({
//         employeeId: '',
//         date: new Date().toISOString().split('T')[0],
//         status: 'Present'
//       });
//       if (selectedEmployee) {
//         fetchAttendance(selectedEmployee);
//       }
//     } catch (error) {
//       console.error('Error marking attendance:', error);
//     }
//   };

//   const applyFilters = () => {
//     if (selectedEmployee) {
//       fetchAttendance(selectedEmployee);
//     }
//   };

//   const getEmployeeName = (employeeId) => {
//     const employee = employees.find(e => e.employeeId === employeeId);
//     return employee ? employee.fullName : 'Unknown';
//   };

//   if (loading && !employees.length) return <div className="loading-spinner">Loading...</div>;

//   return (
//     <div className="attendance">
//       <h1 className="page-title">Attendance Management</h1>

//       <div className="attendance-controls">
//         <div className="employee-selector">
//           <select 
//             value={selectedEmployee} 
//             onChange={handleEmployeeSelect}
//             className="select-employee"
//           >
//             <option value="">Select Employee</option>
//             {employees.map(emp => (
//               <option key={emp._id} value={emp.employeeId}>
//                 {emp.fullName} ({emp.employeeId})
//               </option>
//             ))}
//           </select>

//           <button 
//             className="btn-primary"
//             onClick={() => setShowMarkForm(!showMarkForm)}
//           >
//             {showMarkForm ? '✕ Cancel' : '+ Mark Attendance'}
//           </button>
//         </div>

//         {selectedEmployee && (
//           <div className="filter-controls">
//             <input
//               type="date"
//               name="startDate"
//               value={filters.startDate}
//               onChange={handleFilterChange}
//               className="filter-input"
//               placeholder="Start Date"
//             />
//             <input
//               type="date"
//               name="endDate"
//               value={filters.endDate}
//               onChange={handleFilterChange}
//               className="filter-input"
//               placeholder="End Date"
//             />
//             <button 
//               className="btn-filter"
//               onClick={applyFilters}
//             >
//               Apply Filters
//             </button>
//           </div>
//         )}
//       </div>

//       {showMarkForm && (
//         <form className="form-container" onSubmit={handleSubmit}>
//           <h2>Mark Attendance</h2>
          
//           <div className="form-group">
//             <label>Employee *</label>
//             <select
//               name="employeeId"
//               value={formData.employeeId}
//               onChange={handleInputChange}
//               required
//             >
//               <option value="">Select employee</option>
//               {employees.map(emp => (
//                 <option key={emp._id} value={emp.employeeId}>
//                   {emp.fullName} ({emp.employeeId})
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div className="form-group">
//             <label>Date *</label>
//             <input
//               type="date"
//               name="date"
//               value={formData.date}
//               onChange={handleInputChange}
//               required
//             />
//           </div>

//           <div className="form-group">
//             <label>Status *</label>
//             <div className="status-options">
//               <label className="status-option">
//                 <input
//                   type="radio"
//                   name="status"
//                   value="Present"
//                   checked={formData.status === 'Present'}
//                   onChange={handleInputChange}
//                 />
//                 <span className="status-label present">Present</span>
//               </label>
//               <label className="status-option">
//                 <input
//                   type="radio"
//                   name="status"
//                   value="Absent"
//                   checked={formData.status === 'Absent'}
//                   onChange={handleInputChange}
//                 />
//                 <span className="status-label absent">Absent</span>
//               </label>
//             </div>
//           </div>

//           <button type="submit" className="btn-submit">
//             Mark Attendance
//           </button>
//         </form>
//       )}

//       {selectedEmployee && (
//         <>
//           <div className="summary-cards">
//             <div className="summary-card">
//               <h3>Present Days</h3>
//               <p className="summary-value present">{summary.totalPresent || 0}</p>
//             </div>
//             <div className="summary-card">
//               <h3>Absent Days</h3>
//               <p className="summary-value absent">{summary.totalAbsent || 0}</p>
//             </div>
//             <div className="summary-card">
//               <h3>Total Records</h3>
//               <p className="summary-value">{summary.totalRecords || 0}</p>
//             </div>
//           </div>

//           <h2 className="section-title">
//             Attendance Records for {getEmployeeName(selectedEmployee)}
//           </h2>
//         </>
//       )}

//       {selectedEmployee && attendance.length > 0 ? (
//         <table className="data-table">
//           <thead>
//             <tr>
//               <th>Date</th>
//               <th>Status</th>
//             </tr>
//           </thead>
//           <tbody>
//             {attendance.map((record, index) => (
//               <tr key={index}>
//                 <td>{new Date(record.date).toLocaleDateString()}</td>
//                 <td>
//                   <span className={`status-badge ${record.status.toLowerCase()}`}>
//                     {record.status}
//                   </span>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       ) : selectedEmployee ? (
//         <div className="empty-state">
//           <p>No attendance records found for this employee</p>
//         </div>
//       ) : (
//         <div className="empty-state">
//           <p>Select an employee to view attendance records</p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Attendance;
// =================================================================
// import React, { useState, useEffect } from 'react';
// import { employeeApi, attendanceApi } from '../services/api';
// import toast from 'react-hot-toast';
// import './Attendance.css';

// const Attendance = () => {
//   const [employees, setEmployees] = useState([]);
//   const [attendance, setAttendance] = useState([]);
//   const [selectedEmployee, setSelectedEmployee] = useState('');
//   const [loading, setLoading] = useState(true);
//   const [showMarkForm, setShowMarkForm] = useState(false);
//   const [summary, setSummary] = useState({
//     totalPresent: 0,
//     totalAbsent: 0,
//     totalRecords: 0
//   });
//   const [formData, setFormData] = useState({
//     employeeId: '',
//     date: new Date().toISOString().split('T')[0],
//     status: 'Present'
//   });
//   const [filters, setFilters] = useState({
//     startDate: '',
//     endDate: ''
//   });

//   useEffect(() => {
//     fetchEmployees();
//   }, []);

//   const fetchEmployees = async () => {
//     try {
//       const response = await employeeApi.getAll();
//       setEmployees(response.data);
//       setLoading(false);
//     } catch (error) {
//       console.error('Error fetching employees:', error);
//       toast.error('Failed to load employees');
//       setLoading(false);
//     }
//   };

//   // ✅ FIXED: fetchAttendance function with current filters
//   const fetchAttendance = async (employeeId, currentFilters) => {
//     try {
//       setLoading(true);
//       // Use provided filters or state filters
//       const filtersToUse = currentFilters || filters;
      
//       console.log('Fetching with filters:', filtersToUse); // Debug
      
//       const response = await attendanceApi.getByEmployee(employeeId, filtersToUse);
      
//       const attendanceData = response.data?.attendance || [];
//       const summaryData = response.data?.summary || {
//         totalPresent: 0,
//         totalAbsent: 0,
//         totalRecords: 0
//       };
      
//       setAttendance(attendanceData);
//       setSummary(summaryData);
      
//       console.log('Attendance data:', attendanceData); // Debug
      
//     } catch (error) {
//       console.error('Error fetching attendance:', error);
//       toast.error('Failed to load attendance');
//       setAttendance([]);
//       setSummary({
//         totalPresent: 0,
//         totalAbsent: 0,
//         totalRecords: 0
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleEmployeeSelect = (e) => {
//     const employeeId = e.target.value;
//     setSelectedEmployee(employeeId);
//     if (employeeId) {
//       // Reset filters when selecting new employee
//       setFilters({ startDate: '', endDate: '' });
//       fetchAttendance(employeeId, { startDate: '', endDate: '' });
//     } else {
//       setAttendance([]);
//       setSummary({
//         totalPresent: 0,
//         totalAbsent: 0,
//         totalRecords: 0
//       });
//     }
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleFilterChange = (e) => {
//     const { name, value } = e.target;
//     setFilters(prev => {
//       const newFilters = {
//         ...prev,
//         [name]: value
//       };
//       console.log('Filters updated:', newFilters); // Debug
//       return newFilters;
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     if (!formData.employeeId) {
//       toast.error('Please select an employee');
//       return;
//     }

//     try {
//       await attendanceApi.mark(formData);
//       toast.success('Attendance marked successfully');
//       setShowMarkForm(false);
//       setFormData({
//         employeeId: '',
//         date: new Date().toISOString().split('T')[0],
//         status: 'Present'
//       });
//       if (selectedEmployee) {
//         // Refresh attendance with current filters
//         fetchAttendance(selectedEmployee, filters);
//       }
//     } catch (error) {
//       console.error('Error marking attendance:', error);
//     }
//   };

//   // ✅ FIXED: Apply Filters function with proper state
//   const applyFilters = () => {
//     if (selectedEmployee) {
//       console.log('Applying filters:', filters); // Debug
//       // Pass current filters directly to fetchAttendance
//       fetchAttendance(selectedEmployee, filters);
//       toast.success('Filters applied');
//     } else {
//       toast.error('Please select an employee first');
//     }
//   };

//   const getEmployeeName = (employeeId) => {
//     const employee = employees.find(e => e.employeeId === employeeId);
//     return employee ? employee.fullName : 'Unknown';
//   };

//   const formatDate = (dateString) => {
//     try {
//       const date = new Date(dateString);
//       return date.toLocaleDateString('en-IN', {
//         day: '2-digit',
//         month: '2-digit',
//         year: 'numeric'
//       });
//     } catch (e) {
//       return dateString;
//     }
//   };

//   if (loading && !employees.length) return <div className="loading-spinner">Loading...</div>;

//   return (
//     <div className="attendance">
//       <h1 className="page-title">Attendance Management</h1>

//       <div className="attendance-controls">
//         <div className="employee-selector">
//           <select 
//             value={selectedEmployee} 
//             onChange={handleEmployeeSelect}
//             className="select-employee"
//           >
//             <option value="">Select Employee</option>
//             {employees.map(emp => (
//               <option key={emp._id} value={emp.employeeId}>
//                 {emp.fullName} ({emp.employeeId})
//               </option>
//             ))}
//           </select>

//           <button 
//             className="btn-primary"
//             onClick={() => setShowMarkForm(!showMarkForm)}
//           >
//             {showMarkForm ? '✕ Cancel' : '+ Mark Attendance'}
//           </button>
//         </div>

//         {selectedEmployee && (
//           <div className="filter-controls">
//             <input
//               type="date"
//               name="startDate"
//               value={filters.startDate}
//               onChange={handleFilterChange}
//               className="filter-input"
//               placeholder="Start Date"
//             />
//             <input
//               type="date"
//               name="endDate"
//               value={filters.endDate}
//               onChange={handleFilterChange}
//               className="filter-input"
//               placeholder="End Date"
//             />
//             <button 
//               className="btn-filter"
//               onClick={applyFilters}
//             >
//               Apply Filters
//             </button>
//           </div>
//         )}
//       </div>

//       {showMarkForm && (
//         <form className="form-container" onSubmit={handleSubmit}>
//           <h2>Mark Attendance</h2>
          
//           <div className="form-group">
//             <label>Employee *</label>
//             <select
//               name="employeeId"
//               value={formData.employeeId}
//               onChange={handleInputChange}
//               required
//             >
//               <option value="">Select employee</option>
//               {employees.map(emp => (
//                 <option key={emp._id} value={emp.employeeId}>
//                   {emp.fullName} ({emp.employeeId})
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div className="form-group">
//             <label>Date *</label>
//             <input
//               type="date"
//               name="date"
//               value={formData.date}
//               onChange={handleInputChange}
//               required
//             />
//           </div>

//           <div className="form-group">
//             <label>Status *</label>
//             <div className="status-options">
//               <label className="status-option">
//                 <input
//                   type="radio"
//                   name="status"
//                   value="Present"
//                   checked={formData.status === 'Present'}
//                   onChange={handleInputChange}
//                 />
//                 <span className="status-label present">Present</span>
//               </label>
//               <label className="status-option">
//                 <input
//                   type="radio"
//                   name="status"
//                   value="Absent"
//                   checked={formData.status === 'Absent'}
//                   onChange={handleInputChange}
//                 />
//                 <span className="status-label absent">Absent</span>
//               </label>
//             </div>
//           </div>

//           <button type="submit" className="btn-submit">
//             Mark Attendance
//           </button>
//         </form>
//       )}

//       {selectedEmployee && (
//         <>
//           <div className="summary-cards">
//             <div className="summary-card">
//               <h3>Present Days</h3>
//               <p className="summary-value present">{summary.totalPresent || 0}</p>
//             </div>
//             <div className="summary-card">
//               <h3>Absent Days</h3>
//               <p className="summary-value absent">{summary.totalAbsent || 0}</p>
//             </div>
//             <div className="summary-card">
//               <h3>Total Records</h3>
//               <p className="summary-value">{summary.totalRecords || 0}</p>
//             </div>
//           </div>

//           <h2 className="section-title">
//             Attendance Records for {getEmployeeName(selectedEmployee)}
//           </h2>
//         </>
//       )}

//       {selectedEmployee && attendance.length > 0 ? (
//         <table className="data-table">
//           <thead>
//             <tr>
//               <th>Date</th>
//               <th>Status</th>
//             </tr>
//           </thead>
//           <tbody>
//             {attendance.map((record, index) => (
//               <tr key={index}>
//                 <td>{formatDate(record.date)}</td>
//                 <td>
//                   <span className={`status-badge ${record.status?.toLowerCase() || ''}`}>
//                     {record.status || 'Unknown'}
//                   </span>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       ) : selectedEmployee ? (
//         <div className="empty-state">
//           <p>No attendance records found for this employee</p>
//         </div>
//       ) : (
//         <div className="empty-state">
//           <p>Select an employee to view attendance records</p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Attendance;
// ===================================

// ============================
// ... existing imports ...
// import React, { useState, useEffect } from 'react';
// import { employeeApi, attendanceApi } from '../services/api';
// import toast from 'react-hot-toast';
// import './Attendance.css';

// const Attendance = () => {
//   const [employees, setEmployees] = useState([]);
//   const [attendance, setAttendance] = useState([]);
//   const [selectedEmployee, setSelectedEmployee] = useState('');
//   const [loading, setLoading] = useState(true);
//   const [showMarkForm, setShowMarkForm] = useState(false);
//   const [summary, setSummary] = useState({
//     totalPresent: 0,
//     totalAbsent: 0,
//     totalRecords: 0
//   });
//   const [formData, setFormData] = useState({
//     employeeId: '',
//     date: new Date().toISOString().split('T')[0],
//     status: 'Present'
//   });
//   const [filters, setFilters] = useState({
//     startDate: '',
//     endDate: ''
//   });

//   useEffect(() => {
//     fetchEmployees();
//   }, []);

//   const fetchEmployees = async () => {
//     try {
//       const response = await employeeApi.getAll();
//       setEmployees(response.data);
//       setLoading(false);
//     } catch (error) {
//       console.error('Error fetching employees:', error);
//       toast.error('Failed to load employees');
//       setLoading(false);
//     }
//   };

//   const fetchAttendance = async (employeeId, currentFilters) => {
//     try {
//       setLoading(true);
//       const filtersToUse = currentFilters || filters;
//       const response = await attendanceApi.getByEmployee(employeeId, filtersToUse);
      
//       const attendanceData = response.data?.attendance || [];
//       const summaryData = response.data?.summary || {
//         totalPresent: 0,
//         totalAbsent: 0,
//         totalRecords: 0
//       };
      
//       setAttendance(attendanceData);
//       setSummary(summaryData);
//     } catch (error) {
//       console.error('Error fetching attendance:', error);
//       toast.error('Failed to load attendance');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleEmployeeSelect = (e) => {
//     const employeeId = e.target.value;
//     setSelectedEmployee(employeeId);
//     if (employeeId) {
//       setFilters({ startDate: '', endDate: '' });
//       fetchAttendance(employeeId, { startDate: '', endDate: '' });
//     } else {
//       setAttendance([]);
//       setSummary({ totalPresent: 0, totalAbsent: 0, totalRecords: 0 });
//     }
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleFilterChange = (e) => {
//     const { name, value } = e.target;
//     setFilters(prev => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!formData.employeeId) {
//       toast.error('Please select an employee');
//       return;
//     }
//     try {
//       await attendanceApi.mark(formData);
//       toast.success('Attendance marked successfully');
//       setShowMarkForm(false);
//       setFormData({
//         employeeId: '',
//         date: new Date().toISOString().split('T')[0],
//         status: 'Present'
//       });
//       if (selectedEmployee) {
//         fetchAttendance(selectedEmployee, filters);
//       }
//     } catch (error) {
//       console.error('Error marking attendance:', error);
//     }
//   };

//   const applyFilters = () => {
//     if (selectedEmployee) {
//       fetchAttendance(selectedEmployee, filters);
//       toast.success('Filters applied');
//     } else {
//       toast.error('Please select an employee first');
//     }
//   };

//   const getEmployeeName = (employeeId) => {
//     const employee = employees.find(e => e.employeeId === employeeId);
//     return employee ? employee.fullName : 'Unknown';
//   };

//   const formatDate = (dateString) => {
//     try {
//       const date = new Date(dateString);
//       return date.toLocaleDateString('en-IN', {
//         day: '2-digit', month: '2-digit', year: 'numeric'
//       });
//     } catch (e) {
//       return dateString;
//     }
//   };

//   if (loading && !employees.length) return <div className="loading-spinner">Loading...</div>;

//   return (
//     <div className="attendance">
//       <h1 className="page-title">Attendance Management</h1>
//       <div className="attendance-controls">
//         <div className="employee-selector">
//           <select value={selectedEmployee} onChange={handleEmployeeSelect} className="select-employee">
//             <option value="">Select Employee</option>
//             {employees.map(emp => (
//               <option key={emp._id} value={emp.employeeId}>
//                 {emp.fullName} ({emp.employeeId})
//               </option>
//             ))}
//           </select>
//           <button className="btn-primary" onClick={() => setShowMarkForm(!showMarkForm)}>
//             {showMarkForm ? '✕ Cancel' : '+ Mark Attendance'}
//           </button>
//         </div>
//         {selectedEmployee && (
//           <div className="filter-controls">
//             <input type="date" name="startDate" value={filters.startDate} onChange={handleFilterChange} className="filter-input" />
//             <input type="date" name="endDate" value={filters.endDate} onChange={handleFilterChange} className="filter-input" />
//             <button className="btn-filter" onClick={applyFilters}>Apply Filters</button>
//           </div>
//         )}
//       </div>

//       {showMarkForm && (
//         <form className="form-container" onSubmit={handleSubmit}>
//           <h2>Mark Attendance</h2>
//           <div className="form-group">
//             <label>Employee *</label>
//             <select name="employeeId" value={formData.employeeId} onChange={handleInputChange} required>
//               <option value="">Select employee</option>
//               {employees.map(emp => (
//                 <option key={emp._id} value={emp.employeeId}>{emp.fullName}</option>
//               ))}
//             </select>
//           </div>
//           <div className="form-group">
//             <label>Date *</label>
//             <input type="date" name="date" value={formData.date} onChange={handleInputChange} required />
//           </div>
//           <div className="form-group">
//             <label>Status *</label>
//             <div className="status-options">
//               <label><input type="radio" name="status" value="Present" checked={formData.status === 'Present'} onChange={handleInputChange} /> Present</label>
//               <label><input type="radio" name="status" value="Absent" checked={formData.status === 'Absent'} onChange={handleInputChange} /> Absent</label>
//             </div>
//           </div>
//           <button type="submit" className="btn-submit">Mark Attendance</button>
//         </form>
//       )}

//       {selectedEmployee && (
//         <>
//           <div className="summary-cards">
//             <div className="summary-card"><h3>Present</h3><p className="summary-value present">{summary.totalPresent}</p></div>
//             <div className="summary-card"><h3>Absent</h3><p className="summary-value absent">{summary.totalAbsent}</p></div>
//             <div className="summary-card"><h3>Total</h3><p className="summary-value">{summary.totalRecords}</p></div>
//           </div>
//           <h2 className="section-title">Records for {getEmployeeName(selectedEmployee)}</h2>
//           <table className="data-table">
//             <thead><tr><th>Date</th><th>Status</th></tr></thead>
//             <tbody>
//               {attendance.map((record, index) => (
//                 <tr key={index}>
//                   <td>{formatDate(record.date)}</td>
//                   <td><span className={`status-badge ${record.status?.toLowerCase()}`}>{record.status}</span></td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </>
//       )}
//     </div>
//   );
// };

// export default Attendance;
import React, { useState, useEffect } from 'react';
import { employeeApi, attendanceApi } from '../services/api';
import toast from 'react-hot-toast';
import './Attendance.css';

const Attendance = () => {
  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [loading, setLoading] = useState(true);
  const [showMarkForm, setShowMarkForm] = useState(false);
  const [summary, setSummary] = useState({
    totalPresent: 0,
    totalAbsent: 0,
    totalRecords: 0
  });
  const [formData, setFormData] = useState({
    employeeId: '',
    date: new Date().toISOString().split('T')[0],
    status: 'Present'
  });
  const [filters, setFilters] = useState({
    startDate: '',
    endDate: ''
  });

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const response = await employeeApi.getAll();
      setEmployees(response.data);
      setLoading(false);
    } catch (error) {
      toast.error('Failed to load employees');
      setLoading(false);
    }
  };

  // ✅ Main fetch function jo summary cards update karega
  const fetchAttendance = async (employeeId, currentFilters) => {
    try {
      setLoading(true);
      const response = await attendanceApi.getByEmployee(employeeId, currentFilters || filters);
      
      // Backend response se data aur summary cards update karna
      const attendanceData = response.data?.attendance || [];
      const summaryData = response.data?.summary || { totalPresent: 0, totalAbsent: 0, totalRecords: 0 };
      
      setAttendance(attendanceData);
      setSummary(summaryData); // Isse cards 0 se update ho jayenge

      if (attendanceData.length === 0 && (currentFilters?.startDate || filters.startDate)) {
        toast.error("Is date range mein koi record nahi mila");
      }
    } catch (error) {
      console.error('Fetch Error:', error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Updated Save Attendance Logic
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.employeeId) {
      toast.error('Please select an employee');
      return;
    }
    try {
      await attendanceApi.mark(formData);
      toast.success('Attendance saved!');
      setShowMarkForm(false);
      
      // UI Refresh: Niche ke cards aur table update karne ke liye
      if (selectedEmployee === formData.employeeId) {
        fetchAttendance(selectedEmployee, filters);
      } else {
        setSelectedEmployee(formData.employeeId);
        fetchAttendance(formData.employeeId, { startDate: '', endDate: '' });
      }

      // Form reset karna
      setFormData({
        employeeId: '',
        date: new Date().toISOString().split('T')[0],
        status: 'Present'
      });
    } catch (error) {
      // Duplicate error (E11000) interceptor handle kar lega
      console.error('Error marking attendance:', error);
    }
  };

  // ✅ Updated Apply Filters Logic
  const applyFilters = () => {
    if (!selectedEmployee) {
      toast.error("Please select an employee first");
      return;
    }
    fetchAttendance(selectedEmployee, filters);
    toast.success('Filters applied');
  };

  const handleEmployeeSelect = (e) => {
    const employeeId = e.target.value;
    setSelectedEmployee(employeeId);
    if (employeeId) {
      setFilters({ startDate: '', endDate: '' });
      fetchAttendance(employeeId, { startDate: '', endDate: '' });
    } else {
      setAttendance([]);
      setSummary({ totalPresent: 0, totalAbsent: 0, totalRecords: 0 });
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const getEmployeeName = (employeeId) => {
    const employee = employees.find(e => e.employeeId === employeeId);
    return employee ? employee.fullName : 'Unknown';
  };

  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-IN', {
        day: '2-digit', month: '2-digit', year: 'numeric'
      });
    } catch (e) {
      return dateString;
    }
  };

  if (loading && !employees.length) return <div className="loading-spinner">Loading...</div>;

  return (
    <div className="attendance">
      <h1 className="page-title">Attendance Management</h1>
      
      <div className="attendance-controls">
        <div className="employee-selector">
          <select value={selectedEmployee} onChange={handleEmployeeSelect} className="select-employee">
            <option value="">Select Employee to View History</option>
            {employees.map(emp => (
              <option key={emp._id} value={emp.employeeId}>
                {emp.fullName} ({emp.employeeId})
              </option>
            ))}
          </select>
          <button className="btn-primary" onClick={() => setShowMarkForm(!showMarkForm)}>
            {showMarkForm ? '✕ Cancel' : '+ Mark Attendance'}
          </button>
        </div>

        {selectedEmployee && (
          <div className="filter-controls">
            <input type="date" name="startDate" value={filters.startDate} onChange={handleFilterChange} className="filter-input" />
            <input type="date" name="endDate" value={filters.endDate} onChange={handleFilterChange} className="filter-input" />
            <button className="btn-filter" onClick={applyFilters}>Apply Filters</button>
          </div>
        )}
      </div>

      {showMarkForm && (
        <form className="form-container" onSubmit={handleSubmit}>
          <h2>Mark New Attendance</h2>
          <div className="form-group">
            <label>Employee *</label>
            <select name="employeeId" value={formData.employeeId} onChange={handleInputChange} required>
              <option value="">Choose employee...</option>
              {employees.map(emp => (
                <option key={emp._id} value={emp.employeeId}>{emp.fullName}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Date *</label>
            <input type="date" name="date" value={formData.date} onChange={handleInputChange} required />
          </div>
          <div className="form-group">
            <label>Status *</label>
            <div className="status-options">
              <label><input type="radio" name="status" value="Present" checked={formData.status === 'Present'} onChange={handleInputChange} /> Present</label>
              <label><input type="radio" name="status" value="Absent" checked={formData.status === 'Absent'} onChange={handleInputChange} /> Absent</label>
            </div>
          </div>
          <button type="submit" className="btn-submit">Save Attendance</button>
        </form>
      )}

      {selectedEmployee && (
        <>
          <div className="summary-cards">
            <div className="summary-card"><h3>Present</h3><p className="summary-value present">{summary.totalPresent}</p></div>
            <div className="summary-card"><h3>Absent</h3><p className="summary-value absent">{summary.totalAbsent}</p></div>
            <div className="summary-card"><h3>Total</h3><p className="summary-value">{summary.totalRecords}</p></div>
          </div>

          <h2 className="section-title">Attendance History: {getEmployeeName(selectedEmployee)}</h2>
          
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {attendance.length > 0 ? (
                attendance.map((record, index) => (
                  <tr key={index}>
                    <td>{formatDate(record.date)}</td>
                    <td>
                      <span className={`status-badge ${record.status?.toLowerCase()}`}>
                        {record.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="2" className="text-center">No records found</td></tr>
              )}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
};

export default Attendance;