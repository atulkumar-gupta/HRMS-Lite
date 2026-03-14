// import React, { useState, useEffect } from 'react';
// import { employeeApi, attendanceApi } from '../services/api';
// import './Dashboard.css';

// const Dashboard = () => {
//   const [stats, setStats] = useState({
//     totalEmployees: 0,
//     totalPresent: 0,
//     totalAbsent: 0,
//     recentAttendance: []
//   });
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     fetchDashboardData();
//   }, []);

//   const fetchDashboardData = async () => {
//     try {
//       setLoading(true);
//       const [employeesRes, attendanceRes] = await Promise.all([
//         employeeApi.getAll(),
//         attendanceApi.getAll()
//       ]);

//       const employees = employeesRes.data;
//       const attendance = attendanceRes.data.attendance || [];
      
//       // Calculate today's attendance
//       const today = new Date().toISOString().split('T')[0];
//       const todayAttendance = attendance.filter(a => a.date === today);

//       const totalPresent = todayAttendance.filter(a => a.status === 'Present').length;
//       const totalAbsent = todayAttendance.filter(a => a.status === 'Absent').length;

//       // Get recent attendance with employee names
//       const recentAttendance = await Promise.all(
//         attendance.slice(0, 5).map(async (record) => {
//           const employee = employees.find(e => e.employeeId === record.employeeId);
//           return {
//             ...record,
//             employeeName: employee ? employee.fullName : 'Unknown',
//             employeeId: record.employeeId
//           };
//         })
//       );

//       setStats({
//         totalEmployees: employees.length,
//         totalPresent,
//         totalAbsent,
//         recentAttendance
//       });
//       setError(null);
//     } catch (err) {
//       setError('Failed to load dashboard data');
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) return <div className="loading-spinner">Loading dashboard...</div>;
//   if (error) return <div className="error-message">{error}</div>;

//   return (
//     <div className="dashboard">
//       <h1 className="page-title">Dashboard</h1>
      
//       <div className="stats-grid">
//         <div className="stat-card">
//           <div className="stat-icon">👥</div>
//           <div className="stat-content">
//             <h3>Total Employees</h3>
//             <p className="stat-value">{stats.totalEmployees}</p>
//           </div>
//         </div>
        
//         <div className="stat-card present">
//           <div className="stat-icon">✅</div>
//           <div className="stat-content">
//             <h3>Present Today</h3>
//             <p className="stat-value">{stats.totalPresent}</p>
//           </div>
//         </div>
        
//         <div className="stat-card absent">
//           <div className="stat-icon">❌</div>
//           <div className="stat-content">
//             <h3>Absent Today</h3>
//             <p className="stat-value">{stats.totalAbsent}</p>
//           </div>
//         </div>
//       </div>

//       <div className="recent-attendance">
//         <h2>Recent Attendance</h2>
//         {stats.recentAttendance.length > 0 ? (
//           <table className="data-table">
//             <thead>
//               <tr>
//                 <th>Employee ID</th>
//                 <th>Employee Name</th>
//                 <th>Date</th>
//                 <th>Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {stats.recentAttendance.map((record, index) => (
//                 <tr key={index}>
//                   <td>{record.employeeId}</td>
//                   <td>{record.employeeName}</td>
//                   <td>{new Date(record.date).toLocaleDateString()}</td>
//                   <td>
//                     <span className={`status-badge ${record.status.toLowerCase()}`}>
//                       {record.status}
//                     </span>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         ) : (
//           <div className="empty-state">
//             <p>No attendance records found</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Dashboard;
// =============================
import React, { useState, useEffect } from 'react';
import { employeeApi, attendanceApi } from '../services/api';
import './Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    totalPresent: 0,
    totalAbsent: 0,
    recentAttendance: []
  });
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      // Dono APIs se ek saath data mangwayein
      const [empRes, attRes] = await Promise.all([
        employeeApi.getAll(),
        attendanceApi.getAll() 
      ]);

      const employees = empRes.data || [];
      
      // ✅ Sabhi attendance records ko handle karein (Array check ke sath)
      const allAttendance = Array.isArray(attRes.data) 
        ? attRes.data 
        : (attRes.data?.attendance || []);
      
      // ✅ Aaj ki date local format (YYYY-MM-DD) mein
      const now = new Date();
      const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

      // 📊 Aaj ki statistics nikalna
      const todayRecords = allAttendance.filter(rec => rec.date === today);
      const presentToday = todayRecords.filter(r => r.status === 'Present').length;
      
      // Absent: Jo present nahi hain aur total staff ka difference
      const absentToday = employees.length - presentToday;

      // 🕒 Latest 5 Records ko Names ke sath map karna
      const recent = allAttendance.slice(0, 5).map(record => {
        const emp = employees.find(e => e.employeeId === record.employeeId);
        return {
          ...record,
          employeeName: emp ? emp.fullName : record.employeeId
        };
      });

      setStats({
        totalEmployees: employees.length,
        totalPresent: presentToday,
        totalAbsent: absentToday < 0 ? 0 : absentToday,
        recentAttendance: recent
      });

    } catch (err) {
      console.error('Dashboard Load Error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
    // Real-time updates ke liye custom event listener
    window.addEventListener('attendance-updated', fetchDashboardData);
    return () => window.removeEventListener('attendance-updated', fetchDashboardData);
  }, []);

  if (loading) return <div className="loading-spinner">Loading Dashboard...</div>;

  return (
    <div className="dashboard">
      <h1 className="page-title">HRMS Dashboard</h1>
      
      <div className="stats-grid">
        {/* Total Employees Card */}
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>Total Employees</h3>
            <p className="stat-value">{stats.totalEmployees}</p>
          </div>
        </div>

        {/* Present Today Card */}
        <div className="stat-card present">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3>Present Today</h3>
            <p className="stat-value">{stats.totalPresent}</p>
          </div>
        </div>

        {/* Absent Today Card */}
        <div className="stat-card absent">
          <div className="stat-icon">❌</div>
          <div className="stat-content">
            <h3>Absent Today</h3>
            <p className="stat-value">{stats.totalAbsent}</p>
          </div>
        </div>
      </div>

      {/* Recent History Table */}
      <div className="recent-attendance">
        <h2>Recent Attendance Records</h2>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Employee Name</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentAttendance.length > 0 ? (
                stats.recentAttendance.map((rec, i) => (
                  <tr key={i}>
                    <td><strong>{rec.employeeName}</strong></td>
                    <td>{rec.date}</td>
                    <td>
                      <span className={`status-badge ${rec.status.toLowerCase()}`}>
                        {rec.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" className="text-center">No recent activity found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="dashboard-actions">
        <button className="btn-primary" onClick={() => window.location.href='/attendance'}>
          Go to Attendance Page
        </button>
      </div>
    </div>
  );
};

export default Dashboard;