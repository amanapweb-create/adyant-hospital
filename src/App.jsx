import React, { useState, useEffect } from 'react';
import {
  Phone,
  MapPin,
  Clock,
  Calendar,
  Search,
  CheckCircle2,
  Stethoscope,
  HeartPulse,
  Eye,
  Bone,
  Ear,
  Smile,
  ShieldCheck,
  Award,
  Building2,
  Users,
  Menu,
  X,
  ArrowRight,
  LayoutDashboard,
  UserPlus,
  ExternalLink,
  MessageCircle,
  Activity,
  Lock,
  LogOut,
  Copy,
  Check,
  Sparkles,
  KeyRound,
  AlertCircle,
  FileCheck2,
  Microscope,
  Ambulance,
  BadgeCheck,
  Quote,
  Star
} from 'lucide-react';

const INITIAL_DOCTORS = [
  {
    id: 'doc-1',
    name: 'Dr. Richa Mishra',
    qualification: 'MBBS, MS (Chairperson & Senior Consultant)',
    department: 'Gynecology & Obstetrics',
    timing: '10:00 AM - 02:00 PM',
    experience: '20+ Yrs',
    available: true
  },
  {
    id: 'doc-2',
    name: 'Dr. Arvind Verma',
    qualification: 'MBBS, MS (Orthopedics)',
    department: 'Orthopedics & Joint Care',
    timing: '11:00 AM - 04:00 PM',
    experience: '14+ Yrs',
    available: true
  },
  {
    id: 'doc-3',
    name: 'Dr. Sneha Srivastava',
    qualification: 'MBBS, MD (Ophthalmology)',
    department: 'Ophthalmology (Eye Care)',
    timing: '10:30 AM - 03:30 PM',
    experience: '11+ Yrs',
    available: true
  },
  {
    id: 'doc-4',
    name: 'Dr. Rajeev Tiwari',
    qualification: 'MBBS, MD (General Medicine)',
    department: 'General Medicine & Surgery',
    timing: '09:00 AM - 05:00 PM',
    experience: '16+ Yrs',
    available: true
  },
  {
    id: 'doc-5',
    name: 'Dr. Nidhi Sharma',
    qualification: 'MBBS, MS (ENT)',
    department: 'ENT (Ear, Nose & Throat)',
    timing: '12:00 PM - 04:00 PM',
    experience: '9+ Yrs',
    available: false
  },
  {
    id: 'doc-6',
    name: 'Dr. Kunal Rastogi',
    qualification: 'BDS, MDS (Dental Surgery)',
    department: 'Dental & Oral Care',
    timing: '10:00 AM - 06:00 PM',
    experience: '8+ Yrs',
    available: true
  }
];

const INITIAL_APPOINTMENTS = [
  {
    id: 'ADY-2026-101',
    patientName: 'Ramesh Chandra',
    phone: '9839124510',
    department: 'Orthopedics & Joint Care',
    doctor: 'Dr. Arvind Verma',
    date: '2026-12-17',
    status: 'Confirmed',
    createdAt: '16 Dec 2026'
  },
  {
    id: 'ADY-2026-102',
    patientName: 'Priya Singh',
    phone: '9415087621',
    department: 'Gynecology & Obstetrics',
    doctor: 'Dr. Richa Mishra',
    date: '2026-12-17',
    status: 'Pending',
    createdAt: '16 Dec 2026'
  },
  {
    id: 'ADY-2026-103',
    patientName: 'Mohammad Tariq',
    phone: '8004512398',
    department: 'Ophthalmology (Eye Care)',
    doctor: 'Dr. Sneha Srivastava',
    date: '2026-12-18',
    status: 'Pending',
    createdAt: '16 Dec 2026'
  }
];

const DEPARTMENTS = [
  {
    title: 'Gynecology & Obstetrics',
    desc: 'Comprehensive maternal care, high-risk pregnancy management, painless delivery, and women wellness.',
    icon: HeartPulse,
    grad: 'from-rose-500 to-pink-500',
    glow: 'shadow-rose-500/30',
    tint: 'from-rose-50/80'
  },
  {
    title: 'Orthopedics & Joint Care',
    desc: 'Advanced fracture management, joint replacement consultation, spine care, and sports injury rehabilitation.',
    icon: Bone,
    grad: 'from-amber-500 to-orange-500',
    glow: 'shadow-amber-500/30',
    tint: 'from-amber-50/80'
  },
  {
    title: 'Ophthalmology (Eye Care)',
    desc: 'Computerized vision testing, cataract evaluation, glaucoma screening, and complete ocular diagnostics.',
    icon: Eye,
    grad: 'from-sky-500 to-cyan-500',
    glow: 'shadow-sky-500/30',
    tint: 'from-sky-50/80'
  },
  {
    title: 'General Medicine & Surgery',
    desc: '24x7 acute medical care, diabetes & hypertension management, and minimally invasive surgical procedures.',
    icon: Stethoscope,
    grad: 'from-[#1D63DC] to-indigo-600',
    glow: 'shadow-blue-600/30',
    tint: 'from-blue-50/80'
  },
  {
    title: 'ENT (Ear, Nose & Throat)',
    desc: 'Microscopic ear examinations, sinusitis treatment, voice disorder therapy, and pediatric ENT care.',
    icon: Ear,
    grad: 'from-violet-500 to-purple-600',
    glow: 'shadow-violet-500/30',
    tint: 'from-violet-50/80'
  },
  {
    title: 'Dental & Oral Care',
    desc: 'Painless root canal treatments, cosmetic dentistry, implants, and preventive oral hygiene clinics.',
    icon: Smile,
    grad: 'from-emerald-500 to-teal-500',
    glow: 'shadow-emerald-500/30',
    tint: 'from-emerald-50/80'
  }
];

const PATIENT_SERVICES = [
  {
    title: '24×7 Trauma & ICU',
    desc: 'Rapid emergency triage, ventilator-equipped ICU beds, and round-the-clock critical care specialists.',
    icon: Ambulance,
    grad: 'from-rose-500 to-red-600'
  },
  {
    title: 'NABL-Grade Diagnostics',
    desc: 'Digital X-Ray, 4D Ultrasound, ECG, and automated pathology reports delivered same day.',
    icon: Microscope,
    grad: 'from-[#1D63DC] to-[#0EA5E9]'
  },
  {
    title: 'Cashless Insurance & TPA',
    desc: 'Dedicated TPA helpdesk assisting with major health insurance panels and hassle-free approvals.',
    icon: FileCheck2,
    grad: 'from-violet-500 to-indigo-600'
  },
  {
    title: 'In-House 24×7 Pharmacy',
    desc: 'Genuine surgical supplies and prescribed medicines available inside the hospital campus.',
    icon: BadgeCheck,
    grad: 'from-emerald-500 to-teal-600'
  }
];

const STAFF_AUTH = {
  id: 'ADMIN-JI',
  pin: '2026'
};

const statusStyle = (status) =>
  status === 'Confirmed'
    ? 'bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200'
    : status === 'Cancelled'
    ? 'bg-rose-100 text-rose-700 ring-1 ring-rose-200'
    : 'bg-amber-100 text-amber-700 ring-1 ring-amber-200';

