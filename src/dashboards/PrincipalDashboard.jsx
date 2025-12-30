// import { useState, useEffect, useRef } from 'react';
// import PrincipalSidebar from "../components/PrincipalSidebar";
// import Header from "../components/Header";
// import Footer from "../components/Footer";
// import { FaEye, FaSearch, FaBell, FaUserGraduate, FaChalkboardTeacher, FaCalendarTimes, FaUserInjured, FaCalendarCheck } from "react-icons/fa";

// const PrincipalDashboard = () => {
//   // Live time and date state
//   const [currentTime, setCurrentTime] = useState(new Date());
//   const [selectedStudent, setSelectedStudent] = useState(null);
//   const [selectedTeacher, setSelectedTeacher] = useState(null);
//   const [searchQuery, setSearchQuery] = useState('');
  
//   // Refs for auto-scroll
//   const studentScrollRef = useRef(null);
//   const teacherScrollRef = useRef(null);
//   const studentIntervalRef = useRef(null);
//   const teacherIntervalRef = useRef(null);

//   // Update time every second
//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrentTime(new Date());
//     }, 1000);

//     return () => clearInterval(timer);
//   }, []);

//   // Auto-scroll functionality
//   useEffect(() => {
//     // Start auto-scroll for students
//     studentIntervalRef.current = setInterval(() => {
//       if (studentScrollRef.current && !selectedStudent) {
//         studentScrollRef.current.scrollTop += 1;
//         if (studentScrollRef.current.scrollTop >= studentScrollRef.current.scrollHeight - studentScrollRef.current.clientHeight) {
//           studentScrollRef.current.scrollTop = 0;
//         }
//       }
//     }, 50);

//     // Start auto-scroll for teachers
//     teacherIntervalRef.current = setInterval(() => {
//       if (teacherScrollRef.current && !selectedTeacher) {
//         teacherScrollRef.current.scrollTop += 1;
//         if (teacherScrollRef.current.scrollTop >= teacherScrollRef.current.scrollHeight - teacherScrollRef.current.clientHeight) {
//           teacherScrollRef.current.scrollTop = 0;
//         }
//       }
//     }, 50);

//     return () => {
//       clearInterval(studentIntervalRef.current);
//       clearInterval(teacherIntervalRef.current);
//     };
//   }, [selectedStudent, selectedTeacher]);

//   // Stop scrolling when hovering
//   const handleStudentMouseEnter = () => {
//     clearInterval(studentIntervalRef.current);
//   };

//   const handleStudentMouseLeave = () => {
//     if (!selectedStudent) {
//       studentIntervalRef.current = setInterval(() => {
//         if (studentScrollRef.current) {
//           studentScrollRef.current.scrollTop += 1;
//           if (studentScrollRef.current.scrollTop >= studentScrollRef.current.scrollHeight - studentScrollRef.current.clientHeight) {
//             studentScrollRef.current.scrollTop = 0;
//           }
//         }
//       }, 50);
//     }
//   };

//   const handleTeacherMouseEnter = () => {
//     clearInterval(teacherIntervalRef.current);
//   };

//   const handleTeacherMouseLeave = () => {
//     if (!selectedTeacher) {
//       teacherIntervalRef.current = setInterval(() => {
//         if (teacherScrollRef.current) {
//           teacherScrollRef.current.scrollTop += 1;
//           if (teacherScrollRef.current.scrollTop >= teacherScrollRef.current.scrollHeight - teacherScrollRef.current.clientHeight) {
//             teacherScrollRef.current.scrollTop = 0;
//           }
//         }
//       }, 50);
//     }
//   };

//   // Format time to 12-hour format with AM/PM
//   const formatTime = (date) => {
//     return date.toLocaleTimeString('en-US', {
//       hour: '2-digit',
//       minute: '2-digit',
//       second: '2-digit',
//       hour12: true
//     });
//   };

//   // Format date with weekday
//   const formatDate = (date) => {
//     return date.toLocaleDateString('en-US', {
//       weekday: 'long',
//       year: 'numeric',
//       month: 'long',
//       day: 'numeric'
//     });
//   };

//   // Format short date
//   const formatShortDate = (date) => {
//     return date.toLocaleDateString('en-US', {
//       month: 'short',
//       day: 'numeric'
//     });
//   };

//   // Get day of week
//   const getDayOfWeek = (date) => {
//     return date.toLocaleDateString('en-US', { weekday: 'long' });
//   };

//   // Get greeting based on time of day
//   const getGreeting = () => {
//     const hour = currentTime.getHours();
//     if (hour < 12) return "Good Morning";
//     if (hour < 18) return "Good Afternoon";
//     return "Good Evening";
//   };

//   // Student data
//   const studentStats = {
//     total: 1250,
//     present: 1150,
//     sick: 35,
//     leave: 25,
//     absent: 40,
//     attendance: 92
//   };

//   // Teacher data
//   const teacherStats = {
//     total: 78,
//     present: 70,
//     absent: 5,
//     leave: 3,
//     attendance: 89.7
//   };

//   // Absent/Sick/Leave Students
//   const absentStudents = [
//     {
//       id: "STU001",
//       name: "Sasha Reddy",
//       class: "12",
//       section: "A",
//       rollNo: "042",
//       father: "Ramesh Reddy",
//       mother: "Sita Reddy",
//       phone: "987645216",
//       emergency: "9988776655",
//       address: "Hyderabad, Telangana",
//       status: "absent",
//       profilePhoto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sasha",
//     },
//     {
//       id: "STU002",
//       name: "Rajesh Kumar",
//       class: "11",
//       section: "C",
//       rollNo: "015",
//       father: "Mahesh Kumar",
//       mother: "Lakshmi Kumar",
//       phone: "987645214",
//       emergency: "9876501234",
//       address: "Warangal, Telangana",
//       status: "sick",
//       profilePhoto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh",
//     },
//     {
//       id: "STU003",
//       name: "Priya Sharma",
//       class: "10",
//       section: "B",
//       rollNo: "028",
//       father: "Amit Sharma",
//       mother: "Neha Sharma",
//       phone: "9876543212",
//       emergency: "9876543213",
//       address: "Mumbai, Maharashtra",
//       status: "leave",
//       profilePhoto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya",
//     },
//     {
//       id: "STU004",
//       name: "Arun Patel",
//       class: "9",
//       section: "A",
//       rollNo: "033",
//       father: "Ramesh Patel",
//       mother: "Sunita Patel",
//       phone: "9876543214",
//       emergency: "9876543215",
//       address: "Ahmedabad, Gujarat",
//       status: "absent",
//       profilePhoto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Arun",
//     },
//     {
//       id: "STU005",
//       name: "Sneha Verma",
//       class: "12",
//       section: "C",
//       rollNo: "019",
//       father: "Vikram Verma",
//       mother: "Anita Verma",
//       phone: "9876543216",
//       emergency: "9876543217",
//       address: "Delhi, NCR",
//       status: "sick",
//       profilePhoto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sneha",
//     },
//     {
//       id: "STU006",
//       name: "Vikram Singh",
//       class: "11",
//       section: "B",
//       rollNo: "056",
//       father: "Raj Singh",
//       mother: "Kavita Singh",
//       phone: "9876543218",
//       emergency: "9876543219",
//       address: "Jaipur, Rajasthan",
//       status: "leave",
//       profilePhoto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram",
//     },
//   ];

