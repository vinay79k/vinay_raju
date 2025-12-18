import React, { useState, useEffect, useRef } from 'react';
import { 
  Camera, User, CheckCircle, QrCode, Download, Printer, 
  Phone, Mail, MapPin, Calendar, Clock,
  Shield, Users, FileText,
  Smartphone, Briefcase, AlertCircle,
  Upload, X, ArrowRight, ArrowLeft,
  Search, Clock4, CalendarDays, GraduationCap,
  UserCheck, Building2, Heart,
  Users2, ShieldCheck, MailCheck,
  Copy, Check, Home, Building, PhoneCall
} from 'lucide-react';

// Color Scheme Configuration
const COLOR_SCHEME = {
  primary: {
    main: '#3B82F6', // Blue-600
    light: '#60A5FA', // Blue-400
    lighter: '#93C5FD', // Blue-300
    dark: '#2563EB', // Blue-700
    darker: '#1D4ED8', // Blue-800
  },
  secondary: {
    main: '#10B981', // Emerald-500
    light: '#34D399', // Emerald-400
    dark: '#059669', // Emerald-600
  },
  background: {
    main: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    light: '#F8FAFC', // Slate-50
    card: 'rgba(255, 255, 255, 0.95)',
  },
  status: {
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',
  }
};

// Mock data with class/section/roll number
const MOCK_STUDENTS = [
  { 
    id: 1, 
    name: 'Lithish', 
    class: '6', 
    section: 'A', 
    rollNo: '101', 
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80', 
    parentName: 'Kannani', 
    parentMobile: '+91 98765 43210', 
    parentEmail: 'kannani.parent@email.com',
    aadhar: '1234 5678 9012', 
    currentAddress: '123 School Hostel, Residential School Campus\nChennai, Tamil Nadu - 600001',
    permanentAddress: '45 Gandhi Nagar, Main Road\nTrichy, Tamil Nadu - 620001\nIndia',
    dob: '2013-05-15', 
    bloodGroup: 'O+', 
    hostelWing: 'North Wing', 
    roomNo: '201',
    emergencyContact: '+91 98765 43211',
    localGuardian: 'Mr. Rajesh Kumar (Uncle)',
    localGuardianContact: '+91 98765 43212'
  },
  { 
    id: 2, 
    name: 'Priya Sharma', 
    class: '9', 
    section: 'B', 
    rollNo: '205', 
    photo: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80', 
    parentName: 'Mrs. Sharma', 
    parentMobile: '+91 98765 43211', 
    parentEmail: 'sharma.parent@email.com',
    aadhar: '2345 6789 0123', 
    currentAddress: 'Girls Hostel, Room No. 105\nResidential School Campus\nChennai, Tamil Nadu - 600001',
    permanentAddress: '456 Park Street, Andheri West\nMumbai, Maharashtra - 400001',
    dob: '2010-08-22', 
    bloodGroup: 'A+', 
    hostelWing: 'South Wing', 
    roomNo: '105',
    emergencyContact: '+91 98765 43213',
    localGuardian: 'Mr. Arun Mehta (Cousin)',
    localGuardianContact: '+91 98765 43214'
  },
  { 
    id: 3, 
    name: 'Amit Patel', 
    class: '11', 
    section: 'C', 
    rollNo: '312', 
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80', 
    parentName: 'Mr. Patel', 
    parentMobile: '+91 98765 43212', 
    parentEmail: 'patel.parent@email.com',
    aadhar: '3456 7890 1234', 
    currentAddress: 'Boys Hostel, Block C, Room 308\nResidential School Campus\nChennai, Tamil Nadu - 600001',
    permanentAddress: '789 Nehru Road, Connaught Place\nNew Delhi - 110001',
    dob: '2008-03-10', 
    bloodGroup: 'B+', 
    hostelWing: 'East Wing', 
    roomNo: '308',
    emergencyContact: '+91 98765 43215',
    localGuardian: 'Mr. Sunil Verma (Family Friend)',
    localGuardianContact: '+91 98765 43216'
  },
];

const GUARDIAN_TYPES = [
  { id: 'parent', label: 'Parent', description: 'Father/Mother' },
  { id: 'relative', label: 'Relative', description: 'Uncle/Aunt/Grandparent' },
  { id: 'sibling', label: 'Sibling', description: 'Brother/Sister' },
  { id: 'family_friend', label: 'Family Friend', description: 'Trusted family friend' },
  { id: 'other', label: 'Other', description: 'Specify relationship' },
];

const PURPOSE_OPTIONS = [
  { id: 'medical', label: 'Medical Leave' },
  { id: 'family_function', label: 'Family Function' },
  { id: 'emergency', label: 'Emergency' },
  { id: 'personal', label: 'Personal Reason' },
  { id: 'vacation', label: 'Vacation' },
  { id: 'other', label: 'Other' },
];

// School Information
const SCHOOL_INFO = {
  name: 'RESIDENTIAL SCHOOL',
  address: '123 Education Road, Knowledge City, Tamil Nadu - 600001',
  phone: '+91 44 1234 5678',
  emergencyPhone: '+91 98765 43210',
  email: 'info@residentialschool.edu.in',
  principal: 'Dr. Ramesh Kumar',
  website: 'www.residentialschool.edu.in',
  principalPhone: '+91 98765 43212'
};