const AdyantLogo = ({ compact = false, light = false }) => (
  <div className="flex items-center gap-3 select-none">
    <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#0B1F44]/15 bg-gradient-to-br from-white via-blue-50 to-sky-100 shadow-md shadow-blue-900/10">
      <svg viewBox="0 0 64 64" className="h-8 w-8">
        <ellipse cx="32" cy="32" rx="22" ry="9" transform="rotate(45 32 32)" fill="none" stroke="#1D63DC" strokeWidth="2.5" />
        <ellipse cx="32" cy="32" rx="22" ry="9" transform="rotate(-45 32 32)" fill="none" stroke="#9E2A2B" strokeWidth="2.5" />
        <circle cx="32" cy="32" r="4.5" fill="#0B1F44" />
        <circle cx="17" cy="17" r="2.8" fill="#9E2A2B" />
        <circle cx="47" cy="17" r="2.8" fill="#1D63DC" />
        <circle cx="17" cy="47" r="2.8" fill="#1D63DC" />
        <circle cx="47" cy="47" r="2.8" fill="#9E2A2B" />
      </svg>
    </div>
    <div className="leading-tight">
      <span className={`block text-sm font-extrabold tracking-tight sm:text-base ${light ? 'text-white' : 'text-[#0B1F44]'}`}>
        ADYANT INSTITUTE
      </span>
      {!compact && (
        <span className="block text-[10px] font-bold tracking-widest text-[#0EA5E9] uppercase">
          Of Medical Science
        </span>
      )}
    </div>
  </div>
);