//   // Teachers on Leave
//   const teachersOnLeave = [
//     {
//       id: "TCH001",
//       teacherId: "MATH007",
//       name: "Ravi Shankar",
//       subject: "Mathematics",
//       classes: "10A, 11B, 12C",
//       reason: "Medical",
//       phone: "9000012345",
//       emergency: "9000099999",
//       profilePhoto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ravi",
//     },
//     {
//       id: "TCH002",
//       teacherId: "PHY002",
//       name: "Anita Rao",
//       subject: "Physics",
//       classes: "12A, 11C",
//       reason: "Personal",
//       phone: "9000098765",
//       emergency: "9000088888",
//       profilePhoto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Anita",
//     },
//     {
//       id: "TCH003",
//       teacherId: "ENG003",
//       name: "Priya Menon",
//       subject: "English",
//       classes: "9A, 10B, 11A",
//       reason: "Conference",
//       phone: "9000076543",
//       emergency: "9000066666",
//       profilePhoto: "https://api.dicebear.com/7.x/avataaars/svg?seed=PriyaM",
//     },
//     {
//       id: "TCH004",
//       teacherId: "CHEM004",
//       name: "Karthik Iyer",
//       subject: "Chemistry",
//       classes: "11B, 12A",
//       reason: "Medical",
//       phone: "9000054321",
//       emergency: "9000044444",
//       profilePhoto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Karthik",
//     },
//     {
//       id: "TCH005",
//       teacherId: "BIO005",
//       name: "Sunita Gupta",
//       subject: "Biology",
//       classes: "10C, 11A, 12B",
//       reason: "Personal",
//       phone: "9000033333",
//       emergency: "9000022222",
//       profilePhoto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sunita",
//     },
//   ];

//   // Flash News
//   const flashNews = [
//     "Mid-term exams start from 20th Sept",
//     "Parent-teacher meeting on Friday"
//   ];

//   // Get status color
//   const getStatusColor = (status) => {
//     switch (status) {
//       case 'absent': return 'bg-red-100 text-red-800';
//       case 'sick': return 'bg-yellow-100 text-yellow-800';
//       case 'leave': return 'bg-blue-100 text-blue-800';
//       default: return 'bg-gray-100 text-gray-800';
//     }
//   };

//   // Get status icon
//   const getStatusIcon = (status) => {
//     switch (status) {
//       case 'absent': return <FaUserInjured className="text-red-600" />;
//       case 'sick': return <FaUserInjured className="text-yellow-600" />;
//       case 'leave': return <FaCalendarTimes className="text-blue-600" />;
//       default: return null;
//     }
//   };

//   // Handle search
//   const handleSearch = (e) => {
//     e.preventDefault();
//     if (searchQuery.trim()) {
//       // Search in students
//       const foundStudent = absentStudents.find(student => 
//         student.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
//         student.rollNo.includes(searchQuery) ||
//         student.name.toLowerCase().includes(searchQuery.toLowerCase())
//       );
      
//       if (foundStudent) {
//         setSelectedStudent(foundStudent);
//         return;
//       }

//       // Search in teachers
//       const foundTeacher = teachersOnLeave.find(teacher =>
//         teacher.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
//         teacher.teacherId.toLowerCase().includes(searchQuery.toLowerCase()) ||
//         teacher.name.toLowerCase().includes(searchQuery.toLowerCase())
//       );

//       if (foundTeacher) {
//         setSelectedTeacher(foundTeacher);
//       }
//     }
//   };

//   return (
//     <div className="flex min-h-screen">

//       {/* SIDEBAR */}
//       <div className="w-64 bg-blue-900 text-white">
//         <PrincipalSidebar />
//       </div>

//       {/* MAIN AREA */}
//       <div className="flex flex-col flex-1">

//         {/* HEADER */}
//         <Header />

//         {/* CONTENT */}
//         <main className="flex-1 p-6 bg-gray-100 overflow-y-auto">

//           {/* PAGE HEADER WITH LIVE TIME AND SEARCH */}
//           <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
//             <div>
//               <h1 className="text-2xl font-bold text-gray-800">Principal Dashboard</h1>
//               <p className="text-gray-600 mt-1">{getGreeting()}, Principal</p>
//             </div>
            
//             <div className="flex flex-col md:flex-row gap-4 mt-4 md:mt-0">
//               {/* SEARCH BAR - Right side, smaller */}
//               <div className="md:w-64">
//                 <form onSubmit={handleSearch} className="relative">
//                   <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                     <FaSearch className="h-4 w-4 text-gray-400" />
//                   </div>
//                   <input
//                     type="text"
//                     value={searchQuery}
//                     onChange={(e) => setSearchQuery(e.target.value)}
//                     placeholder="Search ID, Name..."
//                     className="block w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition text-sm"
//                   />
//                 </form>
//               </div>
              
//               {/* LIVE TIME WIDGET */}
//               <div className="bg-white p-3 rounded-lg shadow border border-gray-200 hover:shadow-md transition-shadow duration-300">
//                 <div className="flex items-center space-x-3">
//                   <div className="text-center">
//                     <div className="text-xs text-gray-500">Today</div>
//                     <div className="text-sm font-bold text-blue-600">{formatShortDate(currentTime)}</div>
//                   </div>
                  
//                   <div className="h-8 w-px bg-gray-200"></div>
                  
//                   <div className="text-center">
//                     <div className="text-xs text-gray-500">Live Time</div>
//                     <div className="text-base font-bold text-gray-800 tracking-wider">
//                       {formatTime(currentTime)}
//                     </div>
//                     <div className="text-xs text-green-600 font-medium mt-0.5 animate-pulse">
//                       ● Live
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* FLASH NEWS WITH DATE */}
//           <div className="bg-yellow-100 border-l-4 border-yellow-500 p-4 rounded mb-6 hover:bg-yellow-200 transition-colors duration-200 cursor-pointer">
//             <div className="flex justify-between items-start">
//               <div>
//                 <h2 className="font-semibold text-yellow-800 flex items-center">
//                   <FaBell className="mr-2" /> Flash News - {formatShortDate(currentTime)}
//                 </h2>
//                 <div className="text-sm text-yellow-700 mt-1">
//                   {flashNews.map((news, index) => (
//                     <div key={index} className="flex items-start gap-2">
//                       <span className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></span>
//                       <span>{news}</span>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//               <div className="text-xs text-yellow-700 bg-yellow-200 px-2 py-1 rounded">
//                 Updated Now
//               </div>
//             </div>
//           </div>

//           {/* STUDENTS OVERVIEW CARDS */}
//           <div className="mb-8">
//             <div className="flex items-center gap-3 mb-4">
//               <div className="p-2 bg-blue-100 rounded-lg">
//                 <FaUserGraduate className="text-xl text-blue-600" />
//               </div>
//               <h2 className="text-xl font-bold text-gray-800">Students Overview</h2>
//             </div>
            
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-6">
//               <div className="bg-white p-5 rounded shadow border-l-4 border-blue-500 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer">
//                 <div className="flex justify-between items-start">
//                   <p className="text-sm text-gray-500">Total Students</p>
//                   <span className="text-xs text-gray-400">As of {formatTime(currentTime)}</span>
//                 </div>
//                 <h3 className="text-3xl font-bold mt-1">{studentStats.total}</h3>
//                 <div className="mt-2 text-xs text-gray-400">
//                   Across all classes
//                 </div>
//               </div>

//               <div className="bg-white p-5 rounded shadow border-l-4 border-green-500 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer">
//                 <div className="flex justify-between items-start">
//                   <p className="text-sm text-gray-500">Present Today</p>
//                   <span className="text-xs text-gray-400">Updated Now</span>
//                 </div>
//                 <h3 className="text-3xl font-bold mt-1 text-green-600">{studentStats.present}</h3>
//                 <div className="mt-2 text-xs text-gray-400">
//                   Students attended today
//                 </div>
//               </div>

