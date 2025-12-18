import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import RoleSelect from "./pages/RoleSelect";

import StaffDashboard from "./dashboards/StaffDashboard";
import Students from "./dashboards/Students";
import Attendance from "./dashboards/Attendance";
import TimeTable from "./dashboards/TimeTable";
import LeaveRequest from "./dashboards/LeaveRequest";
import LeaveHistory from "./dashboards/LeaveHistory";
import Profile from "./dashboards/Profile";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/staff-login" element={<Login />} />
        <Route path="/select-role" element={<RoleSelect />} />

        {/* STAFF DASHBOARD */}
        <Route path="/staff/dashboard" element={<StaffDashboard />} />

        <Route path="/staff/students" element={<Students />} />
        <Route path="/staff/attendance" element={<Attendance />} />
        <Route path="/staff/timetable" element={<TimeTable />} />
        <Route path="/staff/leave-request" element={<LeaveRequest />} />
        <Route path="/staff/leave-history" element={<LeaveHistory />} />
        <Route path="/staff/profile" element={<Profile />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