export default function App() {
  const [viewMode, setViewMode] = useState('public');
  const [mobileMenu, setMobileMenu] = useState(false);

  const [isStaffLoggedIn, setIsStaffLoggedIn] = useState(() => {
    return sessionStorage.getItem('adyant_staff_auth') === 'true';
  });
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [staffIdInput, setStaffIdInput] = useState('');
  const [staffPinInput, setStaffPinInput] = useState('');
  const [loginError, setLoginError] = useState('');

  const [doctors, setDoctors] = useState(() => {
    const saved = localStorage.getItem('adyant_doctors');
    return saved ? JSON.parse(saved) : INITIAL_DOCTORS;
  });

  const [appointments, setAppointments] = useState(() => {
    const saved = localStorage.getItem('adyant_appointments');
    return saved ? JSON.parse(saved) : INITIAL_APPOINTMENTS;
  });

  useEffect(() => {
    localStorage.setItem('adyant_doctors', JSON.stringify(doctors));
  }, [doctors]);

  useEffect(() => {
    localStorage.setItem('adyant_appointments', JSON.stringify(appointments));
  }, [appointments]);

  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [trackModalOpen, setTrackModalOpen] = useState(false);
  const [deptFilter, setDeptFilter] = useState('All');
  const [doctorSearch, setDoctorSearch] = useState('');
  const [quickDept, setQuickDept] = useState('Gynecology & Obstetrics');
  const [quickDate, setQuickDate] = useState(new Date().toISOString().split('T')[0]);
  const [copiedId, setCopiedId] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const [bookingForm, setBookingForm] = useState({
    patientName: '',
    phone: '',
    department: 'Gynecology & Obstetrics',
    doctor: 'Dr. Richa Mishra',
    date: new Date().toISOString().split('T')[0]
  });
  const [generatedBooking, setGeneratedBooking] = useState(null);

  const [trackQuery, setTrackQuery] = useState('');
  const [trackedResults, setTrackedResults] = useState(null);

  const [adminTab, setAdminTab] = useState('overview');
  const [statusFilter, setStatusFilter] = useState('All');
  const [adminSearch, setAdminSearch] = useState('');
  const [newDoctor, setNewDoctor] = useState({
    name: '',
    qualification: '',
    department: 'Gynecology & Obstetrics',
    timing: '10:00 AM - 03:00 PM',
    experience: '5+ Yrs'
  });

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  const openAdminPortal = () => {
    if (isStaffLoggedIn) {
      setViewMode('admin');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setLoginError('');
      setLoginModalOpen(true);
    }
  };

  const handleStaffLogin = (e) => {
    e.preventDefault();
    if (
      staffIdInput.trim().toUpperCase() === STAFF_AUTH.id &&
      staffPinInput.trim() === STAFF_AUTH.pin
    ) {
      setIsStaffLoggedIn(true);
      sessionStorage.setItem('adyant_staff_auth', 'true');
      setLoginModalOpen(false);
      setStaffIdInput('');
      setStaffPinInput('');
      setLoginError('');
      setViewMode('admin');
      showToast('Admin Portal Unlocked');
    } else {
      setLoginError('Invalid Staff ID or Security PIN. Access denied.');
    }
  };

  const handleStaffLogout = () => {
    setIsStaffLoggedIn(false);
    sessionStorage.removeItem('adyant_staff_auth');
    setViewMode('public');
    showToast('Admin Session Locked');
  };

  const openBookingWithDept = (deptName = 'Gynecology & Obstetrics', docName = '', customDate = '') => {
    const matchingDoc =
      docName ||
      doctors.find((d) => d.department === deptName && d.available)?.name ||
      doctors.find((d) => d.available)?.name ||
      '';
    setBookingForm({
      patientName: '',
      phone: '',
      department: deptName,
      doctor: matchingDoc,
      date: customDate || new Date().toISOString().split('T')[0]
    });
    setGeneratedBooking(null);
    setCopiedId(false);
    setBookingModalOpen(true);
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    const newId = `ADY-2026-${100 + appointments.length + 1}`;
    const entry = {
      id: newId,
      ...bookingForm,
      status: 'Pending',
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      })
    };
    setAppointments([entry, ...appointments]);
    setGeneratedBooking(entry);
    showToast(`Booking ${newId} Requested`);
  };

  const copyBookingId = (id) => {
    navigator.clipboard.writeText(id);
    setCopiedId(true);
    showToast('Booking ID Copied');
    setTimeout(() => setCopiedId(false), 2000);
  };

  const handleTrackSearch = (e) => {
    e.preventDefault();
    const q = trackQuery.trim().toLowerCase();
    if (!q) return;
    const found = appointments.filter(
      (item) => item.id.toLowerCase() === q || item.phone.includes(q)
    );
    setTrackedResults(found);
  };

  const updateAppointmentStatus = (id, newStatus) => {
    setAppointments((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
    );
    showToast(`${id} marked as ${newStatus}`);
  };

  const toggleDoctorAvailability = (id) => {
    setDoctors((prev) =>
      prev.map((doc) => (doc.id === id ? { ...doc, available: !doc.available } : doc))
    );
    showToast('Doctor OPD status updated');
  };

  const handleAddDoctor = (e) => {
    e.preventDefault();
    if (!newDoctor.name.trim()) return;
    const created = {
      id: `doc-${Date.now()}`,
      ...newDoctor,
      available: true
    };
    setDoctors([created, ...doctors]);
    setNewDoctor({
      name: '',
      qualification: '',
      department: 'Gynecology & Obstetrics',
      timing: '10:00 AM - 03:00 PM',
      experience: '5+ Yrs'
    });
    showToast(`${created.name} added to OPD Panel`);
  };

  const visibleDoctors = doctors.filter((doc) => {
    const matchesDept = deptFilter === 'All' || doc.department === deptFilter;
    const matchesText =
      doc.name.toLowerCase().includes(doctorSearch.toLowerCase()) ||
      doc.department.toLowerCase().includes(doctorSearch.toLowerCase());
    return matchesDept && matchesText;
  });

  const Toast = () =>
    toastMsg ? (
      <div className="fixed bottom-5 right-5 z-[60] flex items-center gap-2 bg-gradient-to-r from-[#071530] to-[#0B1F44] text-white px-4 py-3 rounded-2xl shadow-2xl shadow-blue-950/40 border border-white/15 text-xs font-semibold">
        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
        {toastMsg}
      </div>
    ) : null;

  const inputCls =
    'w-full px-3.5 py-2.5 text-sm bg-slate-50/70 border border-slate-200 rounded-xl focus:outline-none focus:border-[#1D63DC] focus:ring-4 focus:ring-blue-500/10 transition';

  if (viewMode === 'admin' && isStaffLoggedIn) {
    const filteredAppointments = appointments.filter((app) => {
      const matchesStatus = statusFilter === 'All' || app.status === statusFilter;
      const s = adminSearch.toLowerCase();
      const matchesSearch =
        app.patientName.toLowerCase().includes(s) ||
        app.id.toLowerCase().includes(s) ||
        app.phone.includes(adminSearch);
      return matchesStatus && matchesSearch;
    });

    const pendingCount = appointments.filter((a) => a.status === 'Pending').length;
    const confirmedCount = appointments.filter((a) => a.status === 'Confirmed').length;
    const activeDoctorsCount = doctors.filter((d) => d.available).length;

    const stats = [
      { label: 'Total Bookings', value: appointments.length, note: 'Live synced', icon: Calendar, grad: 'from-[#1D63DC] to-[#0EA5E9]', noteCls: 'text-emerald-600' },
      { label: 'Pending Approval', value: pendingCount, note: 'Needs confirmation call', icon: Clock, grad: 'from-amber-500 to-orange-500', noteCls: 'text-slate-500' },
      { label: 'Confirmed OPD', value: confirmedCount, note: 'Scheduled for visit', icon: CheckCircle2, grad: 'from-emerald-500 to-teal-500', noteCls: 'text-slate-500' },
      { label: 'Active Doctors', value: `${activeDoctorsCount}/${doctors.length}`, note: 'Available for OPD today', icon: Stethoscope, grad: 'from-violet-500 to-indigo-600', noteCls: 'text-slate-500' }
    ];

    const navBtn = (key, Icon, label, badge) => (
      <button
        onClick={() => setAdminTab(key)}
        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition ${
          adminTab === key
            ? 'bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] text-white shadow-lg shadow-blue-600/30'
            : 'text-slate-300 hover:bg-white/10'
        }`}
      >
        <span className="flex items-center gap-3">
          <Icon className="w-4 h-4" />
          {label}
        </span>
        {badge > 0 && (
          <span className="bg-[#C82333] text-white text-xs px-2 py-0.5 rounded-full font-bold">{badge}</span>
        )}
      </button>
    );

    return (
      <div className="min-h-screen bg-[#F3F7FC] flex flex-col lg:flex-row relative">
        <div className="pointer-events-none absolute top-0 right-0 w-[700px] h-[500px] bg-[radial-gradient(circle_at_center,rgba(14,165,233,0.14),transparent_65%)]" />
        <Toast />

        <aside className="relative w-full lg:w-72 bg-gradient-to-b from-[#071530] via-[#0B1F44] to-[#102A5C] text-white flex flex-col justify-between p-5 shrink-0 shadow-2xl shadow-blue-950/30">
          <div>
            <div className="bg-white rounded-2xl p-3 mb-6 shadow-lg shadow-black/20">
              <AdyantLogo compact />
            </div>

            <div className="px-3.5 py-3 mb-5 rounded-2xl bg-white/10 border border-white/10 backdrop-blur flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-sky-300">Active Session</p>
                <p className="text-xs font-bold text-white">Reception Desk ({STAFF_AUTH.id})</p>
              </div>
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
            </div>

            <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-300/70 px-3 mb-2">
              Hospital Control
            </p>
            <nav className="space-y-1.5">
              {navBtn('overview', LayoutDashboard, 'Dashboard Overview', 0)}
              {navBtn('appointments', Calendar, 'Appointments', pendingCount)}
              {navBtn('doctors', Stethoscope, 'Doctors & OPD', 0)}
            </nav>
          </div>

          <div className="pt-6 border-t border-white/10 mt-6 space-y-2">
            <button
              onClick={() => setViewMode('public')}
              className="w-full flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white py-2.5 px-4 rounded-xl text-xs font-semibold transition"
            >
              <ExternalLink className="w-4 h-4" />
              View Public Website
            </button>
            <button
              onClick={handleStaffLogout}
              className="w-full flex items-center justify-center gap-2 bg-rose-500/20 hover:bg-rose-600 text-rose-200 hover:text-white py-2.5 px-4 rounded-xl text-xs font-semibold transition"
            >
              <LogOut className="w-4 h-4" />
              Lock & Logout
            </button>
          </div>
        </aside>

        <main className="relative flex-1 p-5 sm:p-8 overflow-y-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/90 backdrop-blur-xl p-4 sm:p-5 rounded-3xl border border-slate-200/80 shadow-xl shadow-blue-950/5 mb-6">
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#0B1F44]">
                Reception & <span className="bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] bg-clip-text text-transparent">Admin Control</span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-500">
                Deva Road, Chinhat, Lucknow • Live OPD & Appointment Desk
              </p>
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search Booking ID or Patient..."
                value={adminSearch}
                onChange={(e) => setAdminSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#1D63DC] focus:ring-4 focus:ring-blue-500/10"
              />
            </div>
          </div>

          {adminTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((s) => {
                  const Icon = s.icon;
                  return (
                    <div key={s.label} className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xl shadow-blue-950/5 hover:-translate-y-1 transition">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold text-slate-500 uppercase">{s.label}</span>
                        <div className={`p-2.5 bg-gradient-to-br ${s.grad} text-white rounded-xl shadow-lg`}>
                          <Icon className="w-4 h-4" />
                        </div>
                      </div>
                      <p className="text-3xl font-extrabold text-[#0B1F44]">{s.value}</p>
                      <p className={`text-xs mt-1 font-semibold ${s.noteCls}`}>{s.note}</p>
                    </div>
                  );
                })}
              </div>

              <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xl shadow-blue-950/5 overflow-hidden">
                <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-slate-50 to-white">
                  <h2 className="font-bold text-[#0B1F44]">Recent Patient Appointments</h2>
                  <button
                    onClick={() => setAdminTab('appointments')}
                    className="text-xs font-bold text-[#1D63DC] hover:underline"
                  >
                    Manage All →
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 text-[11px] font-bold uppercase text-slate-500 border-b border-slate-100">
                        <th className="py-3 px-4">Booking ID</th>
                        <th className="py-3 px-4">Patient</th>
                        <th className="py-3 px-4">Department & Doctor</th>
                        <th className="py-3 px-4">Visit Date</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Quick Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {filteredAppointments.slice(0, 6).map((item) => (
                        <tr key={item.id} className="hover:bg-blue-50/40">
                          <td className="py-3.5 px-4 font-bold text-[#1D63DC]">{item.id}</td>
                          <td className="py-3.5 px-4">
                            <p className="font-semibold text-[#0B1F44]">{item.patientName}</p>
                            <p className="text-xs text-slate-500">{item.phone}</p>
                          </td>
                          <td className="py-3.5 px-4">
                            <p className="font-medium text-slate-800">{item.doctor}</p>
                            <p className="text-xs text-slate-500">{item.department}</p>
                          </td>
                          <td className="py-3.5 px-4 text-slate-600">{item.date}</td>
                          <td className="py-3.5 px-4">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${statusStyle(item.status)}`}>
                              {item.status}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-right space-x-1.5 whitespace-nowrap">
                            <button
                              onClick={() => updateAppointmentStatus(item.id, 'Confirmed')}
                              className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold"
                            >
                              Confirm
                            </button>
                            <button
                              onClick={() => updateAppointmentStatus(item.id, 'Cancelled')}
                              className="px-2.5 py-1 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg text-xs font-semibold"
                            >
                              Cancel
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {adminTab === 'appointments' && (
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xl shadow-blue-950/5 overflow-hidden">
              <div className="p-5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {['All', 'Pending', 'Confirmed', 'Cancelled'].map((st) => (
                    <button
                      key={st}
                      onClick={() => setStatusFilter(st)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                        statusFilter === st
                          ? 'bg-gradient-to-r from-[#0B1F44] to-[#1D63DC] text-white shadow-md'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
                <span className="text-xs text-slate-500">Showing {filteredAppointments.length} records</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-[11px] font-bold uppercase text-slate-500 border-b border-slate-100">
                      <th className="py-3 px-4">ID</th>
                      <th className="py-3 px-4">Patient Details</th>
                      <th className="py-3 px-4">Department</th>
                      <th className="py-3 px-4">Doctor</th>
                      <th className="py-3 px-4">Date</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {filteredAppointments.map((item) => (
                      <tr key={item.id} className="hover:bg-blue-50/40">
                        <td className="py-3.5 px-4 font-bold text-[#1D63DC]">{item.id}</td>
                        <td className="py-3.5 px-4">
                          <p className="font-semibold text-[#0B1F44]">{item.patientName}</p>
                          <p className="text-xs text-slate-500">{item.phone}</p>
                        </td>
                        <td className="py-3.5 px-4 text-slate-600">{item.department}</td>
                        <td className="py-3.5 px-4 font-medium text-slate-800">{item.doctor}</td>
                        <td className="py-3.5 px-4 text-slate-600">{item.date}</td>
                        <td className="py-3.5 px-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${statusStyle(item.status)}`}>
                            {item.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              onClick={() => updateAppointmentStatus(item.id, 'Confirmed')}
                              className="px-2.5 py-1 bg-emerald-600 text-white rounded-lg text-xs font-semibold hover:bg-emerald-700"
                            >
                              Confirm
                            </button>
                            <a
                              href={`https://wa.me/91${item.phone}?text=${encodeURIComponent(
                                `Hello ${item.patientName}, your appointment (${item.id}) at Adyant Institute of Medical Science with ${item.doctor} on ${item.date} is CONFIRMED.`
                              )}`}
                              target="_blank"
                              rel="noreferrer"
                              className="px-2.5 py-1 bg-[#25D366] text-white rounded-lg text-xs font-semibold hover:opacity-90 inline-flex items-center gap-1"
                            >
                              <MessageCircle className="w-3.5 h-3.5" />
                              WhatsApp
                            </a>
                            <button
                              onClick={() => updateAppointmentStatus(item.id, 'Cancelled')}
                              className="px-2.5 py-1 bg-rose-50 text-rose-600 rounded-lg text-xs font-semibold hover:bg-rose-100"
                            >
                              Cancel
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {adminTab === 'doctors' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <form
                onSubmit={handleAddDoctor}
                className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xl shadow-blue-950/5 space-y-4 h-fit"
              >
                <div className="flex items-center gap-2 text-[#0B1F44] font-bold">
                  <div className="p-2 rounded-xl bg-gradient-to-br from-[#1D63DC] to-[#0EA5E9] text-white shadow-lg shadow-blue-600/30">
                    <UserPlus className="w-4 h-4" />
                  </div>
                  <h3>Add New Specialist</h3>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Doctor Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Dr. Amitabh Saxena"
                    value={newDoctor.name}
                    onChange={(e) => setNewDoctor({ ...newDoctor, name: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Qualification</label>
                  <input
                    type="text"
                    required
                    placeholder="MBBS, MD (Cardiology)"
                    value={newDoctor.qualification}
                    onChange={(e) => setNewDoctor({ ...newDoctor, qualification: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Department</label>
                  <select
                    value={newDoctor.department}
                    onChange={(e) => setNewDoctor({ ...newDoctor, department: e.target.value })}
                    className={inputCls}
                  >
                    {DEPARTMENTS.map((d) => (
                      <option key={d.title} value={d.title}>
                        {d.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">OPD Timing</label>
                    <input
                      type="text"
                      value={newDoctor.timing}
                      onChange={(e) => setNewDoctor({ ...newDoctor, timing: e.target.value })}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Experience</label>
                    <input
                      type="text"
                      value={newDoctor.experience}
                      onChange={(e) => setNewDoctor({ ...newDoctor, experience: e.target.value })}
                      className={inputCls}
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] hover:opacity-95 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-600/25 transition"
                >
                  Save Doctor Profile
                </button>
              </form>

              <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {doctors.map((doc) => (
                  <div
                    key={doc.id}
                    className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xl shadow-blue-950/5 flex flex-col justify-between hover:-translate-y-1 transition"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-blue-50 text-[#1D63DC]">
                          {doc.department}
                        </span>
                        <span
                          className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                            doc.available ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                          }`}
                        >
                          {doc.available ? 'OPD Active' : 'On Leave'}
                        </span>
                      </div>
                      <h4 className="font-bold text-[#0B1F44] text-base">{doc.name}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">{doc.qualification}</p>
                      <p className="text-xs text-slate-600 mt-3 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#1D63DC]" />
                        {doc.timing} • {doc.experience}
                      </p>
                    </div>

                    <button
                      onClick={() => toggleDoctorAvailability(doc.id)}
                      className={`mt-4 w-full py-2 rounded-xl text-xs font-bold border transition ${
                        doc.available
                          ? 'border-rose-200 text-rose-600 hover:bg-rose-50'
                          : 'border-emerald-200 text-emerald-700 hover:bg-emerald-50'
                      }`}
                    >
                      {doc.available ? 'Mark On Leave' : 'Mark Available'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F3F7FC] relative overflow-x-hidden">
      <div className="pointer-events-none absolute top-0 left-0 w-full h-[900px] bg-[radial-gradient(ellipse_at_top_left,rgba(29,99,220,0.16),transparent_55%),radial-gradient(ellipse_at_top_right,rgba(14,165,233,0.16),transparent_50%)]" />
      <div className="pointer-events-none absolute top-[1400px] -right-40 w-[600px] h-[600px] rounded-full bg-sky-300/15 blur-3xl" />
      <div className="pointer-events-none absolute top-[2400px] -left-40 w-[600px] h-[600px] rounded-full bg-blue-400/10 blur-3xl" />

      <Toast />

      <div className="relative z-50 bg-gradient-to-r from-[#050f24] via-[#0B1F44] to-[#143272] text-blue-100 text-xs py-2.5 px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 bg-gradient-to-r from-[#C82333] to-rose-600 text-white font-bold px-3 py-1 rounded-full shadow-lg shadow-rose-900/40">
              <Activity className="w-3.5 h-3.5 animate-pulse" />
              24×7 Emergency & Trauma
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-slate-200">
              <MapPin className="w-3.5 h-3.5 text-sky-400" />
              Deva Road, Chinhat, Goila, Lucknow
            </span>
          </div>
          <div className="flex items-center gap-3 font-medium">
            <a href="tel:+919839000000" className="hover:text-white inline-flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-sky-400" />
              +91 98390-00000
            </a>
            <button
              onClick={openAdminPortal}
              className="inline-flex items-center gap-1.5 bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-[#0B1F44] px-4 py-1.5 rounded-full font-extrabold transition shadow-lg shadow-amber-500/30 ring-1 ring-white/30"
            >
              <Lock className="w-3.5 h-3.5" />
              {isStaffLoggedIn ? 'Admin Dashboard →' : 'Staff Login →'}
            </button>
          </div>
        </div>
      </div>

      <header className="sticky top-3 z-40 px-4 mt-3">
        <nav className="max-w-7xl mx-auto bg-white/75 backdrop-blur-xl border border-white/80 shadow-xl shadow-blue-950/10 ring-1 ring-slate-200/60 rounded-full px-5 py-2.5 flex items-center justify-between">
          <a href="#home">
            <AdyantLogo />
          </a>

          <ul className="hidden lg:flex items-center gap-1 text-sm font-semibold text-[#0B1F44]">
            {[
              ['#home', 'Home'],
              ['#about', 'About & Leadership'],
              ['#departments', 'Departments'],
              ['#doctors', 'Specialists'],
              ['#contact', 'Contact']
            ].map(([href, label]) => (
              <li key={href}>
                <a href={href} className="px-3.5 py-2 rounded-full hover:bg-blue-50 hover:text-[#1D63DC] transition">
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden sm:flex items-center gap-2.5">
            <button
              onClick={() => {
                setTrackQuery('');
                setTrackedResults(null);
                setTrackModalOpen(true);
              }}
              className="px-4 py-2 rounded-full text-xs font-bold bg-[#EEF5FF] text-[#1D63DC] hover:bg-blue-100 border border-blue-200/60 transition"
            >
              Track Status
            </button>
            <button
              onClick={() => openBookingWithDept()}
              className="px-5 py-2.5 rounded-full text-xs font-bold bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] hover:shadow-lg text-white shadow-md shadow-blue-600/30 transition"
            >
              Book Appointment
            </button>
          </div>

          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="lg:hidden p-2 rounded-full bg-slate-100 text-[#0B1F44]"
          >
            {mobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>

        {mobileMenu && (
          <div className="lg:hidden max-w-7xl mx-auto mt-2 bg-white/95 backdrop-blur-xl rounded-3xl p-5 shadow-2xl border border-slate-100 space-y-3">
            <a href="#home" onClick={() => setMobileMenu(false)} className="block py-1.5 font-semibold">Home</a>
            <a href="#about" onClick={() => setMobileMenu(false)} className="block py-1.5 font-semibold">About & Leadership</a>
            <a href="#departments" onClick={() => setMobileMenu(false)} className="block py-1.5 font-semibold">Departments</a>
            <a href="#doctors" onClick={() => setMobileMenu(false)} className="block py-1.5 font-semibold">Specialists</a>
            <a href="#contact" onClick={() => setMobileMenu(false)} className="block py-1.5 font-semibold">Contact</a>
            <div className="pt-2 flex flex-wrap gap-2">
              <button
                onClick={() => {
                  setMobileMenu(false);
                  setTrackQuery('');
                  setTrackedResults(null);
                  setTrackModalOpen(true);
                }}
                className="flex-1 py-2.5 rounded-full text-xs font-bold bg-[#EEF5FF] text-[#1D63DC]"
              >
                Track Status
              </button>
              <button
                onClick={() => {
                  setMobileMenu(false);
                  openBookingWithDept();
                }}
                className="flex-1 py-2.5 rounded-full text-xs font-bold bg-[#1D63DC] text-white"
              >
                Book Appointment
              </button>
            </div>
            <button
              onClick={() => {
                setMobileMenu(false);
                openAdminPortal();
              }}
              className="w-full py-2.5 rounded-full text-xs font-extrabold bg-gradient-to-r from-amber-400 to-orange-400 text-[#0B1F44] inline-flex items-center justify-center gap-1.5"
            >
              <Lock className="w-3.5 h-3.5" />
              {isStaffLoggedIn ? 'Admin Dashboard →' : 'Staff Login →'}
            </button>
          </div>
        )}
      </header>

      <section id="home" className="relative z-10 pt-12 pb-12 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-md text-[#1D63DC] px-4 py-1.5 rounded-full text-xs font-bold shadow-lg shadow-blue-950/5 border border-blue-100">
              <ShieldCheck className="w-4 h-4" />
              Trusted Multi-Speciality Care & Medical Science • Lucknow
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-extrabold text-[#0B1F44] leading-[1.05] tracking-tight">
              Compassionate Healthcare &{' '}
              <span className="bg-gradient-to-r from-[#1D63DC] via-[#0EA5E9] to-[#22D3EE] bg-clip-text text-transparent">
                Advanced Medical
              </span>{' '}
              <span className="bg-gradient-to-r from-[#0B1F44] to-[#1D63DC] bg-clip-text text-transparent">
                Excellence
              </span>
            </h1>

            <p className="text-slate-600 text-base sm:text-lg max-w-2xl leading-relaxed">
              Adyant Institute of Medical Science brings 24×7 emergency care, experienced specialists, modern diagnostics, and patient-first treatment together under one roof on Deva Road, Chinhat.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                onClick={() => openBookingWithDept()}
                className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] hover:shadow-xl hover:-translate-y-0.5 text-white font-bold text-sm shadow-lg shadow-blue-600/30 inline-flex items-center gap-2 transition"
              >
                Book OPD Appointment
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#departments"
                className="px-6 py-3.5 rounded-full bg-white hover:bg-slate-50 text-[#0B1F44] border border-slate-200/90 font-bold text-sm shadow-lg shadow-blue-950/5 transition"
              >
                Explore Departments
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-3">
              <span className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-xl px-4 py-2 rounded-2xl border border-white shadow-xl shadow-blue-950/5 text-xs font-bold text-[#0B1F44] ring-1 ring-slate-200/60">
                <span className="p-1.5 rounded-lg bg-gradient-to-br from-[#1D63DC] to-[#0EA5E9] text-white">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </span>
                NABH Protocol
              </span>
              <span className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-xl px-4 py-2 rounded-2xl border border-white shadow-xl shadow-blue-950/5 text-xs font-bold text-[#0B1F44] ring-1 ring-slate-200/60">
                <span className="p-1.5 rounded-lg bg-gradient-to-br from-rose-500 to-red-600 text-white">
                  <Activity className="w-3.5 h-3.5" />
                </span>
                24×7 ICU
              </span>
              <span className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-xl px-4 py-2 rounded-2xl border border-white shadow-xl shadow-blue-950/5 text-xs font-bold text-[#0B1F44] ring-1 ring-slate-200/60">
                <span className="p-1.5 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 text-white">
                  <Award className="w-3.5 h-3.5" />
                </span>
                Cashless TPA
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-tr from-[#1D63DC]/25 via-[#0EA5E9]/20 to-transparent blur-2xl rounded-[40px]" />
              <div className="relative rounded-[32px] overflow-hidden bg-gradient-to-br from-white to-blue-50 p-3 shadow-2xl shadow-blue-950/15 border border-white ring-1 ring-slate-200/70">
                <img
                  src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1000&q=80"
                  alt="Adyant Institute of Medical Science Campus"
                  className="w-full h-80 sm:h-96 object-cover rounded-[24px]"
                />
                <div className="absolute inset-3 rounded-[24px] bg-gradient-to-t from-[#071530]/70 via-transparent to-[#071530]/10 pointer-events-none" />
                <div className="absolute top-6 right-6 bg-[#0B1F44]/85 backdrop-blur-md text-white px-3.5 py-1.5 rounded-full text-[11px] font-bold flex items-center gap-2 shadow-lg border border-white/15">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  OPD Open Today
                </div>
                <div className="absolute top-6 left-6 bg-white/85 backdrop-blur-xl text-[#0B1F44] px-3 py-1.5 rounded-full text-[11px] font-extrabold flex items-center gap-1.5 shadow-lg">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                  Patient Trusted
                </div>
                <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-xl rounded-2xl p-4 shadow-xl border border-white grid grid-cols-3 text-center">
                  <div>
                    <p className="text-lg sm:text-xl font-extrabold text-[#1D63DC]">300+</p>
                    <p className="text-[11px] font-semibold text-slate-500">Hospital Beds</p>
                  </div>
                  <div className="border-x border-slate-200">
                    <p className="text-lg sm:text-xl font-extrabold text-[#0B1F44]">50+</p>
                    <p className="text-[11px] font-semibold text-slate-500">Specialists</p>
                  </div>
                  <div>
                    <p className="text-lg sm:text-xl font-extrabold text-[#C82333]">24×7</p>
                    <p className="text-[11px] font-semibold text-slate-500">Emergency Care</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-12">
          <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-4 sm:p-5 shadow-2xl shadow-blue-950/10 border border-white ring-1 ring-slate-200/70 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            <div className="flex items-center gap-3 px-2">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#1D63DC] to-[#0EA5E9] text-white flex items-center justify-center shrink-0 shadow-lg shadow-blue-600/30">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-extrabold text-[#0B1F44] uppercase tracking-wide">Quick OPD Desk</p>
                <p className="text-xs text-slate-500">Select speciality & preferred visit date</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1">
              <select
                value={quickDept}
                onChange={(e) => setQuickDept(e.target.value)}
                className="px-4 py-3 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-2xl text-[#0B1F44] focus:outline-none focus:border-[#1D63DC] focus:ring-4 focus:ring-blue-500/10"
              >
                {DEPARTMENTS.map((d) => (
                  <option key={d.title} value={d.title}>
                    {d.title}
                  </option>
                ))}
              </select>

              <input
                type="date"
                value={quickDate}
                onChange={(e) => setQuickDate(e.target.value)}
                className="px-4 py-3 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-2xl text-[#0B1F44] focus:outline-none focus:border-[#1D63DC] focus:ring-4 focus:ring-blue-500/10"
              />

              <button
                onClick={() => openBookingWithDept(quickDept, '', quickDate)}
                className="px-5 py-3 rounded-2xl bg-gradient-to-r from-[#0B1F44] to-[#1D63DC] hover:shadow-xl text-white text-xs font-bold transition flex items-center justify-center gap-2"
              >
                Proceed to OPD Slip
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0EA5E9]">Always Ready</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F44] mt-1">
              24×7 Patient Care & <span className="text-[#1D63DC]">Diagnostics</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PATIENT_SERVICES.map((srv) => {
              const Icon = srv.icon;
              return (
                <div
                  key={srv.title}
                  className="group bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xl shadow-blue-950/5 hover:shadow-2xl hover:shadow-blue-950/10 hover:-translate-y-1.5 transition-all duration-300"
                >
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${srv.grad} text-white flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-extrabold text-sm text-[#0B1F44]">{srv.title}</h3>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{srv.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="about" className="relative z-10 py-16 px-4 bg-white border-y border-slate-200/60">
        <div className="max-w-7xl mx-auto space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-blue-950/15 border border-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80"
                  alt="Adyant Hospital Infrastructure"
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071530]/50 to-transparent" />
                <div className="absolute top-4 left-4 bg-[#0B1F44]/90 backdrop-blur-md text-white px-4 py-2 rounded-2xl text-xs font-bold shadow-lg border border-white/10">
                  20+ Years Clinical Legacy
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0EA5E9]">About Institution</span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0B1F44]">
                Welcome to <span className="bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] bg-clip-text text-transparent">Adyant Institute</span> of Medical Science
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Located near Uptron Chauraha on Deva Road, Chinhat, Adyant Institute of Medical Science combines accessible multi-speciality hospital care with modern medical training and diagnostics. Our campus features modular operation theatres, intensive care units, in-house pathology, and round-the-clock pharmacy support.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                {[
                  [Building2, 'Eco-Friendly Campus', 'Spacious, hygienic wards & green recovery zones.'],
                  [Award, 'Modern Diagnostics', 'Digital X-Ray, ultrasound & automated pathology lab.'],
                  [Users, 'Patient-First Team', 'Dedicated nursing & specialist doctors on duty.']
                ].map(([Icon, title, text]) => (
                  <div key={title} className="p-4 rounded-2xl bg-gradient-to-br from-[#F6F9FC] to-white border border-slate-200/80 shadow-lg shadow-blue-950/5 hover:border-[#1D63DC]/40 hover:-translate-y-1 transition">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#1D63DC] to-[#0EA5E9] text-white flex items-center justify-center mb-2.5 shadow-md shadow-blue-600/25">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h4 className="font-bold text-sm text-[#0B1F44]">{title}</h4>
                    <p className="text-xs text-slate-500 mt-1">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden bg-gradient-to-br from-[#071530] via-[#0B1F44] to-[#163B7A] rounded-[32px] p-6 sm:p-10 shadow-2xl shadow-blue-950/25 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#0EA5E9]/25 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#1D63DC]/30 blur-3xl" />

            <div className="relative lg:col-span-8 space-y-4">
              <span className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur text-sky-200 text-xs font-bold px-3.5 py-1 rounded-full border border-white/15">
                <Sparkles className="w-3.5 h-3.5" />
                Founder & Chairperson Spotlight
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Dr. Richa Mishra <span className="text-sky-300 text-lg font-bold">(MBBS, MS)</span>
              </h3>
              <Quote className="w-7 h-7 text-sky-400/70" />
              <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                With over two decades of clinical leadership across premier medical institutions in Lucknow, Dr. Richa Mishra founded Adyant Institute of Medical Science with a clear mission: bringing ethical, affordable, and high-precision healthcare to families in Chinhat, Gomti Nagar Extension, and surrounding regions.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <span className="px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-white">20+ Yrs Experience</span>
                <span className="px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-white">Gynecology & Obstetrics</span>
                <button
                  onClick={() => openBookingWithDept('Gynecology & Obstetrics', 'Dr. Richa Mishra')}
                  className="px-4 py-1.5 rounded-full bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] text-xs font-bold text-white shadow-lg shadow-blue-600/40 hover:opacity-95"
                >
                  Consult Dr. Richa →
                </button>
              </div>
            </div>
            <div className="relative lg:col-span-4">
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-[#1D63DC] to-[#0EA5E9] opacity-60 blur-md" />
              <img
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=700&q=80"
                alt="Dr. Richa Mishra"
                className="relative w-full h-72 object-cover rounded-3xl shadow-2xl border-2 border-white/80"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="departments" className="relative z-10 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0EA5E9]">Clinical Specialities</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0B1F44] mt-1">
              Our Dedicated <span className="bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] bg-clip-text text-transparent">Medical Departments</span>
            </h2>
            <p className="text-slate-500 text-sm mt-2">
              Select a department to consult with our senior specialists or schedule a same-day OPD visit.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DEPARTMENTS.map((dept) => {
              const IconComponent = dept.icon;
              return (
                <div
                  key={dept.title}
                  className={`group relative overflow-hidden bg-gradient-to-br ${dept.tint} to-white rounded-3xl p-6 border border-slate-200/80 shadow-xl shadow-blue-950/5 hover:shadow-2xl hover:-translate-y-2 hover:border-[#1D63DC]/40 transition-all duration-300 flex flex-col justify-between`}
                >
                  <div>
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${dept.grad} text-white shadow-lg ${dept.glow} flex items-center justify-center mb-5 group-hover:scale-110 group-hover:-rotate-3 transition`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-extrabold text-[#0B1F44] mb-2">{dept.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed mb-6">{dept.desc}</p>
                  </div>
                  <button
                    onClick={() => openBookingWithDept(dept.title)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D63DC] group-hover:text-[#0B1F44] transition"
                  >
                    Book Specialist Consultation
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative z-10 overflow-hidden bg-gradient-to-r from-[#050f24] via-[#0B1F44] to-[#163B7A] text-white py-14 px-4">
        <div className="pointer-events-none absolute -top-20 left-1/4 w-96 h-96 rounded-full bg-[#0EA5E9]/20 blur-3xl" />
        <div className="relative max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {[
            ['50+', 'Specialist Doctors'],
            ['20+', 'Years Experience'],
            ['300+', 'Hospital Beds'],
            ['24×7', 'Emergency & Diagnostics']
          ].map(([value, label]) => (
            <div key={label} className="p-5 rounded-3xl bg-white/5 backdrop-blur border border-white/10 shadow-xl shadow-black/20 hover:bg-white/10 transition">
              <p className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-sky-200 to-cyan-300 bg-clip-text text-transparent">{value}</p>
              <p className="text-xs sm:text-sm text-slate-200 mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="doctors" className="relative z-10 py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0EA5E9]">OPD Schedule & Panel</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0B1F44] mt-1">
              Meet Our <span className="bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] bg-clip-text text-transparent">Senior Specialists</span>
            </h2>
            <p className="text-slate-500 text-sm mt-2">
              Filter by speciality or search doctor name—live OPD status synced with reception.
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8 bg-gradient-to-r from-[#F3F7FC] to-white p-3 rounded-2xl border border-slate-200/80 shadow-lg shadow-blue-950/5">
            <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
              <button
                onClick={() => setDeptFilter('All')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                  deptFilter === 'All'
                    ? 'bg-gradient-to-r from-[#0B1F44] to-[#1D63DC] text-white shadow-md'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/70'
                }`}
              >
                All Specialities
              </button>
              {DEPARTMENTS.map((d) => (
                <button
                  key={d.title}
                  onClick={() => setDeptFilter(d.title)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                    deptFilter === d.title
                      ? 'bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] text-white shadow-md'
                      : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/70'
                  }`}
                >
                  {d.title.split(' ')[0]}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search doctor name..."
                value={doctorSearch}
                onChange={(e) => setDoctorSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-xs bg-white border border-slate-200 rounded-full focus:outline-none focus:border-[#1D63DC] focus:ring-4 focus:ring-blue-500/10"
              />
            </div>
          </div>

          {visibleDoctors.length === 0 && (
            <p className="text-center text-sm text-slate-500 py-10">No specialists match your search.</p>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleDoctors.map((doc) => {
              const initials = doc.name
                .replace('Dr. ', '')
                .split(' ')
                .map((n) => n[0])
                .join('')
                .slice(0, 2);

              return (
                <div
                  key={doc.id}
                  className="rounded-3xl p-6 bg-gradient-to-br from-[#F8FAFC] to-white border border-slate-200/80 shadow-xl shadow-blue-950/5 hover:shadow-2xl hover:-translate-y-1.5 hover:border-blue-200 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-blue-100/80 text-[#1D63DC]">
                        {doc.department}
                      </span>
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                          doc.available
                            ? 'bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200'
                            : 'bg-rose-100 text-rose-700 ring-1 ring-rose-200'
                        }`}
                      >
                        {doc.available ? 'Available Today' : 'On Leave'}
                      </span>
                    </div>

                    <div className="flex items-center gap-3.5">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0B1F44] via-[#1D63DC] to-[#0EA5E9] text-white font-extrabold text-base flex items-center justify-center shrink-0 shadow-lg shadow-blue-600/30 ring-4 ring-white">
                        {initials}
                      </div>
                      <div>
                        <h3 className="text-lg font-extrabold text-[#0B1F44] leading-snug">{doc.name}</h3>
                        <p className="text-xs text-slate-500 mt-0.5">{doc.qualification}</p>
                      </div>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-slate-200/70 text-xs text-slate-600 space-y-1.5">
                      <p className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#1D63DC]" />
                        OPD Timing: <strong>{doc.timing}</strong>
                      </p>
                      <p className="flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5 text-[#1D63DC]" />
                        Clinical Experience: <strong>{doc.experience}</strong>
                      </p>
                    </div>
                  </div>

                  <button
                    disabled={!doc.available}
                    onClick={() => openBookingWithDept(doc.department, doc.name)}
                    className={`mt-5 w-full py-2.5 rounded-full text-xs font-bold transition ${
                      doc.available
                        ? 'bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] hover:shadow-lg text-white shadow-md shadow-blue-600/25'
                        : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    {doc.available ? 'Book Appointment' : 'Currently Unavailable'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <footer id="contact" className="relative z-10 bg-gradient-to-b from-[#0B1F44] to-[#050f24] text-slate-300 pt-14 pb-8 px-4 mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/10">
          <div className="space-y-4">
            <div className="bg-white inline-block p-3 rounded-2xl shadow-lg">
              <AdyantLogo />
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Multi-Speciality Hospital & Medical Science Institute serving Lucknow with 24×7 emergency care, ICU, diagnostics, and compassionate specialists.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Quick Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#home" className="hover:text-white">Home</a></li>
              <li><a href="#about" className="hover:text-white">About & Dr. Richa Mishra</a></li>
              <li><a href="#departments" className="hover:text-white">Medical Departments</a></li>
              <li><a href="#doctors" className="hover:text-white">Doctors OPD Panel</a></li>
              <li className="pt-1">
                <button
                  onClick={openAdminPortal}
                  className="inline-flex items-center gap-1.5 bg-gradient-to-r from-amber-400 to-orange-400 text-[#0B1F44] px-4 py-2 rounded-full font-extrabold text-xs shadow-lg shadow-amber-500/20 hover:opacity-95 transition"
                >
                  <Lock className="w-3.5 h-3.5" />
                  {isStaffLoggedIn ? 'Admin Dashboard →' : 'Staff Login →'}
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3 text-sm">
            <h4 className="text-white font-bold mb-4">Hospital Address</h4>
            <p className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-1" />
              Goyla Anshik, Uptron Chauraha, Near Tata Telco, Deva Road, Chinhat, Lucknow, Uttar Pradesh 226019
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-sky-400 shrink-0" />
              +91 98390-00000 (24×7 Helpline)
            </p>
          </div>
        </div>
        <p className="text-center text-xs text-slate-400 pt-6">
          © 2026 Adyant Institute of Medical Science, Lucknow. All Rights Reserved.
        </p>
      </footer>

      {loginModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#071530]/75 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 sm:p-7 shadow-2xl shadow-blue-950/40 border border-slate-100 relative">
            <button
              onClick={() => setLoginModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 text-slate-500 hover:text-slate-800"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#1D63DC] to-[#0EA5E9] text-white flex items-center justify-center mb-4 shadow-lg shadow-blue-600/30">
              <KeyRound className="w-6 h-6" />
            </div>

            <span className="text-[11px] font-bold uppercase tracking-wider text-[#1D63DC]">Authorized Access Only</span>
            <h3 className="text-2xl font-extrabold text-[#0B1F44] mt-0.5">Staff Admin Login</h3>
            <p className="text-xs text-slate-500 mt-1 mb-5">
              Enter your hospital reception credentials to manage OPD schedules and patient appointments.
            </p>

            {loginError && (
              <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleStaffLogin} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Staff ID</label>
                <input
                  type="text"
                  required
                  placeholder="Enter Staff ID"
                  value={staffIdInput}
                  onChange={(e) => setStaffIdInput(e.target.value)}
                  className={`${inputCls} uppercase`}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Security PIN</label>
                <input
                  type="password"
                  required
                  placeholder="••••"
                  value={staffPinInput}
                  onChange={(e) => setStaffPinInput(e.target.value)}
                  className={inputCls}
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 mt-1 bg-gradient-to-r from-[#0B1F44] to-[#1D63DC] hover:opacity-95 text-white rounded-full font-bold text-sm shadow-lg shadow-blue-900/30 transition"
              >
                Unlock Admin Dashboard
              </button>
            </form>
          </div>
        </div>
      )}

      {bookingModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#0B1F44]/65 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl shadow-blue-950/40 relative max-h-[95vh] overflow-y-auto">
            <button
              onClick={() => setBookingModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 text-slate-500 hover:text-slate-800"
            >
              <X className="w-4 h-4" />
            </button>

            {!generatedBooking ? (
              <>
                <span className="text-xs font-bold text-[#1D63DC] uppercase">Instant OPD Slip</span>
                <h3 className="text-2xl font-extrabold text-[#0B1F44] mt-0.5 mb-4">Book Appointment</h3>

                <form onSubmit={handleBookingSubmit} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Patient Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Enter patient name"
                      value={bookingForm.patientName}
                      onChange={(e) => setBookingForm({ ...bookingForm, patientName: e.target.value })}
                      className={inputCls}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Mobile Number</label>
                    <input
                      type="tel"
                      required
                      pattern="[0-9]{10}"
                      placeholder="10-digit mobile number"
                      value={bookingForm.phone}
                      onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
                      className={inputCls}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Department</label>
                    <select
                      value={bookingForm.department}
                      onChange={(e) => {
                        const dept = e.target.value;
                        const firstDoc =
                          doctors.find((d) => d.department === dept && d.available)?.name ||
                          doctors.find((d) => d.available)?.name ||
                          '';
                        setBookingForm({ ...bookingForm, department: dept, doctor: firstDoc });
                      }}
                      className={inputCls}
                    >
                      {DEPARTMENTS.map((d) => (
                        <option key={d.title} value={d.title}>
                          {d.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Specialist</label>
                      <select
                        value={bookingForm.doctor}
                        onChange={(e) => setBookingForm({ ...bookingForm, doctor: e.target.value })}
                        className={inputCls}
                      >
                        {doctors
                          .filter((d) => d.available)
                          .map((d) => (
                            <option key={d.id} value={d.name}>
                              {d.name}
                            </option>
                          ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Preferred Date</label>
                      <input
                        type="date"
                        required
                        value={bookingForm.date}
                        onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 mt-2 bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] hover:opacity-95 text-white rounded-full font-bold text-sm shadow-lg shadow-blue-600/25 transition"
                  >
                    Confirm Booking Request
                  </button>
                </form>
              </>
            ) : (
              <div className="text-center py-4 space-y-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/30">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-[#0B1F44]">Appointment Requested!</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Save your Booking ID to track confirmation status anytime.
                  </p>
                </div>
                <div className="bg-gradient-to-br from-[#F4F8FB] to-blue-50 border border-dashed border-[#1D63DC] rounded-2xl p-4">
                  <p className="text-[11px] font-semibold text-slate-500 uppercase">Your Booking ID</p>
                  <div className="flex items-center justify-center gap-2 mt-1">
                    <p className="text-2xl font-extrabold text-[#1D63DC] tracking-wide">{generatedBooking.id}</p>
                    <button
                      type="button"
                      onClick={() => copyBookingId(generatedBooking.id)}
                      className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-[#1D63DC]"
                      title="Copy ID"
                    >
                      {copiedId ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                  <p className="text-xs text-slate-600 mt-2">
                    {generatedBooking.doctor} • {generatedBooking.date}
                  </p>
                </div>
                <button
                  onClick={() => setBookingModalOpen(false)}
                  className="w-full py-2.5 bg-[#0B1F44] text-white rounded-full text-sm font-bold"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {trackModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#0B1F44]/65 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl shadow-blue-950/40 relative">
            <button
              onClick={() => setTrackModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 text-slate-500 hover:text-slate-800"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="text-xs font-bold text-[#1D63DC] uppercase">Live OPD Status</span>
            <h3 className="text-2xl font-extrabold text-[#0B1F44] mt-0.5 mb-4">Track Your Appointment</h3>

            <form onSubmit={handleTrackSearch} className="flex gap-2 mb-5">
              <input
                type="text"
                required
                placeholder="Enter Mobile No. or ADY-2026-101"
                value={trackQuery}
                onChange={(e) => setTrackQuery(e.target.value)}
                className={`${inputCls} flex-1`}
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] text-white rounded-xl text-sm font-bold shadow-md shadow-blue-600/25"
              >
                Check
              </button>
            </form>

            {trackedResults !== null && (
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {trackedResults.length === 0 ? (
                  <p className="text-sm text-center text-slate-500 py-4">
                    No appointment found for "{trackQuery}".
                  </p>
                ) : (
                  trackedResults.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-2xl bg-gradient-to-br from-[#F8FAFC] to-white border border-slate-200 shadow-md shadow-blue-950/5 flex items-center justify-between gap-3"
                    >
                      <div>
                        <p className="text-xs font-bold text-[#1D63DC]">{item.id}</p>
                        <p className="font-bold text-sm text-[#0B1F44]">{item.patientName}</p>
                        <p className="text-xs text-slate-500">
                          {item.doctor} • {item.date}
                        </p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${statusStyle(item.status)}`}>
                        {item.status}
                      </span>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