//               <div className="bg-white p-5 rounded shadow border-l-4 border-yellow-500 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer">
//                 <div className="flex justify-between items-start">
//                   <p className="text-sm text-gray-500">Sick</p>
//                   <span className="text-xs text-gray-400">Medical leave</span>
//                 </div>
//                 <h3 className="text-3xl font-bold mt-1 text-yellow-600">{studentStats.sick}</h3>
//                 <div className="mt-2 text-xs text-gray-400">
//                   Under medical care
//                 </div>
//               </div>

//               <div className="bg-white p-5 rounded shadow border-l-4 border-purple-500 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer">
//                 <div className="flex justify-between items-start">
//                   <p className="text-sm text-gray-500">On Leave</p>
//                   <span className="text-xs text-gray-400">Approved leave</span>
//                 </div>
//                 <h3 className="text-3xl font-bold mt-1 text-purple-600">{studentStats.leave}</h3>
//                 <div className="mt-2 text-xs text-gray-400">
//                   Leave approved
//                 </div>
//               </div>

//               <div className="bg-white p-5 rounded shadow border-l-4 border-red-500 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer">
//                 <div className="flex justify-between items-start">
//                   <p className="text-sm text-gray-500">Absent</p>
//                   <span className="text-xs text-gray-400">Unexcused</span>
//                 </div>
//                 <h3 className="text-3xl font-bold mt-1 text-red-600">{studentStats.absent}</h3>
//                 <div className="mt-2 text-xs text-gray-400">
//                   Without notice
//                 </div>
//               </div>
//             </div>

//             {/* Attendance Percentage Card */}
//             <div className="bg-white rounded shadow p-6 hover:shadow-lg transition-shadow duration-300">
//               <div className="flex justify-between items-center mb-4">
//                 <h2 className="font-semibold text-gray-800 flex items-center gap-2">
//                   <FaCalendarCheck className="text-blue-600" />
//                   Attendance Percentage
//                 </h2>
//                 <div className="text-sm text-gray-500">
//                   Last updated: {formatTime(currentTime)}
//                 </div>
//               </div>
//               <div className="flex items-center justify-center">
//                 <div className="text-center">
//                   <div className="text-5xl font-bold text-blue-700 mb-2">{studentStats.attendance}%</div>
//                   <div className="text-sm text-gray-600">Student Attendance Rate</div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* TEACHERS OVERVIEW CARDS */}
//           <div className="mb-8">
//             <div className="flex items-center gap-3 mb-4">
//               <div className="p-2 bg-purple-100 rounded-lg">
//                 <FaChalkboardTeacher className="text-xl text-purple-600" />
//               </div>
//               <h2 className="text-xl font-bold text-gray-800">Teachers Overview</h2>
//             </div>
            
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
//               <div className="bg-white p-5 rounded shadow border-l-4 border-purple-500 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer">
//                 <div className="flex justify-between items-start">
//                   <p className="text-sm text-gray-500">Total Teachers</p>
//                   <span className="text-xs text-gray-400">As of {formatTime(currentTime)}</span>
//                 </div>
//                 <h3 className="text-3xl font-bold mt-1">{teacherStats.total}</h3>
//                 <div className="mt-2 text-xs text-gray-400">
//                   All departments
//                 </div>
//               </div>

//               <div className="bg-white p-5 rounded shadow border-l-4 border-green-500 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer">
//                 <div className="flex justify-between items-start">
//                   <p className="text-sm text-gray-500">Present Today</p>
//                   <span className="text-xs text-gray-400">Updated Now</span>
//                 </div>
//                 <h3 className="text-3xl font-bold mt-1 text-green-600">{teacherStats.present}</h3>
//                 <div className="mt-2 text-xs text-gray-400">
//                   Teaching today
//                 </div>
//               </div>

//               <div className="bg-white p-5 rounded shadow border-l-4 border-red-500 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer">
//                 <div className="flex justify-between items-start">
//                   <p className="text-sm text-gray-500">Absent</p>
//                   <span className="text-xs text-gray-400">Not present</span>
//                 </div>
//                 <h3 className="text-3xl font-bold mt-1 text-red-600">{teacherStats.absent}</h3>
//                 <div className="mt-2 text-xs text-gray-400">
//                   Unexcused absence
//                 </div>
//               </div>

//               <div className="bg-white p-5 rounded shadow border-l-4 border-yellow-500 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer">
//                 <div className="flex justify-between items-start">
//                   <p className="text-sm text-gray-500">On Leave</p>
//                   <span className="text-xs text-gray-400">Approved leave</span>
//                 </div>
//                 <h3 className="text-3xl font-bold mt-1 text-yellow-600">{teacherStats.leave}</h3>
//                 <div className="mt-2 text-xs text-gray-400">
//                   Leave approved
//                 </div>
//               </div>
//             </div>

//             {/* Teacher Attendance Percentage Card */}
//             <div className="bg-white rounded shadow p-6 hover:shadow-lg transition-shadow duration-300">
//               <div className="flex justify-between items-center mb-4">
//                 <h2 className="font-semibold text-gray-800 flex items-center gap-2">
//                   <FaCalendarCheck className="text-purple-600" />
//                   Teacher Attendance Percentage
//                 </h2>
//                 <div className="text-sm text-gray-500">
//                   Last updated: {formatTime(currentTime)}
//                 </div>
//               </div>
//               <div className="flex items-center justify-center">
//                 <div className="text-center">
//                   <div className="text-5xl font-bold text-purple-700 mb-2">{teacherStats.attendance}%</div>
//                   <div className="text-sm text-gray-600">Teacher Attendance Rate</div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* TWO COLUMN SECTION WITH BACKGROUND HEADINGS */}
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

//             {/* ABSENT/SICK/LEAVE STUDENTS WITH BACKGROUND HEADING */}
//             <div className="rounded-lg overflow-hidden shadow-lg">
//               <div className="bg-gradient-to-r from-red-600 to-red-700 px-6 py-4">
//                 <h2 className="text-xl font-bold text-white flex items-center gap-3">
//                   <FaUserInjured className="text-2xl" />
//                   Absent / Sick / Leave Students
//                 </h2>
//                 <div className="text-red-200 text-sm mt-1">
//                    Total: {absentStudents.length}
//                 </div>
//               </div>
              
//               <div className="bg-white p-5">
//                 <div 
//                   ref={studentScrollRef}
//                   onMouseEnter={handleStudentMouseEnter}
//                   onMouseLeave={handleStudentMouseLeave}
//                   className="h-[350px] overflow-y-auto pr-2 space-y-3"
//                 >
//                   {absentStudents.map((student, index) => (
//                     <div 
//                       key={index}
//                       onClick={() => setSelectedStudent(student)}
//                       className="flex items-center justify-between p-3 bg-gray-50 rounded hover:bg-gray-100 transition-colors duration-200 cursor-pointer group"
//                     >
//                       <div className="flex items-center space-x-3">
//                         <img
//                           src={student.profilePhoto}
//                           className="w-12 h-12 rounded-full border-2 border-gray-300"
//                           alt={student.name}
//                         />
//                         <div>
//                           <p className="font-medium group-hover:text-gray-700 transition-colors">
//                             {student.name}
//                           </p>
//                           <p className="text-sm text-gray-600">
//                             Class {student.class}-{student.section}
//                           </p>
//                           <p className="text-xs text-gray-500">ID: {student.id} • Roll: {student.rollNo}</p>
//                         </div>
//                       </div>
//                       <div className="flex items-center gap-3">
//                         <span className={`px-3 py-1 text-xs rounded-full flex items-center gap-1 ${getStatusColor(student.status)}`}>
//                           {getStatusIcon(student.status)}
//                           {student.status.toUpperCase()}
//                         </span>
//                         <button className="text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center gap-1">
//                           <FaEye />
//                           View
//                         </button>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
                