// Camera Component
const CameraCapture = ({ onCapture, onClose }) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    startCamera();
    return () => {
      stopCamera();
    };
  }, []);

  const startCamera = async () => {
    try {
      const constraints = {
        video: {
          facingMode: 'user',
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      };

      const mediaStream = await navigator.mediaDevices.getUserMedia(constraints);
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      console.error('Camera error:', err);
      setError('Failed to access camera. Please check permissions and try again.');
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      context.drawImage(video, 0, 0, canvas.width, canvas.height);

      const imageDataUrl = canvas.toDataURL('image/jpeg', 0.9);
      stopCamera();
      onCapture(imageDataUrl);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full" style={{ backgroundColor: COLOR_SCHEME.background.card }}>
        <div className="p-4 border-b flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Camera className="w-5 h-5" style={{ color: COLOR_SCHEME.primary.main }} />
            <h3 className="font-semibold text-gray-800">Capture Guardian Photo</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="p-4">
          {error ? (
            <div className="text-center py-6">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3" style={{ backgroundColor: `${COLOR_SCHEME.status.error}20` }}>
                <X className="w-8 h-8" style={{ color: COLOR_SCHEME.status.error }} />
              </div>
              <p className="mb-4" style={{ color: COLOR_SCHEME.status.error }}>{error}</p>
            </div>
          ) : (
            <>
              <div className="relative bg-black rounded-lg overflow-hidden mb-4">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  className="w-full h-64 object-cover"
                />
                <canvas ref={canvasRef} className="hidden" />
              </div>

              <button
                onClick={capturePhoto}
                className="w-full py-3 text-white rounded-lg font-medium transition-all hover:shadow-lg"
                style={{ backgroundColor: COLOR_SCHEME.primary.main }}
                onMouseEnter={(e) => e.target.style.backgroundColor = COLOR_SCHEME.primary.dark}
                onMouseLeave={(e) => e.target.style.backgroundColor = COLOR_SCHEME.primary.main}
              >
                Capture Photo
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// Main Component
const StudentLeaveRequest = () => {
  const [step, setStep] = useState(1);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [guardianType, setGuardianType] = useState('');
  const [otherGuardian, setOtherGuardian] = useState('');
  const [guardianPhoto, setGuardianPhoto] = useState(null);
  const [departureDate, setDepartureDate] = useState('');
  const [departureTime, setDepartureTime] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [returnTime, setReturnTime] = useState('');
  const [purpose, setPurpose] = useState('');
  const [notes, setNotes] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [verificationStatus, setVerificationStatus] = useState('');
  const [filteredStudents, setFilteredStudents] = useState(MOCK_STUDENTS);
  const [gatePass, setGatePass] = useState(null);
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSection, setSelectedSection] = useState('');
  const [gatePassPrinted, setGatePassPrinted] = useState({ school: false, parent: false });
  const [showCamera, setShowCamera] = useState(false);
  const [imageLoadErrors, setImageLoadErrors] = useState({});
  const [copiedToClipboard, setCopiedToClipboard] = useState(false);

  const uniqueClasses = [...new Set(MOCK_STUDENTS.map(s => s.class))].sort();
  const uniqueSections = [...new Set(MOCK_STUDENTS.map(s => s.section))].sort();

  useEffect(() => {
    let filtered = MOCK_STUDENTS;
    
    if (selectedClass) {
      filtered = filtered.filter(s => s.class === selectedClass);
    }
    
    if (selectedSection) {
      filtered = filtered.filter(s => s.section === selectedSection);
    }
    
    if (searchTerm.trim() !== '') {
      filtered = filtered.filter(student =>
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.rollNo.toString().includes(searchTerm)
      );
    }
    
    setFilteredStudents(filtered);
  }, [selectedClass, selectedSection, searchTerm]);

  useEffect(() => {
    if (selectedStudent) {
      const today = new Date().toISOString().split('T')[0];
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const tomorrowStr = tomorrow.toISOString().split('T')[0];
      
      setDepartureDate(today);
      setDepartureTime('10:00');
      setReturnDate(tomorrowStr);
      setReturnTime('17:00');
    }
  }, [selectedStudent]);

  const handleImageError = (studentId) => {
    setImageLoadErrors(prev => ({
      ...prev,
      [studentId]: true
    }));
  };

  const getStudentPhoto = (student) => {
    if (imageLoadErrors[student.id]) {
      const fallbackImages = {
        1: 'https://cdn.pixabay.com/photo/2016/08/08/09/17/avatar-1577909_1280.png',
        2: 'https://cdn.pixabay.com/photo/2016/08/08/09/17/avatar-1577909_1280.png',
        3: 'https://cdn.pixabay.com/photo/2016/08/08/09/17/avatar-1577909_1280.png'
      };
      return fallbackImages[student.id] || 'https://cdn.pixabay.com/photo/2016/08/08/09/17/avatar-1577909_1280.png';
    }
    return student.photo;
  };

  const handleSelectStudent = (student) => {
    setSelectedStudent(student);
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('File size should be less than 5MB');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        setGuardianPhoto(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCameraCapture = () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      alert('Camera access is not supported in your browser');
      return;
    }
    setShowCamera(true);
  };

  const handleCapturePhoto = (photoDataUrl) => {
    setGuardianPhoto(photoDataUrl);
    setShowCamera(false);
  };

  const handleSendOTP = () => {
    if (!selectedStudent?.parentMobile) {
      alert('Please select a student first');
      return;
    }
    const mockOTP = Math.floor(100000 + Math.random() * 900000).toString();
    console.log(`OTP sent to ${selectedStudent.parentMobile}: ${mockOTP}`);
    setOtpSent(true);
    setVerificationStatus('OTP sent to parent');
  };

  const handleVerifyOTP = () => {
    if (otp.length === 6) {
      setVerificationStatus('OTP verified and parent confirmed');
      setTimeout(() => {
        handleGenerateGatePass();
      }, 500);
    } else {
      alert('Please enter a valid 6-digit OTP');
    }
  };

  const handleGenerateGatePass = () => {
    const timestamp = new Date();
    const passId = `GP${timestamp.getFullYear()}-${String(timestamp.getMonth() + 1).padStart(2, '0')}${String(timestamp.getDate()).padStart(2, '0')}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`;
    
    const newGatePass = {
      id: passId,
      studentName: selectedStudent.name,
      studentClass: `${selectedStudent.class} - ${selectedStudent.section}`,
      rollNo: selectedStudent.rollNo,
      guardianName: selectedStudent.parentName,
      guardianType: guardianType === 'other' ? otherGuardian : GUARDIAN_TYPES.find(g => g.id === guardianType)?.label,
      guardianPhoto: guardianPhoto,
      contact: selectedStudent.parentMobile,
      aadhar: selectedStudent.aadhar,
      email: selectedStudent.parentEmail,
      currentAddress: selectedStudent.currentAddress,
      permanentAddress: selectedStudent.permanentAddress,
      emergencyContact: selectedStudent.emergencyContact,
      localGuardian: selectedStudent.localGuardian,
      localGuardianContact: selectedStudent.localGuardianContact,
      departure: departureDate,
      departureTime: departureTime,
      return: returnDate,
      returnTime: returnTime,
      purpose: PURPOSE_OPTIONS.find(p => p.id === purpose)?.label || purpose,
      additionalNotes: notes,
      issuedBy: 'saranya',
      issuedTime: timestamp.toLocaleTimeString('en-IN', { hour12: true }),
      issuedDate: timestamp.toLocaleDateString('en-IN'),
      schoolInfo: SCHOOL_INFO,
      studentDetails: {
        dob: selectedStudent.dob,
        bloodGroup: selectedStudent.bloodGroup,
        hostelWing: selectedStudent.hostelWing,
        roomNo: selectedStudent.roomNo
      }
    };
    setGatePass(newGatePass);
    setStep(4);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      weekday: 'short',
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const formatTime = (timeString) => {
    const [hours, minutes] = timeString.split(':');
    const date = new Date();
    date.setHours(hours, minutes);
    return date.toLocaleTimeString('en-IN', { hour12: true, hour: '2-digit', minute: '2-digit' });
  };

  const handlePrintGatePass = (type) => {
    if (type === 'school') {
      setGatePassPrinted(prev => ({ ...prev, school: true }));
    } else {
      setGatePassPrinted(prev => ({ ...prev, parent: true }));
    }
    setTimeout(() => {
      window.print();
    }, 100);
  };

  const handleCopyToClipboard = () => {
    const passText = `
Gate Pass ID: ${gatePass?.id}
Student: ${gatePass?.studentName}
Class: ${gatePass?.studentClass}
Guardian: ${gatePass?.guardianName}
Departure: ${formatDate(gatePass?.departure)} at ${formatTime(gatePass?.departureTime)}
Return: ${formatDate(gatePass?.return)} at ${formatTime(gatePass?.returnTime)}
Purpose: ${gatePass?.purpose}
    `;
    
    navigator.clipboard.writeText(passText).then(() => {
      setCopiedToClipboard(true);
      setTimeout(() => setCopiedToClipboard(false), 2000);
    });
  };

  const renderStep1 = () => (
    <div className="max-w-4xl mx-auto">
      <div className="rounded-xl shadow-lg p-6" style={{ backgroundColor: COLOR_SCHEME.background.card }}>
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-2">Select Student</h2>
          <p className="text-gray-600 mb-6">Search and select student for gate pass</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by name or roll no"
                className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
            </div>
            
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            >
              <option value="">All Classes</option>
              {uniqueClasses.map(cls => (
                <option key={cls} value={cls}>Class {cls}</option>
              ))}
            </select>
            
            <select
              value={selectedSection}
              onChange={(e) => setSelectedSection(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            >
              <option value="">All Sections</option>
              {uniqueSections.map(sec => (
                <option key={sec} value={sec}>Section {sec}</option>
              ))}
            </select>
          </div>

          <div className="space-y-3">
            {filteredStudents.map((student) => (
              <div
                key={student.id}
                className={`p-4 border rounded-lg cursor-pointer transition-all hover:shadow-md ${
                  selectedStudent?.id === student.id 
                    ? 'border-blue-500 ring-1 ring-blue-500' 
                    : 'border-gray-200 hover:border-blue-300'
                }`}
                onClick={() => handleSelectStudent(student)}
                style={{ 
                  backgroundColor: selectedStudent?.id === student.id 
                    ? `${COLOR_SCHEME.primary.main}15` 
                    : 'white' 
                }}
              >
                <div className="flex items-center space-x-4">
                  <img 
                    src={getStudentPhoto(student)}
                    alt={student.name}
                    className="w-12 h-12 rounded-lg border border-gray-200"
                    onError={() => handleImageError(student.id)}
                  />
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-gray-800">{student.name}</h3>
                        <div className="flex items-center space-x-3 mt-1">
                          <span className="text-sm text-gray-600">Class {student.class} - {student.section}</span>
                          <span className="text-sm text-gray-500">Roll No: {student.rollNo}</span>
                        </div>
                      </div>
                      {selectedStudent?.id === student.id && (
                        <CheckCircle className="w-5 h-5" style={{ color: COLOR_SCHEME.secondary.main }} />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {filteredStudents.length === 0 && (
              <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-lg" style={{ backgroundColor: `${COLOR_SCHEME.primary.main}05` }}>
                <Users className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-500">No students found</p>
              </div>
            )}
          </div>
        </div>

        <div className="flex justify-end">
          <button
            onClick={() => selectedStudent && setStep(2)}
            disabled={!selectedStudent}
            className={`px-6 py-2.5 rounded-lg font-medium transition-all ${
              selectedStudent 
                ? 'text-white hover:shadow-lg' 
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
            style={{ 
              backgroundColor: selectedStudent ? COLOR_SCHEME.primary.main : undefined 
            }}
            onMouseEnter={(e) => {
              if (selectedStudent) {
                e.target.style.backgroundColor = COLOR_SCHEME.primary.dark;
              }
            }}
            onMouseLeave={(e) => {
              if (selectedStudent) {
                e.target.style.backgroundColor = COLOR_SCHEME.primary.main;
              }
            }}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="max-w-4xl mx-auto">
      <div className="rounded-xl shadow-lg p-6" style={{ backgroundColor: COLOR_SCHEME.background.card }}>
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Guardian & Leave Details</h2>
          
          <div className="space-y-6">
            {/* Selected Student Info */}
            {selectedStudent && (
              <div className="p-4 rounded-lg" style={{ backgroundColor: `${COLOR_SCHEME.primary.main}10` }}>
                <div className="flex items-center space-x-4">
                  <img
                    src={getStudentPhoto(selectedStudent)}
                    alt={selectedStudent.name}
                    className="w-16 h-16 rounded-lg border border-gray-300"
                  />
                  <div>
                    <h3 className="font-semibold text-gray-800">{selectedStudent.name}</h3>
                    <p className="text-sm text-gray-600">Class {selectedStudent.class} - {selectedStudent.section} | Roll No: {selectedStudent.rollNo}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Guardian Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Guardian Type *</label>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                {GUARDIAN_TYPES.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setGuardianType(type.id)}
                    className={`p-3 border rounded-lg text-sm transition-all ${
                      guardianType === type.id
                        ? 'text-white'
                        : 'border-gray-300 hover:border-gray-400 text-gray-700'
                    }`}
                    style={{ 
                      backgroundColor: guardianType === type.id ? COLOR_SCHEME.primary.main : 'white',
                      borderColor: guardianType === type.id ? COLOR_SCHEME.primary.main : undefined
                    }}
                    onMouseEnter={(e) => {
                      if (guardianType !== type.id) {
                        e.target.style.backgroundColor = `${COLOR_SCHEME.primary.main}10`;
                        e.target.style.borderColor = COLOR_SCHEME.primary.light;
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (guardianType !== type.id) {
                        e.target.style.backgroundColor = 'white';
                        e.target.style.borderColor = '#D1D5DB';
                      }
                    }}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            {guardianType === 'other' && (
              <div>
                <input
                  type="text"
                  value={otherGuardian}
                  onChange={(e) => setOtherGuardian(e.target.value)}
                  placeholder="Specify relationship"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  required
                />
              </div>
            )}

            {/* Guardian Photo */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Guardian Photo *</label>
              <div className="flex items-center space-x-4">
                {guardianPhoto ? (
                  <div className="relative">
                    <img
                      src={guardianPhoto}
                      alt="Guardian"
                      className="w-24 h-24 rounded-lg border border-gray-300 object-cover"
                    />
                    <button
                      onClick={() => setGuardianPhoto(null)}
                      className="absolute -top-2 -right-2 text-white rounded-full p-1 hover:shadow-md transition-all"
                      style={{ backgroundColor: COLOR_SCHEME.status.error }}
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ) : (
                  <div className="w-24 h-24 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center" style={{ backgroundColor: `${COLOR_SCHEME.primary.main}05` }}>
                    <User className="w-8 h-8 text-gray-400" />
                  </div>
                )}
                <div className="space-y-2">
                  <button
                    onClick={handleCameraCapture}
                    className="px-4 py-2 text-white rounded-lg text-sm font-medium transition-all hover:shadow-md"
                    style={{ backgroundColor: COLOR_SCHEME.primary.main }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = COLOR_SCHEME.primary.dark}
                    onMouseLeave={(e) => e.target.style.backgroundColor = COLOR_SCHEME.primary.main}
                  >
                    Capture Photo
                  </button>
                  <label className="block">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                    <div className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer text-sm font-medium transition-all">
                      Upload Photo
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Leave Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Departure Date *</label>
                <input
                  type="date"
                  value={departureDate}
                  onChange={(e) => setDepartureDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Departure Time *</label>
                <input
                  type="time"
                  value={departureTime}
                  onChange={(e) => setDepartureTime(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Return Date *</label>
                <input
                  type="date"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  required
                  min={departureDate}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Return Time *</label>
                <input
                  type="time"
                  value={returnTime}
                  onChange={(e) => setReturnTime(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  required
                />
              </div>
            </div>

            {/* Purpose */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Purpose of Leave *</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {PURPOSE_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => setPurpose(option.id)}
                    className={`p-3 border rounded-lg text-sm transition-all ${
                      purpose === option.id
                        ? 'text-white'
                        : 'border-gray-300 hover:border-gray-400 text-gray-700'
                    }`}
                    style={{ 
                      backgroundColor: purpose === option.id ? COLOR_SCHEME.primary.main : 'white',
                      borderColor: purpose === option.id ? COLOR_SCHEME.primary.main : undefined
                    }}
                    onMouseEnter={(e) => {
                      if (purpose !== option.id) {
                        e.target.style.backgroundColor = `${COLOR_SCHEME.primary.main}10`;
                        e.target.style.borderColor = COLOR_SCHEME.primary.light;
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (purpose !== option.id) {
                        e.target.style.backgroundColor = 'white';
                        e.target.style.borderColor = '#D1D5DB';
                      }
                    }}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Additional Notes</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows="3"
                placeholder="Any additional information..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none transition-all"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-between">
          <button
            onClick={() => setStep(1)}
            className="px-5 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all"
          >
            Back
          </button>
          <button
            onClick={() => setStep(3)}
            disabled={!guardianType || !guardianPhoto || !departureDate || !departureTime || !returnDate || !returnTime || !purpose}
            className={`px-6 py-2.5 rounded-lg font-medium transition-all ${
              guardianType && guardianPhoto && departureDate && departureTime && returnDate && returnTime && purpose
                ? 'text-white hover:shadow-lg'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
            style={{ 
              backgroundColor: guardianType && guardianPhoto && departureDate && departureTime && returnDate && returnTime && purpose 
                ? COLOR_SCHEME.primary.main 
                : undefined 
            }}
            onMouseEnter={(e) => {
              if (guardianType && guardianPhoto && departureDate && departureTime && returnDate && returnTime && purpose) {
                e.target.style.backgroundColor = COLOR_SCHEME.primary.dark;
              }
            }}
            onMouseLeave={(e) => {
              if (guardianType && guardianPhoto && departureDate && departureTime && returnDate && returnTime && purpose) {
                e.target.style.backgroundColor = COLOR_SCHEME.primary.main;
              }
            }}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="max-w-md mx-auto">
      <div className="rounded-xl shadow-lg p-6" style={{ backgroundColor: COLOR_SCHEME.background.card }}>
        <div className="mb-6">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: `${COLOR_SCHEME.primary.main}20` }}>
              <CheckCircle className="w-8 h-8" style={{ color: COLOR_SCHEME.primary.main }} />
            </div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">OTP Verification</h2>
            <p className="text-gray-600">OTP will be sent to parent's mobile number</p>
          </div>

          <div className="rounded-lg p-4 mb-6" style={{ backgroundColor: `${COLOR_SCHEME.primary.main}10` }}>
            <h3 className="font-medium text-gray-800 mb-2">Parent Details</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Parent:</span>
                <span className="font-medium">{selectedStudent?.parentName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Mobile:</span>
                <span className="font-medium">{selectedStudent?.parentMobile}</span>
              </div>
            </div>
          </div>

          <div>
            <button
              onClick={handleSendOTP}
              disabled={otpSent}
              className={`w-full py-3 rounded-lg font-medium mb-4 transition-all ${
                otpSent 
                  ? 'bg-gray-100 text-gray-500'
                  : 'text-white hover:shadow-md'
              }`}
              style={{ 
                backgroundColor: !otpSent ? COLOR_SCHEME.primary.main : undefined 
              }}
              onMouseEnter={(e) => {
                if (!otpSent) {
                  e.target.style.backgroundColor = COLOR_SCHEME.primary.dark;
                }
              }}
              onMouseLeave={(e) => {
                if (!otpSent) {
                  e.target.style.backgroundColor = COLOR_SCHEME.primary.main;
                }
              }}
            >
              {otpSent ? 'OTP Sent' : 'Send OTP to Parent'}
            </button>
            
            {otpSent && (
              <div className="animate-fadeIn">
                <label className="block text-sm font-medium text-gray-700 mb-2">Enter 6-digit OTP</label>
                <div className="flex space-x-3">
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="Enter OTP"
                    className="flex-1 px-3 py-2.5 border border-gray-300 rounded-lg text-center font-medium text-lg tracking-widest focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                  <button
                    onClick={handleVerifyOTP}
                    className="px-6 text-white rounded-lg hover:shadow-md font-medium transition-all"
                    style={{ backgroundColor: COLOR_SCHEME.secondary.main }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = COLOR_SCHEME.secondary.dark}
                    onMouseLeave={(e) => e.target.style.backgroundColor = COLOR_SCHEME.secondary.main}
                  >
                    Verify
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-2">Enter the OTP sent to parent's mobile</p>
              </div>
            )}
          </div>
        </div>

        <div className="flex justify-between">
          <button
            onClick={() => setStep(2)}
            className="px-5 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all"
          >
            Back
          </button>
          <button
            onClick={handleGenerateGatePass}
            disabled={!verificationStatus.includes('verified')}
            className={`px-6 py-2.5 rounded-lg font-medium transition-all ${
              verificationStatus.includes('verified')
                ? 'text-white hover:shadow-md'
                : 'bg-gray-100 text-gray-400'
            }`}
            style={{ 
              backgroundColor: verificationStatus.includes('verified') ? COLOR_SCHEME.secondary.main : undefined 
            }}
            onMouseEnter={(e) => {
              if (verificationStatus.includes('verified')) {
                e.target.style.backgroundColor = COLOR_SCHEME.secondary.dark;
              }
            }}
            onMouseLeave={(e) => {
              if (verificationStatus.includes('verified')) {
                e.target.style.backgroundColor = COLOR_SCHEME.secondary.main;
              }
            }}
          >
            Generate Gate Pass
          </button>
        </div>
      </div>
    </div>
  );

  const GatePassPreview = ({ isParentCopy = false }) => {
    if (!gatePass) return null;
    
    const isPrinted = isParentCopy ? gatePassPrinted.parent : gatePassPrinted.school;

    return (
      <div 
        className="rounded-xl shadow-lg overflow-hidden border border-gray-200 print:shadow-none print:border-0"
        style={{ 
          maxWidth: '500px', 
          margin: '0 auto',
          backgroundColor: COLOR_SCHEME.background.card 
        }}
      >
        {/* Header */}
        <div className="p-6 text-center text-white" style={{ backgroundColor: COLOR_SCHEME.primary.main }}>
          <div className="mb-4">
            <Building2 className="w-10 h-10 mx-auto mb-2" />
            <h1 className="text-2xl font-bold">RESIDENTIAL SCHOOL</h1>
            <p className="text-sm opacity-90 mt-1">
              OFFICIAL GATE PASS ({isParentCopy ? 'PARENT COPY' : 'SCHOOL COPY'})
            </p>
          </div>
          
          <div className="inline-block backdrop-blur-sm px-4 py-2 rounded-lg" style={{ backgroundColor: `${COLOR_SCHEME.primary.dark}80` }}>
            <div className="font-mono font-bold text-lg">{gatePass.id}</div>
            <div className="text-xs opacity-80">SCAN AT GATE</div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Student Information */}
          <div className="mb-6">
            <div className="flex items-center mb-4 pb-2 border-b" style={{ borderColor: `${COLOR_SCHEME.primary.main}40` }}>
              <User className="w-5 h-5 mr-2" style={{ color: COLOR_SCHEME.primary.main }} />
              <h2 className="text-lg font-semibold text-gray-800">Student Information</h2>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Full Name</span>
                <span className="font-semibold text-gray-800">{gatePass.studentName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Class & Section</span>
                <span className="font-semibold text-gray-800">{gatePass.studentClass}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Roll Number</span>
                <span className="font-semibold text-gray-800">{gatePass.rollNo}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Date of Birth</span>
                <span className="font-semibold text-gray-800">{formatDate(gatePass.dob)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Blood Group</span>
                <span className="font-semibold text-gray-800">{gatePass.bloodGroup}</span>
              </div>
            </div>
          </div>

          {/* Guardian Information */}
          <div className="mb-6">
            <div className="flex items-center mb-4 pb-2 border-b" style={{ borderColor: `${COLOR_SCHEME.primary.main}40` }}>
              <Shield className="w-5 h-5 mr-2" style={{ color: COLOR_SCHEME.primary.main }} />
              <h2 className="text-lg font-semibold text-gray-800">Guardian Information</h2>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Guardian Name</span>
                <span className="font-semibold text-gray-800">{gatePass.guardianName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Relationship</span>
                <span className="font-semibold text-gray-800">{gatePass.guardianType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Contact Number</span>
                <span className="font-semibold text-gray-800">{gatePass.contact}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Email Address</span>
                <span className="font-semibold text-gray-800">{gatePass.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Aadhar Number</span>
                <span className="font-semibold text-gray-800">{gatePass.aadhar}</span>
              </div>
            </div>
          </div>

          {/* Address Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="p-3 rounded-lg border" style={{ borderColor: COLOR_SCHEME.primary.light, backgroundColor: `${COLOR_SCHEME.primary.main}10` }}>
              <h4 className="font-bold text-gray-800 mb-2 flex items-center text-sm">
                <Home className="w-4 h-4 mr-2" style={{ color: COLOR_SCHEME.primary.main }} />
                Current Address (Local)
              </h4>
              <div className="text-gray-700 text-sm">
                {gatePass.currentAddress.split('\n').map((line, index) => (
                  <p key={index}>{line}</p>
                ))}
              </div>
              <div className="mt-2 flex items-center text-xs text-gray-600">
                <Building className="w-3 h-3 mr-1" />
                Hostel: {gatePass.studentDetails.hostelWing} - Room {gatePass.studentDetails.roomNo}
              </div>
            </div>

            <div className="p-3 rounded-lg border" style={{ borderColor: COLOR_SCHEME.secondary.light, backgroundColor: `${COLOR_SCHEME.secondary.main}10` }}>
              <h4 className="font-bold text-gray-800 mb-2 flex items-center text-sm">
                <MapPin className="w-4 h-4 mr-2" style={{ color: COLOR_SCHEME.secondary.main }} />
                Permanent Address
              </h4>
              <div className="text-gray-700 text-sm">
                {gatePass.permanentAddress.split('\n').map((line, index) => (
                  <p key={index}>{line}</p>
                ))}
              </div>
              <div className="mt-2 flex items-center text-xs text-gray-600">
                <PhoneCall className="w-3 h-3 mr-1" />
                Emergency: {gatePass.emergencyContact}
              </div>
            </div>
          </div>

          {/* Leave Details */}
          <div className="mb-6 grid grid-cols-2 gap-4">
            <div className="text-center p-3 rounded-lg border" style={{ borderColor: COLOR_SCHEME.primary.light, backgroundColor: `${COLOR_SCHEME.primary.main}10` }}>
              <div className="text-sm text-gray-600 mb-1">Departure</div>
              <div className="font-bold text-gray-900 text-lg mb-1">{formatDate(gatePass.departure)}</div>
              <div className="text-sm font-medium text-gray-800">{formatTime(gatePass.departureTime)}</div>
            </div>
            <div className="text-center p-3 rounded-lg border" style={{ borderColor: COLOR_SCHEME.secondary.light, backgroundColor: `${COLOR_SCHEME.secondary.main}10` }}>
              <div className="text-sm text-gray-600 mb-1">Return</div>
              <div className="font-bold text-gray-900 text-lg mb-1">{formatDate(gatePass.return)}</div>
              <div className="text-sm font-medium text-gray-800">{formatTime(gatePass.returnTime)}</div>
            </div>
          </div>

          {/* Purpose */}
          <div className="mb-6">
            <div className="flex items-center mb-2">
              <Briefcase className="w-4 h-4 mr-2" style={{ color: COLOR_SCHEME.primary.main }} />
              <span className="text-gray-600">Purpose</span>
            </div>
            <div className="p-3 rounded-lg font-medium border" style={{ borderColor: COLOR_SCHEME.primary.light, backgroundColor: `${COLOR_SCHEME.primary.main}10` }}>
              {gatePass.purpose}
            </div>
            {gatePass.additionalNotes && (
              <div className="mt-3 text-sm text-gray-600">
                <span className="font-medium">Notes:</span> {gatePass.additionalNotes}
              </div>
            )}
          </div>

          {/* Local Contact */}
          <div className="mb-6 p-3 rounded-lg border border-gray-200 bg-gray-50">
            <h4 className="font-bold text-gray-800 mb-2 text-sm">Local Contact</h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <div className="text-gray-600">Local Guardian:</div>
                <div className="font-semibold text-gray-800">{gatePass.localGuardian}</div>
              </div>
              <div>
                <div className="text-gray-600">Contact:</div>
                <div className="font-semibold text-gray-800">{gatePass.localGuardianContact}</div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="border-t border-gray-300 pt-4">
            <div className="flex justify-between items-center mb-4">
              <div>
                <div className="text-sm text-gray-600">Issued by</div>
                <div className="font-medium text-gray-800">{gatePass.issuedBy}</div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-600">{gatePass.issuedDate}</div>
                <div className="text-sm text-gray-600">{gatePass.issuedTime}</div>
              </div>
            </div>

            <div className="flex justify-center space-x-4">
              {gatePass.guardianPhoto && (
                <div className="text-center">
                  <img
                    src={gatePass.guardianPhoto}
                    alt="Guardian"
                    className="w-16 h-16 rounded-lg border border-blue-300 mx-auto mb-1"
                    style={{ borderColor: COLOR_SCHEME.primary.main }}
                  />
                  <span className="text-xs text-gray-500">Guardian Photo</span>
                </div>
              )}
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-1 flex items-center justify-center rounded-lg" style={{ backgroundColor: COLOR_SCHEME.primary.main }}>
                  <QrCode className="w-8 h-8 text-white" />
                </div>
                <span className="text-xs text-gray-500">QR Code</span>
              </div>
            </div>

            <div className="mt-4 text-center">
              <div className="inline-block px-4 py-1 rounded text-xs font-medium text-white" style={{ backgroundColor: COLOR_SCHEME.primary.dark }}>
                {isParentCopy ? 'KEEP FOR YOUR RECORDS' : 'SCHOOL COPY - RETAIN AT GATE'}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderStep4 = () => (
    <div className="max-w-6xl mx-auto">
      {/* Success Message */}
      <div className="rounded-xl shadow-lg p-6 mb-6" style={{ backgroundColor: COLOR_SCHEME.background.card }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: `${COLOR_SCHEME.secondary.main}20` }}>
              <CheckCircle className="w-6 h-6" style={{ color: COLOR_SCHEME.secondary.main }} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800">Leave Approved Successfully</h2>
              <p className="text-gray-600">OTP verified and parent confirmed the guardian.</p>
            </div>
          </div>
          
          <button
            onClick={handleCopyToClipboard}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all duration-300 flex items-center space-x-2"
          >
            {copiedToClipboard ? (
              <>
                <Check className="w-5 h-5" style={{ color: COLOR_SCHEME.secondary.main }} />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-5 h-5" />
                <span>Copy Details</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Gate Pass Copies */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">School Copy</h3>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => handlePrintGatePass('school')}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                  gatePassPrinted.school
                    ? 'text-white'
                    : 'text-white hover:shadow-md'
                }`}
                style={{ 
                  backgroundColor: gatePassPrinted.school ? COLOR_SCHEME.secondary.main : COLOR_SCHEME.primary.main 
                }}
                onMouseEnter={(e) => {
                  if (!gatePassPrinted.school) {
                    e.target.style.backgroundColor = COLOR_SCHEME.primary.dark;
                  }
                }}
                onMouseLeave={(e) => {
                  if (!gatePassPrinted.school) {
                    e.target.style.backgroundColor = COLOR_SCHEME.primary.main;
                  }
                }}
              >
                {gatePassPrinted.school ? '✓ Printed' : 'Print'}
              </button>
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm transition-all">
                Download
              </button>
            </div>
          </div>
          <GatePassPreview isParentCopy={false} />
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Parent Copy</h3>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => handlePrintGatePass('parent')}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                  gatePassPrinted.parent
                    ? 'text-white'
                    : 'text-white hover:shadow-md'
                }`}
                style={{ 
                  backgroundColor: gatePassPrinted.parent ? COLOR_SCHEME.secondary.main : COLOR_SCHEME.secondary.main 
                }}
                onMouseEnter={(e) => {
                  if (!gatePassPrinted.parent) {
                    e.target.style.backgroundColor = COLOR_SCHEME.secondary.dark;
                  }
                }}
                onMouseLeave={(e) => {
                  if (!gatePassPrinted.parent) {
                    e.target.style.backgroundColor = COLOR_SCHEME.secondary.main;
                  }
                }}
              >
                {gatePassPrinted.parent ? '✓ Printed' : 'Print'}
              </button>
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm transition-all">
                Email
              </button>
            </div>
          </div>
          <GatePassPreview isParentCopy={true} />
        </div>
      </div>

      {/* New Request Button */}
      <div className="text-center">
        <button
          onClick={() => {
            setGatePass(null);
            setStep(1);
            setSelectedStudent(null);
            setGuardianType('');
            setGuardianPhoto(null);
            setOtpSent(false);
            setOtp('');
            setVerificationStatus('');
            setGatePassPrinted({ school: false, parent: false });
          }}
          className="px-6 py-3 text-white rounded-lg hover:shadow-md font-medium transition-all"
          style={{ backgroundColor: COLOR_SCHEME.primary.main }}
          onMouseEnter={(e) => e.target.style.backgroundColor = COLOR_SCHEME.primary.dark}
          onMouseLeave={(e) => e.target.style.backgroundColor = COLOR_SCHEME.primary.main}
        >
          Create New Leave Request
        </button>
      </div>
    </div>
  );

  const renderCurrentStep = () => {
    switch (step) {
      case 1:
        return renderStep1();
      case 2:
        return renderStep2();
      case 3:
        return renderStep3();
      case 4:
        return renderStep4();
      default:
        return renderStep1();
    }
  };

  return (
    <div 
      className="min-h-screen p-4 md:p-6"
      style={{ background: COLOR_SCHEME.background.main }}
    >
      {showCamera && (
        <CameraCapture
          onCapture={handleCapturePhoto}
          onClose={() => setShowCamera(false)}
        />
      )}
      
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <div className="flex items-center space-x-3 mb-3">
            <div className="p-2 rounded-lg" style={{ backgroundColor: COLOR_SCHEME.primary.main }}>
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white">Residential School Gate Pass</h1>
          </div>
          <p className="text-white/90">Secure leave management system for students</p>
        </header>
        
        <div className="mb-6">
          <div className="flex justify-center space-x-1 mb-4">
            {[1, 2, 3, 4].map((stepNum) => (
              <React.Fragment key={stepNum}>
                <div className={`flex flex-col items-center ${
                  stepNum <= step ? 'text-white' : 'text-white/70'
                }`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                    stepNum <= step 
                      ? stepNum === step 
                        ? 'ring-2 ring-white ring-offset-2' 
                        : ''
                      : ''
                  }`}
                  style={{ 
                    backgroundColor: stepNum <= step 
                      ? stepNum === step 
                        ? COLOR_SCHEME.primary.main
                        : stepNum < step
                        ? COLOR_SCHEME.secondary.main
                        : 'white'
                      : 'rgba(255,255,255,0.2)',
                    color: stepNum <= step 
                      ? stepNum === step || stepNum < step
                        ? 'white'
                        : COLOR_SCHEME.primary.main
                      : 'white'
                  }}
                  >
                    {stepNum < step ? '✓' : stepNum}
                  </div>
                  <span className="text-xs mt-1">
                    {stepNum === 1 && 'Select Student'}
                    {stepNum === 2 && 'Details'}
                    {stepNum === 3 && 'Verify'}
                    {stepNum === 4 && 'Pass'}
                  </span>
                </div>
                {stepNum < 4 && (
                  <div className={`w-12 h-0.5 self-center transition-all ${
                    stepNum < step ? 'bg-white' : 'bg-white/30'
                  }`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
        
        {renderCurrentStep()}
      </div>
    </div>
  );
};

export default StudentLeaveRequest;