//                 {/* AUTO-SCROLL INDICATOR */}
                
//               </div>
//             </div>

//             {/* TEACHERS ON LEAVE WITH BACKGROUND HEADING */}
//             <div className="rounded-lg overflow-hidden shadow-lg">
//               <div className="bg-gradient-to-r from-orange-600 to-orange-700 px-6 py-4">
//                 <h2 className="text-xl font-bold text-white flex items-center gap-3">
//                   <FaCalendarTimes className="text-2xl" />
//                   Teachers on Leave
//                 </h2>
//                 <div className="text-orange-200 text-sm mt-1">
//                     Total: {teachersOnLeave.length}
//                 </div>
//               </div>
              
//               <div className="bg-white p-5">
//                 <div 
//                   ref={teacherScrollRef}
//                   onMouseEnter={handleTeacherMouseEnter}
//                   onMouseLeave={handleTeacherMouseLeave}
//                   className="h-[350px] overflow-y-auto pr-2 space-y-3"
//                 >
//                   {teachersOnLeave.map((teacher, index) => (
//                     <div 
//                       key={index}
//                       onClick={() => setSelectedTeacher(teacher)}
//                       className="flex items-center justify-between p-3 bg-gray-50 rounded hover:bg-gray-100 transition-colors duration-200 cursor-pointer group"
//                     >
//                       <div className="flex items-center space-x-3">
//                         <img
//                           src={teacher.profilePhoto}
//                           className="w-12 h-12 rounded-full border-2 border-gray-300"
//                           alt={teacher.name}
//                         />
//                         <div>
//                           <p className="font-medium group-hover:text-gray-700 transition-colors">
//                             {teacher.name}
//                           </p>
//                           <p className="text-sm text-gray-600">{teacher.subject}</p>
//                           <p className="text-xs text-gray-500">ID: {teacher.teacherId}</p>
//                         </div>
//                       </div>
//                       <div className="flex items-center gap-3">
//                         <span className="px-3 py-1 bg-orange-100 text-orange-800 text-xs rounded-full flex items-center gap-1">
//                           <FaCalendarTimes className="text-orange-600" />
//                           ON LEAVE
//                         </span>
//                         <button className="text-purple-600 hover:text-purple-800 font-medium text-sm flex items-center gap-1">
//                           <FaEye />
//                           View
//                         </button>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
                
//                 {/* AUTO-SCROLL INDICATOR */}

//               </div>
//             </div>

//           </div>

//         </main>

//         {/* FOOTER */}
//         <Footer />
//       </div>

//       {/* STUDENT DETAIL MODAL */}
//       {selectedStudent && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
//             <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 text-white rounded-t-2xl flex justify-between items-center">
//               <h2 className="text-xl font-bold flex items-center gap-2">
//                 <FaUserGraduate />
//                 Student Details
//               </h2>
//               <button onClick={() => setSelectedStudent(null)} className="text-white text-2xl hover:text-gray-200">×</button>
//             </div>
            
//             <div className="p-6">
//               <div className="flex flex-col md:flex-row gap-6">
//                 <div className="md:w-1/3 flex flex-col items-center">
//                   <img
//                     src={selectedStudent.profilePhoto}
//                     className="w-48 h-48 rounded-2xl border-4 border-gray-200"
//                     alt={selectedStudent.name}
//                   />
//                   <div className="mt-4 text-center">
//                     <h3 className="text-2xl font-bold text-gray-800">{selectedStudent.name}</h3>
//                     <p className="text-gray-600">Class {selectedStudent.class}-{selectedStudent.section}</p>
//                     <span className={`mt-2 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1 ${getStatusColor(selectedStudent.status)}`}>
//                       {getStatusIcon(selectedStudent.status)}
//                       {selectedStudent.status.toUpperCase()}
//                     </span>
//                   </div>
//                 </div>
                
//                 <div className="md:w-2/3">
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                     <div>
//                       <label className="block text-sm font-medium text-gray-500">Student ID</label>
//                       <p className="font-semibold">{selectedStudent.id}</p>
//                     </div>
//                     <div>
//                       <label className="block text-sm font-medium text-gray-500">Roll Number</label>
//                       <p className="font-semibold">{selectedStudent.rollNo}</p>
//                     </div>
//                     <div>
//                       <label className="block text-sm font-medium text-gray-500">Father's Name</label>
//                       <p className="font-semibold">{selectedStudent.father}</p>
//                     </div>
//                     <div>
//                       <label className="block text-sm font-medium text-gray-500">Mother's Name</label>
//                       <p className="font-semibold">{selectedStudent.mother}</p>
//                     </div>
//                     <div>
//                       <label className="block text-sm font-medium text-gray-500">Phone Number</label>
//                       <p className="font-semibold">{selectedStudent.phone}</p>
//                     </div>
//                     <div>
//                       <label className="block text-sm font-medium text-gray-500">Emergency Contact</label>
//                       <p className="font-semibold">{selectedStudent.emergency}</p>
//                     </div>
//                     <div className="md:col-span-2">
//                       <label className="block text-sm font-medium text-gray-500">Address</label>
//                       <p className="font-semibold">{selectedStudent.address}</p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* TEACHER DETAIL MODAL */}
//       {selectedTeacher && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
//             <div className="sticky top-0 bg-gradient-to-r from-purple-600 to-purple-700 px-6 py-4 text-white rounded-t-2xl flex justify-between items-center">
//               <h2 className="text-xl font-bold flex items-center gap-2">
//                 <FaChalkboardTeacher />
//                 Teacher Details
//               </h2>
//               <button onClick={() => setSelectedTeacher(null)} className="text-white text-2xl hover:text-gray-200">×</button>
//             </div>
            
//             <div className="p-6">
//               <div className="flex flex-col md:flex-row gap-6">
//                 <div className="md:w-1/3 flex flex-col items-center">
//                   <img
//                     src={selectedTeacher.profilePhoto}
//                     className="w-48 h-48 rounded-2xl border-4 border-gray-200"
//                     alt={selectedTeacher.name}
//                   />
//                   <div className="mt-4 text-center">
//                     <h3 className="text-2xl font-bold text-gray-800">{selectedTeacher.name}</h3>
//                     <p className="text-gray-600">{selectedTeacher.subject} Teacher</p>
//                     <span className="mt-2 px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium flex items-center gap-1">
//                       <FaCalendarTimes />
//                       ON LEAVE
//                     </span>
//                   </div>
//                 </div>
                
//                 <div className="md:w-2/3">
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                     <div>
//                       <label className="block text-sm font-medium text-gray-500">Teacher ID</label>
//                       <p className="font-semibold">{selectedTeacher.teacherId}</p>
//                     </div>
//                     <div>
//                       <label className="block text-sm font-medium text-gray-500">Subject</label>
//                       <p className="font-semibold">{selectedTeacher.subject}</p>
//                     </div>
//                     <div>
//                       <label className="block text-sm font-medium text-gray-500">Classes Assigned</label>
//                       <p className="font-semibold">{selectedTeacher.classes}</p>
//                     </div>
//                     <div>
//                       <label className="block text-sm font-medium text-gray-500">Leave Reason</label>
//                       <p className="font-semibold">{selectedTeacher.reason}</p>
//                     </div>
//                     <div>
//                       <label className="block text-sm font-medium text-gray-500">Phone Number</label>
//                       <p className="font-semibold">{selectedTeacher.phone}</p>
//                     </div>
//                     <div>
//                       <label className="block text-sm font-medium text-gray-500">Emergency Contact</label>
//                       <p className="font-semibold">{selectedTeacher.emergency}</p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default PrincipalDashboard;

import { useState, useEffect, useRef } from 'react';
import PrincipalSidebar from "../components/PrincipalSidebar";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaEye, FaSearch, FaBell, FaUserGraduate, FaChalkboardTeacher, FaCalendarTimes, FaUserInjured, FaCalendarCheck, FaArrowRight, FaArrowLeft, FaIdCard } from "react-icons/fa";

const PrincipalDashboard = () => {
  // Live time and date state
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [newsIndex, setNewsIndex] = useState(0);
  
  // Refs for auto-scroll
  const studentScrollRef = useRef(null);
  const teacherScrollRef = useRef(null);
  const newsScrollRef = useRef(null);
  const studentIntervalRef = useRef(null);
  const teacherIntervalRef = useRef(null);
  const newsIntervalRef = useRef(null);

  // Flash News data
  const flashNews = [
    {
      id: 1,
      title: "Mid-term exams start from 20th Sept",
      date: "September 15",
      priority: "high"
    },
    {
      id: 2,
      title: "Parent-teacher meeting on Friday",
      date: "September 22",
      priority: "medium"
    },
    {
      id: 3,
      title: "School annual day on 25th December",
      date: "December 1",
      priority: "high"
    },
    {
      id: 4,
      title: "Sports day competitions begin next week",
      date: "October 10",
      priority: "medium"
    },
    {
      id: 5,
      title: "Science exhibition entries open",
      date: "September 30",
      priority: "low"
    },
    {
      id: 6,
      title: "Library week starting from 15th Oct",
      date: "October 10",
      priority: "low"
    }
  ];

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Auto-scroll functionality for students and teachers
  useEffect(() => {
    // Start auto-scroll for students
    studentIntervalRef.current = setInterval(() => {
      if (studentScrollRef.current && !selectedStudent) {
        studentScrollRef.current.scrollTop += 1;
        if (studentScrollRef.current.scrollTop >= studentScrollRef.current.scrollHeight - studentScrollRef.current.clientHeight) {
          studentScrollRef.current.scrollTop = 0;
        }
      }
    }, 50);

    // Start auto-scroll for teachers
    teacherIntervalRef.current = setInterval(() => {
      if (teacherScrollRef.current && !selectedTeacher) {
        teacherScrollRef.current.scrollTop += 1;
        if (teacherScrollRef.current.scrollTop >= teacherScrollRef.current.scrollHeight - teacherScrollRef.current.clientHeight) {
          teacherScrollRef.current.scrollTop = 0;
        }
      }
    }, 50);

    // Start auto-scroll for news (horizontal)
    newsIntervalRef.current = setInterval(() => {
      setNewsIndex(prev => {
        if (prev >= flashNews.length - 1) return 0;
        return prev + 1;
      });
    }, 3000); // Change news every 3 seconds

    return () => {
      clearInterval(studentIntervalRef.current);
      clearInterval(teacherIntervalRef.current);
      clearInterval(newsIntervalRef.current);
    };
  }, [selectedStudent, selectedTeacher]);

  // Stop scrolling when hovering
  const handleStudentMouseEnter = () => {
    clearInterval(studentIntervalRef.current);
  };

  const handleStudentMouseLeave = () => {
    if (!selectedStudent) {
      studentIntervalRef.current = setInterval(() => {
        if (studentScrollRef.current) {
          studentScrollRef.current.scrollTop += 1;
          if (studentScrollRef.current.scrollTop >= studentScrollRef.current.scrollHeight - studentScrollRef.current.clientHeight) {
            studentScrollRef.current.scrollTop = 0;
          }
        }
      }, 50);
    }
  };

  const handleTeacherMouseEnter = () => {
    clearInterval(teacherIntervalRef.current);
  };

  const handleTeacherMouseLeave = () => {
    if (!selectedTeacher) {
      teacherIntervalRef.current = setInterval(() => {
        if (teacherScrollRef.current) {
          teacherScrollRef.current.scrollTop += 1;
          if (teacherScrollRef.current.scrollTop >= teacherScrollRef.current.scrollHeight - teacherScrollRef.current.clientHeight) {
            teacherScrollRef.current.scrollTop = 0;
          }
        }
      }, 50);
    }
  };

  // Handle manual news navigation
  const handleNextNews = () => {
    clearInterval(newsIntervalRef.current);
    setNewsIndex(prev => {
      if (prev >= flashNews.length - 1) return 0;
      return prev + 1;
    });
    // Restart auto-scroll
    newsIntervalRef.current = setInterval(() => {
      setNewsIndex(prev => {
        if (prev >= flashNews.length - 1) return 0;
        return prev + 1;
      });
    }, 3000);
  };

  const handlePrevNews = () => {
    clearInterval(newsIntervalRef.current);
    setNewsIndex(prev => {
      if (prev <= 0) return flashNews.length - 1;
      return prev - 1;
    });
    // Restart auto-scroll
    newsIntervalRef.current = setInterval(() => {
      setNewsIndex(prev => {
        if (prev >= flashNews.length - 1) return 0;
        return prev + 1;
      });
    }, 3000);
  };

  // Format time to 12-hour format with AM/PM
  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  };

  // Format date with weekday
  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Format short date
  const formatShortDate = (date) => {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  // Get day of week
  const getDayOfWeek = (date) => {
    return date.toLocaleDateString('en-US', { weekday: 'long' });
  };

  // Get greeting based on time of day
  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  // Student data
  const studentStats = {
    total: 1250,
    present: 1150,
    sick: 35,
    leave: 25,
    absent: 40,
    attendance: 92
  };

  // Teacher data
  const teacherStats = {
    total: 78,
    present: 70,
    absent: 5,
    leave: 3,
    attendance: 89.7
  };

  // Absent/Sick/Leave Students
  const absentStudents = [
    {
      id: "STU001",
      aadharId: "1234 5678 9012",
      name: "Sasha Reddy",
      class: "12",
      section: "A",
      rollNo: "042",
      father: "Ramesh Reddy",
      mother: "Sita Reddy",
      phone: "987645216",
      emergency: "9988776655",
      address: "Hyderabad, Telangana",
      status: "absent",
      profilePhoto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sasha",
    },
    {
      id: "STU002",
      aadharId: "2345 6789 0123",
      name: "Rajesh Kumar",
      class: "11",
      section: "C",
      rollNo: "015",
      father: "Mahesh Kumar",
      mother: "Lakshmi Kumar",
      phone: "987645214",
      emergency: "9876501234",
      address: "Warangal, Telangana",
      status: "sick",
      profilePhoto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh",
    },
    {
      id: "STU003",
      aadharId: "3456 7890 1234",
      name: "Priya Sharma",
      class: "10",
      section: "B",
      rollNo: "028",
      father: "Amit Sharma",
      mother: "Neha Sharma",
      phone: "9876543212",
      emergency: "9876543213",
      address: "Mumbai, Maharashtra",
      status: "leave",
      profilePhoto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya",
    },
    {
      id: "STU004",
      aadharId: "4567 8901 2345",
      name: "Arun Patel",
      class: "9",
      section: "A",
      rollNo: "033",
      father: "Ramesh Patel",
      mother: "Sunita Patel",
      phone: "9876543214",
      emergency: "9876543215",
      address: "Ahmedabad, Gujarat",
      status: "absent",
      profilePhoto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Arun",
    },
    {
      id: "STU005",
      aadharId: "5678 9012 3456",
      name: "Sneha Verma",
      class: "12",
      section: "C",
      rollNo: "019",
      father: "Vikram Verma",
      mother: "Anita Verma",
      phone: "9876543216",
      emergency: "9876543217",
      address: "Delhi, NCR",
      status: "sick",
      profilePhoto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sneha",
    },
    {
      id: "STU006",
      aadharId: "6789 0123 4567",
      name: "Vikram Singh",
      class: "11",
      section: "B",
      rollNo: "056",
      father: "Raj Singh",
      mother: "Kavita Singh",
      phone: "9876543218",
      emergency: "9876543219",
      address: "Jaipur, Rajasthan",
      status: "leave",
      profilePhoto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram",
    },
  ];

  // Teachers on Leave
  const teachersOnLeave = [
    {
      id: "TCH001",
      aadharId: "7890 1234 5678",
      teacherId: "MATH007",
      name: "Ravi Shankar",
      subject: "Mathematics",
      classes: "10A, 11B, 12C",
      reason: "Medical",
      phone: "9000012345",
      emergency: "9000099999",
      profilePhoto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ravi",
    },
    {
      id: "TCH002",
      aadharId: "8901 2345 6789",
      teacherId: "PHY002",
      name: "Anita Rao",
      subject: "Physics",
      classes: "12A, 11C",
      reason: "Personal",
      phone: "9000098765",
      emergency: "9000088888",
      profilePhoto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Anita",
    },
    {
      id: "TCH003",
      aadharId: "9012 3456 7890",
      teacherId: "ENG003",
      name: "Priya Menon",
      subject: "English",
      classes: "9A, 10B, 11A",
      reason: "Conference",
      phone: "9000076543",
      emergency: "9000066666",
      profilePhoto: "https://api.dicebear.com/7.x/avataaars/svg?seed=PriyaM",
    },
    {
      id: "TCH004",
      aadharId: "0123 4567 8901",
      teacherId: "CHEM004",
      name: "Karthik Iyer",
      subject: "Chemistry",
      classes: "11B, 12A",
      reason: "Medical",
      phone: "9000054321",
      emergency: "9000044444",
      profilePhoto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Karthik",
    },
    {
      id: "TCH005",
      aadharId: "1122 3344 5566",
      teacherId: "BIO005",
      name: "Sunita Gupta",
      subject: "Biology",
      classes: "10C, 11A, 12B",
      reason: "Personal",
      phone: "9000033333",
      emergency: "9000022222",
      profilePhoto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sunita",
    },
  ];

  // Get status color
  const getStatusColor = (status) => {
    switch (status) {
      case 'absent': return 'bg-red-100 text-red-800';
      case 'sick': return 'bg-yellow-100 text-yellow-800';
      case 'leave': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // Get status icon
  const getStatusIcon = (status) => {
    switch (status) {
      case 'absent': return <FaUserInjured className="text-red-600" />;
      case 'sick': return <FaUserInjured className="text-yellow-600" />;
      case 'leave': return <FaCalendarTimes className="text-blue-600" />;
      default: return null;
    }
  };

  // Get priority color for news
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-300';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'low': return 'bg-green-100 text-green-800 border-green-300';
      default: return 'bg-blue-100 text-blue-800 border-blue-300';
    }
  };

  // Handle search
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Search in students
      const foundStudent = absentStudents.find(student => 
        student.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.rollNo.includes(searchQuery) ||
        student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.aadharId.includes(searchQuery)
      );
      
      if (foundStudent) {
        setSelectedStudent(foundStudent);
        return;
      }

      // Search in teachers
      const foundTeacher = teachersOnLeave.find(teacher =>
        teacher.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        teacher.teacherId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        teacher.aadharId.includes(searchQuery)
      );

      if (foundTeacher) {
        setSelectedTeacher(foundTeacher);
      }
    }
  };

  return (
    <div className="flex min-h-screen">

      {/* SIDEBAR */}
      <div className="w-64 bg-blue-900 text-white">
        <PrincipalSidebar />
      </div>

      {/* MAIN AREA */}
      <div className="flex flex-col flex-1">

        {/* HEADER */}
        <Header />

        {/* CONTENT */}
        <main className="flex-1 p-6 bg-gray-100 overflow-y-auto">

          {/* PAGE HEADER WITH LIVE TIME AND SEARCH */}
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Principal Dashboard</h1>
              <p className="text-gray-600 mt-1">{getGreeting()}, Principal</p>
            </div>
            
            <div className="flex flex-col md:flex-row gap-4 mt-4 md:mt-0">
              {/* SEARCH BAR - Right side, smaller */}
              <div className="md:w-64">
                <form onSubmit={handleSearch} className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaSearch className="h-4 w-4 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search ID, Name, Aadhar..."
                    className="block w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition text-sm"
                  />
                </form>
              </div>
              
              {/* LIVE TIME WIDGET */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-3 rounded-lg shadow-lg text-white">
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <div className="text-xs text-blue-200">Today</div>
                    <div className="text-sm font-bold">{formatShortDate(currentTime)}</div>
                  </div>
                  
                  <div className="h-8 w-px bg-blue-400"></div>
                  
                  <div className="text-center">
                    <div className="text-xs text-blue-200">Live Time</div>
                    <div className="text-base font-bold tracking-wider">
                      {formatTime(currentTime)}
                    </div>
                    <div className="text-xs text-green-300 font-medium mt-0.5 animate-pulse">
                      ● Live
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FLASH NEWS WITH HORIZONTAL AUTO-SCROLL */}
          <div className="mb-8 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl shadow-lg overflow-hidden">
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="bg-white p-2 rounded-lg">
                  <FaBell className="text-2xl text-orange-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">Flash News</h2>
                  <p className="text-yellow-100 text-sm">{formatDate(currentTime)}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <button 
                  onClick={handlePrevNews}
                  className="bg-white/20 hover:bg-white/30 p-2 rounded-full transition-colors duration-200"
                >
                  <FaArrowLeft className="text-white" />
                </button>
                
                <div className="flex space-x-1">
                  {flashNews.map((_, idx) => (
                    <div 
                      key={idx}
                      className={`w-2 h-2 rounded-full ${idx === newsIndex ? 'bg-white' : 'bg-white/50'}`}
                    />
                  ))}
                </div>
                
                <button 
                  onClick={handleNextNews}
                  className="bg-white/20 hover:bg-white/30 p-2 rounded-full transition-colors duration-200"
                >
                  <FaArrowRight className="text-white" />
                </button>
              </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm p-4">
              <div className="flex items-center justify-between">
                <div className="flex-1 overflow-hidden">
                  <div 
                    className="flex transition-transform duration-500 ease-in-out"
                    style={{ transform: `translateX(-${newsIndex * 100}%)` }}
                  >
                    {flashNews.map((news) => (
                      <div 
                        key={news.id}
                        className="min-w-full flex items-center justify-between p-2"
                      >
                        <div className="flex items-center space-x-4">
                          <span className={`px-3 py-1 text-xs rounded-full border ${getPriorityColor(news.priority)}`}>
                            {news.priority.toUpperCase()}
                          </span>
                          <h3 className="text-lg font-semibold text-white">{news.title}</h3>
                        </div>
                        <div className="text-white/80 text-sm">
                          {news.date}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* STUDENTS OVERVIEW CARDS */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg">
                <FaUserGraduate className="text-xl text-white" />
              </div>
              <h2 className="text-xl font-bold text-gray-800">Students Overview</h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-6">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-5 rounded-lg shadow border-l-4 border-blue-500 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer">
                <div className="flex justify-between items-start">
                  <p className="text-sm text-gray-600">Total Students</p>
                  <span className="text-xs text-gray-500">As of {formatTime(currentTime)}</span>
                </div>
                <h3 className="text-3xl font-bold mt-1 text-blue-700">{studentStats.total}</h3>
                <div className="mt-2 text-xs text-gray-500">
                  Across all classes
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-green-100 p-5 rounded-lg shadow border-l-4 border-green-500 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer">
                <div className="flex justify-between items-start">
                  <p className="text-sm text-gray-600">Present Today</p>
                  <span className="text-xs text-gray-500">Updated Now</span>
                </div>
                <h3 className="text-3xl font-bold mt-1 text-green-700">{studentStats.present}</h3>
                <div className="mt-2 text-xs text-gray-500">
                  Students attended today
                </div>
              </div>

              <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-5 rounded-lg shadow border-l-4 border-yellow-500 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer">
                <div className="flex justify-between items-start">
                  <p className="text-sm text-gray-600">Sick</p>
                  <span className="text-xs text-gray-500">Medical leave</span>
                </div>
                <h3 className="text-3xl font-bold mt-1 text-yellow-700">{studentStats.sick}</h3>
                <div className="mt-2 text-xs text-gray-500">
                  Under medical care
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-5 rounded-lg shadow border-l-4 border-purple-500 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer">
                <div className="flex justify-between items-start">
                  <p className="text-sm text-gray-600">On Leave</p>
                  <span className="text-xs text-gray-500">Approved leave</span>
                </div>
                <h3 className="text-3xl font-bold mt-1 text-purple-700">{studentStats.leave}</h3>
                <div className="mt-2 text-xs text-gray-500">
                  Leave approved
                </div>
              </div>

              <div className="bg-gradient-to-br from-red-50 to-red-100 p-5 rounded-lg shadow border-l-4 border-red-500 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer">
                <div className="flex justify-between items-start">
                  <p className="text-sm text-gray-600">Absent</p>
                  <span className="text-xs text-gray-500">Unexcused</span>
                </div>
                <h3 className="text-3xl font-bold mt-1 text-red-700">{studentStats.absent}</h3>
                <div className="mt-2 text-xs text-gray-500">
                  Without notice
                </div>
              </div>
            </div>

            {/* Attendance Percentage Card */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg shadow-lg p-6 text-white hover:shadow-xl transition-shadow duration-300">
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-semibold flex items-center gap-2">
                  <FaCalendarCheck />
                  Attendance Percentage
                </h2>
                <div className="text-sm text-blue-200">
                  Last updated: {formatTime(currentTime)}
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="text-center">
                  <div className="text-5xl font-bold mb-2">{studentStats.attendance}%</div>
                  <div className="text-sm text-blue-200">Student Attendance Rate</div>
                </div>
                <div className="w-48">
                  <div className="h-4 bg-blue-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-green-400 to-green-500 rounded-full"
                      style={{ width: `${studentStats.attendance}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs mt-2 text-blue-200">
                    <span>0%</span>
                    <span>50%</span>
                    <span>100%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* TEACHERS OVERVIEW CARDS */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg">
                <FaChalkboardTeacher className="text-xl text-white" />
              </div>
              <h2 className="text-xl font-bold text-gray-800">Teachers Overview</h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-5 rounded-lg shadow border-l-4 border-purple-500 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer">
                <div className="flex justify-between items-start">
                  <p className="text-sm text-gray-600">Total Teachers</p>
                  <span className="text-xs text-gray-500">As of {formatTime(currentTime)}</span>
                </div>
                <h3 className="text-3xl font-bold mt-1 text-purple-700">{teacherStats.total}</h3>
                <div className="mt-2 text-xs text-gray-500">
                  All departments
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-green-100 p-5 rounded-lg shadow border-l-4 border-green-500 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer">
                <div className="flex justify-between items-start">
                  <p className="text-sm text-gray-600">Present Today</p>
                  <span className="text-xs text-gray-500">Updated Now</span>
                </div>
                <h3 className="text-3xl font-bold mt-1 text-green-700">{teacherStats.present}</h3>
                <div className="mt-2 text-xs text-gray-500">
                  Teaching today
                </div>
              </div>

              <div className="bg-gradient-to-br from-red-50 to-red-100 p-5 rounded-lg shadow border-l-4 border-red-500 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer">
                <div className="flex justify-between items-start">
                  <p className="text-sm text-gray-600">Absent</p>
                  <span className="text-xs text-gray-500">Not present</span>
                </div>
                <h3 className="text-3xl font-bold mt-1 text-red-700">{teacherStats.absent}</h3>
                <div className="mt-2 text-xs text-gray-500">
                  Unexcused absence
                </div>
              </div>

              <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-5 rounded-lg shadow border-l-4 border-yellow-500 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer">
                <div className="flex justify-between items-start">
                  <p className="text-sm text-gray-600">On Leave</p>
                  <span className="text-xs text-gray-500">Approved leave</span>
                </div>
                <h3 className="text-3xl font-bold mt-1 text-yellow-700">{teacherStats.leave}</h3>
                <div className="mt-2 text-xs text-gray-500">
                  Leave approved
                </div>
              </div>
            </div>

            {/* Teacher Attendance Percentage Card */}
            <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-lg shadow-lg p-6 text-white hover:shadow-xl transition-shadow duration-300">
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-semibold flex items-center gap-2">
                  <FaCalendarCheck />
                  Teacher Attendance Percentage
                </h2>
                <div className="text-sm text-purple-200">
                  Last updated: {formatTime(currentTime)}
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="text-center">
                  <div className="text-5xl font-bold mb-2">{teacherStats.attendance}%</div>
                  <div className="text-sm text-purple-200">Teacher Attendance Rate</div>
                </div>
                <div className="w-48">
                  <div className="h-4 bg-purple-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-green-400 to-green-500 rounded-full"
                      style={{ width: `${teacherStats.attendance}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs mt-2 text-purple-200">
                    <span>0%</span>
                    <span>50%</span>
                    <span>100%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* TWO COLUMN SECTION WITH BACKGROUND HEADINGS */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            {/* ABSENT/SICK/LEAVE STUDENTS WITH BACKGROUND HEADING */}
            <div className="rounded-xl overflow-hidden shadow-lg">
              <div className="bg-gradient-to-r from-red-600 to-red-700 px-6 py-4">
                <h2 className="text-xl font-bold text-white flex items-center gap-3">
                  <FaUserInjured className="text-2xl" />
                  Absent / Sick / Leave Students
                </h2>
                <div className="text-red-200 text-sm mt-1">
                   Total: {absentStudents.length}
                </div>
              </div>
              
              <div className="bg-gradient-to-b from-gray-50 to-white p-5">
                <div 
                  ref={studentScrollRef}
                  onMouseEnter={handleStudentMouseEnter}
                  onMouseLeave={handleStudentMouseLeave}
                  className="h-[350px] overflow-y-auto pr-2 space-y-3"
                >
                  {absentStudents.map((student, index) => (
                    <div 
                      key={index}
                      onClick={() => setSelectedStudent(student)}
                      className="flex items-center justify-between p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer group border border-gray-100"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="relative">
                          <img
                            src={student.profilePhoto}
                            className="w-12 h-12 rounded-full border-2 border-gray-200"
                            alt={student.name}
                          />
                          <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center">
                            <span className="text-xs text-white">{index + 1}</span>
                          </div>
                        </div>
                        <div>
                          <p className="font-medium group-hover:text-gray-700 transition-colors">
                            {student.name}
                          </p>
                          <p className="text-sm text-gray-600">
                            Class {student.class}-{student.section}
                          </p>
                          <p className="text-xs text-gray-500">ID: {student.id}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`px-3 py-1 text-xs rounded-full flex items-center gap-1 ${getStatusColor(student.status)}`}>
                          {getStatusIcon(student.status)}
                          {student.status.toUpperCase()}
                        </span>
                        <button className="text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center gap-1">
                          <FaEye />
                          View
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* AUTO-SCROLL INDICATOR */}
            
              </div>
            </div>

            {/* TEACHERS ON LEAVE WITH BACKGROUND HEADING */}
            <div className="rounded-xl overflow-hidden shadow-lg">
              <div className="bg-gradient-to-r from-orange-600 to-orange-700 px-6 py-4">
                <h2 className="text-xl font-bold text-white flex items-center gap-3">
                  <FaCalendarTimes className="text-2xl" />
                  Teachers on Leave
                </h2>
                <div className="text-orange-200 text-sm mt-1">
                    Total: {teachersOnLeave.length}
                </div>
              </div>
              
              <div className="bg-gradient-to-b from-gray-50 to-white p-5">
                <div 
                  ref={teacherScrollRef}
                  onMouseEnter={handleTeacherMouseEnter}
                  onMouseLeave={handleTeacherMouseLeave}
                  className="h-[350px] overflow-y-auto pr-2 space-y-3"
                >
                  {teachersOnLeave.map((teacher, index) => (
                    <div 
                      key={index}
                      onClick={() => setSelectedTeacher(teacher)}
                      className="flex items-center justify-between p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer group border border-gray-100"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="relative">
                          <img
                            src={teacher.profilePhoto}
                            className="w-12 h-12 rounded-full border-2 border-gray-200"
                            alt={teacher.name}
                          />
                          <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-gradient-to-r from-purple-500 to-purple-600 flex items-center justify-center">
                            <span className="text-xs text-white">{index + 1}</span>
                          </div>
                        </div>
                        <div>
                          <p className="font-medium group-hover:text-gray-700 transition-colors">
                            {teacher.name}
                          </p>
                          <p className="text-sm text-gray-600">{teacher.subject}</p>
                          <p className="text-xs text-gray-500">ID: {teacher.teacherId}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="px-3 py-1 bg-gradient-to-r from-orange-100 to-orange-200 text-orange-800 text-xs rounded-full flex items-center gap-1">
                          <FaCalendarTimes className="text-orange-600" />
                          ON LEAVE
                        </span>
                        <button className="text-purple-600 hover:text-purple-800 font-medium text-sm flex items-center gap-1">
                          <FaEye />
                          View
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* AUTO-SCROLL INDICATOR */}
                
              </div>
            </div>

          </div>

        </main>

        {/* FOOTER */}
        <Footer />
      </div>

      {/* STUDENT DETAIL MODAL */}
      {selectedStudent && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
          {/* Blurred background */}
          <div className="absolute inset-0 backdrop-blur-md bg-black/30"></div>
          
          <div className="relative bg-gradient-to-br from-white to-blue-50 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-blue-100">
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 text-white rounded-t-2xl flex justify-between items-center">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <FaUserGraduate />
                Student Details
              </h2>
              <button onClick={() => setSelectedStudent(null)} className="text-white text-2xl hover:text-gray-200">×</button>
            </div>
            
            <div className="p-6">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="md:w-1/3 flex flex-col items-center">
                  <div className="relative">
                    <img
                      src={selectedStudent.profilePhoto}
                      className="w-48 h-48 rounded-2xl border-4 border-white shadow-lg"
                      alt={selectedStudent.name}
                    />
                    <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                      ID: {selectedStudent.id}
                    </div>
                  </div>
                  <div className="mt-8 text-center">
                    <h3 className="text-2xl font-bold text-gray-800">{selectedStudent.name}</h3>
                    <p className="text-gray-600">Class {selectedStudent.class}-{selectedStudent.section}</p>
                    <span className={`mt-3 px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 justify-center ${getStatusColor(selectedStudent.status)}`}>
                      {getStatusIcon(selectedStudent.status)}
                      {selectedStudent.status.toUpperCase()}
                    </span>
                  </div>
                </div>
                
                <div className="md:w-2/3">
                  <div className="bg-gradient-to-r from-blue-50 to-white p-4 rounded-lg mb-4">
                    <h4 className="font-semibold text-blue-700 mb-2">Personal Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-500">Roll Number</label>
                        <p className="font-semibold text-gray-800">{selectedStudent.rollNo}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-500">Student ID</label>
                        <p className="font-semibold text-gray-800">{selectedStudent.id}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-500">Father's Name</label>
                        <p className="font-semibold text-gray-800">{selectedStudent.father}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-500">Mother's Name</label>
                        <p className="font-semibold text-gray-800">{selectedStudent.mother}</p>
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-500 flex items-center gap-2">
                          <FaIdCard className="text-blue-500" />
                          Aadhar ID
                        </label>
                        <p className="font-semibold text-gray-800">{selectedStudent.aadharId}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-blue-50 to-white p-4 rounded-lg">
                    <h4 className="font-semibold text-blue-700 mb-2">Contact Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-500">Phone Number</label>
                        <p className="font-semibold text-gray-800">{selectedStudent.phone}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-500">Emergency Contact</label>
                        <p className="font-semibold text-gray-800">{selectedStudent.emergency}</p>
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-500">Address</label>
                        <p className="font-semibold text-gray-800">{selectedStudent.address}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TEACHER DETAIL MODAL */}
      {selectedTeacher && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
          {/* Blurred background */}
          <div className="absolute inset-0 backdrop-blur-md bg-black/30"></div>
          
          <div className="relative bg-gradient-to-br from-white to-purple-50 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-purple-100">
            <div className="sticky top-0 bg-gradient-to-r from-purple-600 to-purple-700 px-6 py-4 text-white rounded-t-2xl flex justify-between items-center">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <FaChalkboardTeacher />
                Teacher Details
              </h2>
              <button onClick={() => setSelectedTeacher(null)} className="text-white text-2xl hover:text-gray-200">×</button>
            </div>
            
            <div className="p-6">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="md:w-1/3 flex flex-col items-center">
                  <div className="relative">
                    <img
                      src={selectedTeacher.profilePhoto}
                      className="w-48 h-48 rounded-2xl border-4 border-white shadow-lg"
                      alt={selectedTeacher.name}
                    />
                    <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-purple-500 to-purple-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                      ID: {selectedTeacher.teacherId}
                    </div>
                  </div>
                  <div className="mt-8 text-center">
                    <h3 className="text-2xl font-bold text-gray-800">{selectedTeacher.name}</h3>
                    <p className="text-gray-600">{selectedTeacher.subject} Teacher</p>
                    <span className="mt-3 px-4 py-2 bg-gradient-to-r from-orange-100 to-orange-200 text-orange-800 rounded-full text-sm font-medium flex items-center gap-2 justify-center">
                      <FaCalendarTimes />
                      ON LEAVE
                    </span>
                  </div>
                </div>
                
                <div className="md:w-2/3">
                  <div className="bg-gradient-to-r from-purple-50 to-white p-4 rounded-lg mb-4">
                    <h4 className="font-semibold text-purple-700 mb-2">Professional Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-500">Teacher ID</label>
                        <p className="font-semibold text-gray-800">{selectedTeacher.teacherId}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-500">Subject</label>
                        <p className="font-semibold text-gray-800">{selectedTeacher.subject}</p>
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-500">Classes Assigned</label>
                        <p className="font-semibold text-gray-800">{selectedTeacher.classes}</p>
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-500 flex items-center gap-2">
                          <FaIdCard className="text-purple-500" />
                          Aadhar ID
                        </label>
                        <p className="font-semibold text-gray-800">{selectedTeacher.aadharId}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-purple-50 to-white p-4 rounded-lg">
                    <h4 className="font-semibold text-purple-700 mb-2">Leave & Contact Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-500">Leave Reason</label>
                        <p className="font-semibold text-gray-800">{selectedTeacher.reason}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-500">Phone Number</label>
                        <p className="font-semibold text-gray-800">{selectedTeacher.phone}</p>
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-500">Emergency Contact</label>
                        <p className="font-semibold text-gray-800">{selectedTeacher.emergency}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PrincipalDashboard;