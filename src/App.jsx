import React, { useState, useEffect } from 'react';
import {
  Phone, MapPin, Clock, Calendar, Search, CheckCircle2, Stethoscope, HeartPulse, Eye, Bone, Ear, Smile,
  ShieldCheck, Award, Building2, Users, Menu, X, ArrowRight, LayoutDashboard, UserPlus, ExternalLink,
  MessageCircle, Activity, Lock, LogOut, Copy, Check, Sparkles, KeyRound, AlertCircle, FileCheck2,
  Microscope, Ambulance, BadgeCheck, Quote, Star, Plus, Minus, ClipboardList, Syringe, Mail, Bed, Siren,
  Pill, Smartphone, Zap, FlaskConical, ScanLine
} from 'lucide-react';

const INITIAL_DOCTORS = [
  { id: 'doc-1', name: 'Dr. Richa Mishra', qualification: 'MBBS, MS (Chairperson & Senior Consultant)', department: 'Gynecology & Obstetrics', timing: '10:00 AM - 02:00 PM', experience: '20+ Yrs', available: true },
  { id: 'doc-2', name: 'Dr. Arvind Verma', qualification: 'MBBS, MS (Orthopedics)', department: 'Orthopedics & Joint Care', timing: '11:00 AM - 04:00 PM', experience: '14+ Yrs', available: true },
  { id: 'doc-3', name: 'Dr. Sneha Srivastava', qualification: 'MBBS, MD (Ophthalmology)', department: 'Ophthalmology (Eye Care)', timing: '10:30 AM - 03:30 PM', experience: '11+ Yrs', available: true },
  { id: 'doc-4', name: 'Dr. Rajeev Tiwari', qualification: 'MBBS, MD (General Medicine)', department: 'General Medicine & Surgery', timing: '09:00 AM - 05:00 PM', experience: '16+ Yrs', available: true },
  { id: 'doc-5', name: 'Dr. Nidhi Sharma', qualification: 'MBBS, MS (ENT)', department: 'ENT (Ear, Nose & Throat)', timing: '12:00 PM - 04:00 PM', experience: '9+ Yrs', available: false },
  { id: 'doc-6', name: 'Dr. Kunal Rastogi', qualification: 'BDS, MDS (Dental Surgery)', department: 'Dental & Oral Care', timing: '10:00 AM - 06:00 PM', experience: '8+ Yrs', available: true }
];

const INITIAL_APPOINTMENTS = [
  { id: 'ADY-2026-101', patientName: 'Ramesh Chandra', phone: '9839124510', department: 'Orthopedics & Joint Care', doctor: 'Dr. Arvind Verma', date: '2026-12-17', status: 'Confirmed', createdAt: '16 Dec 2026' },
  { id: 'ADY-2026-102', patientName: 'Priya Singh', phone: '9415087621', department: 'Gynecology & Obstetrics', doctor: 'Dr. Richa Mishra', date: '2026-12-17', status: 'Pending', createdAt: '16 Dec 2026' },
  { id: 'ADY-2026-103', patientName: 'Mohammad Tariq', phone: '8004512398', department: 'Ophthalmology (Eye Care)', doctor: 'Dr. Sneha Srivastava', date: '2026-12-18', status: 'Pending', createdAt: '16 Dec 2026' }
];

const DEPARTMENTS = [
  { title: 'Gynecology & Obstetrics', short: 'Gynecology', desc: 'Comprehensive maternal care, high-risk pregnancy management, painless delivery, and women wellness.', icon: HeartPulse, grad: 'from-rose-500 to-pink-500', glow: 'shadow-rose-500/30', tint: 'from-rose-50/80', tags: ['Antenatal Care', 'Painless Delivery', 'PCOS & Fertility'] },
  { title: 'Orthopedics & Joint Care', short: 'Orthopedics', desc: 'Advanced fracture management, joint replacement consultation, spine care, and sports injury rehabilitation.', icon: Bone, grad: 'from-amber-500 to-orange-500', glow: 'shadow-amber-500/30', tint: 'from-amber-50/80', tags: ['Knee Pain', 'Fracture Care', 'Spine & Back'] },
  { title: 'Ophthalmology (Eye Care)', short: 'Ophthalmology', desc: 'Computerized vision testing, cataract evaluation, glaucoma screening, and complete ocular diagnostics.', icon: Eye, grad: 'from-sky-500 to-cyan-500', glow: 'shadow-sky-500/30', tint: 'from-sky-50/80', tags: ['Cataract', 'Glaucoma Screening', 'Vision Testing'] },
  { title: 'General Medicine & Surgery', short: 'General', desc: '24x7 acute medical care, diabetes & hypertension management, and minimally invasive surgical procedures.', icon: Stethoscope, grad: 'from-[#1D63DC] to-indigo-600', glow: 'shadow-blue-600/30', tint: 'from-blue-50/80', tags: ['Diabetes & BP', 'Fever & Infections', 'Day-Care Surgery'] },
  { title: 'ENT (Ear, Nose & Throat)', short: 'ENT', desc: 'Microscopic ear examinations, sinusitis treatment, voice disorder therapy, and pediatric ENT care.', icon: Ear, grad: 'from-violet-500 to-purple-600', glow: 'shadow-violet-500/30', tint: 'from-violet-50/80', tags: ['Sinusitis', 'Ear Infections', 'Throat & Voice'] },
  { title: 'Dental & Oral Care', short: 'Dental', desc: 'Painless root canal treatments, cosmetic dentistry, implants, and preventive oral hygiene clinics.', icon: Smile, grad: 'from-emerald-500 to-teal-500', glow: 'shadow-emerald-500/30', tint: 'from-emerald-50/80', tags: ['Root Canal', 'Dental Implants', 'Smile Design'] }
];

const INTENT_PILLS = [
  { label: 'Emergency Care', dept: 'General Medicine & Surgery', icon: Siren },
  { label: 'Women & Maternity', dept: 'Gynecology & Obstetrics', icon: HeartPulse },
  { label: 'Bone & Joint', dept: 'Orthopedics & Joint Care', icon: Bone },
  { label: 'Eye Checkup', dept: 'Ophthalmology (Eye Care)', icon: Eye },
  { label: 'Lab Tests', dept: 'General Medicine & Surgery', icon: FlaskConical }
];

const INSURANCE_PARTNERS = ['Ayushman Bharat', 'Star Health', 'HDFC ERGO', 'ICICI Lombard', 'Bajaj Allianz', 'National Insurance'];

const METRICS = [
  ['50+', 'Specialist Doctors'],
  ['20+', 'Years Clinical Legacy'],
  ['300+', 'Hospital Beds'],
  ['24×7', 'Emergency & Diagnostics']
];

const WINGS = [
  {
    key: 'ot',
    tab: 'Modular OT & ICU',
    icon: Syringe,
    title: 'Modular Operation Theatres & Intensive Care',
    desc: 'Infection-controlled modular OTs and monitored ICU beds with ventilator support keep every surgery and critical admission safer.',
    grad: 'from-[#071530] via-[#0B1F44] to-[#1D63DC]',
    dept: 'General Medicine & Surgery',
    features: ['Laminar-flow modular operation theatres', 'Ventilator-ready ICU & HDU beds', 'Round-the-clock intensivist coverage', 'Dedicated post-operative recovery ward'],
    chips: ['ICU', 'OT', 'HDU']
  },
  {
    key: 'lab',
    tab: 'Diagnostics & Lab',
    icon: Microscope,
    title: 'Diagnostics & Pathology Laboratory',
    desc: 'Digital imaging and automated pathology deliver accurate reports quickly, most of them on the same day.',
    grad: 'from-[#0B1F44] via-[#1D63DC] to-[#0EA5E9]',
    dept: 'General Medicine & Surgery',
    features: ['Digital X-Ray & 4D Ultrasound', 'ECG and 2D Echo screening', 'Automated pathology analyzers', 'Same-day reports on routine tests'],
    chips: ['X-Ray', 'USG', 'ECG']
  },
  {
    key: 'tpa',
    tab: 'Cashless & TPA',
    icon: FileCheck2,
    title: 'Cashless Insurance & TPA Helpdesk',
    desc: 'A dedicated TPA desk coordinates pre-authorisation and paperwork so families can focus on recovery.',
    grad: 'from-[#163B7A] via-[#1D63DC] to-[#0EA5E9]',
    dept: 'General Medicine & Surgery',
    features: ['Panel with major insurers & Ayushman Bharat', 'Pre-authorisation handled by our desk', 'Transparent itemised billing', 'Discharge & claim documentation support'],
    chips: ['TPA', 'Cashless', 'Claims']
  },
  {
    key: 'pharmacy',
    tab: '24×7 Pharmacy',
    icon: Pill,
    title: '24×7 In-House Pharmacy',
    desc: 'Genuine medicines and surgical supplies available on campus at any hour, including nights and holidays.',
    grad: 'from-[#071530] via-[#0B3A5C] to-[#0EA5E9]',
    dept: 'General Medicine & Surgery',
    features: ['Open round the clock, every day', 'Genuine, batch-verified medicines', 'Surgical & implant supplies on campus', 'Prescription counselling at the counter'],
    chips: ['24×7', 'Genuine', 'On-Campus']
  }
];

const CARE_STANDARDS = [
  { no: '01', title: 'Emergency & Rapid Triage', icon: Ambulance, grad: 'from-rose-500 to-red-600', surface: 'bg-white', text: 'Every emergency patient is triaged on arrival and treatment begins before formalities. Trauma team, ICU and ambulance stay on standby 24×7.', points: ['Immediate triage on arrival', 'Trauma & ICU on standby', 'Formalities after stabilisation'] },
  { no: '02', title: 'Maternity & Women Care', icon: HeartPulse, grad: 'from-pink-500 to-rose-500', surface: 'bg-[#F4F7FB]', text: 'From antenatal visits to painless delivery and high-risk pregnancy management, led by our chairperson and a caring nursing team.', points: ['Antenatal & postnatal programmes', 'Painless & safe delivery options', 'PCOS, fertility & wellness care'] },
  { no: '03', title: 'Joint, Spine & Eye Diagnostics', icon: ScanLine, grad: 'from-[#1D63DC] to-[#0EA5E9]', surface: 'bg-white', text: 'Precise imaging, bone assessment, vision testing and glaucoma screening help our specialists decide the right treatment early.', points: ['Digital X-Ray & bone evaluation', 'Computerized vision testing', 'Cataract & glaucoma screening'] },
  { no: '04', title: 'Paperless OPD & Live Tracking', icon: Smartphone, grad: 'from-violet-500 to-indigo-600', surface: 'bg-[#F4F7FB]', text: 'Book an OPD slip online, receive a Booking ID, and track confirmation by ID or mobile number without queueing at the counter.', points: ['Instant digital OPD slip', 'Track status by ID or mobile', 'WhatsApp confirmation from reception'] }
];

const HEALTH_PACKAGES = [
  { name: 'Basic Wellness Check', tag: 'Essential', tests: 38, price: '₹999', old: '₹1,800', grad: 'from-sky-500 to-cyan-500', dept: 'General Medicine & Surgery', features: ['Complete Blood Count', 'Blood Sugar (Fasting)', 'Lipid Profile', 'Liver & Kidney Panel', 'Physician Consultation'] },
  { name: 'Executive Full Body Checkup', tag: 'Most Popular', tests: 72, price: '₹2,499', old: '₹4,200', grad: 'from-[#1D63DC] to-indigo-600', dept: 'General Medicine & Surgery', features: ['All Basic Wellness Tests', 'Thyroid & Vitamin D/B12', 'ECG & Chest X-Ray', 'Abdomen Ultrasound', 'Diet & Lifestyle Counselling'] },
  { name: 'Senior Citizen Cardiac & Ortho Care', tag: '60+ Years', tests: 64, price: '₹3,299', old: '₹5,400', grad: 'from-amber-500 to-orange-500', dept: 'Orthopedics & Joint Care', features: ['ECG & 2D Echo Screening', 'Bone Density Evaluation', 'Cardiac Risk Markers', 'Joint & Spine Assessment', 'Eye & BP Screening'] }
];

const TESTIMONIALS = [
  { name: 'Sunita Verma', place: 'Chinhat, Lucknow', dept: 'Gynecology & Obstetrics', grad: 'from-rose-500 to-pink-500', story: 'From regular antenatal visits to a safe, comfortable delivery, the team stayed with us at every step. The nursing staff was caring and the billing was transparent.' },
  { name: 'Anil Kumar Yadav', place: 'Gomti Nagar Extension', dept: 'Orthopedics & Joint Care', grad: 'from-amber-500 to-orange-500', story: 'After my knee injury I could barely walk. Proper diagnosis, timely treatment and guided physiotherapy got me back on my feet within weeks.' },
  { name: 'Fatima Begum', place: 'Deva Road, Lucknow', dept: 'Ophthalmology (Eye Care)', grad: 'from-sky-500 to-cyan-500', story: 'My mother’s cataract evaluation was quick and well explained. The TPA desk handled the insurance paperwork so we did not have to run around.' }
];

const FAQS = [
  { q: 'What are the OPD timings?', a: 'General OPD runs from 9:00 AM to 5:00 PM, with individual specialist timings listed in our Specialists directory. Emergency and trauma care is available 24×7.' },
  { q: 'How do I get admitted in an emergency?', a: 'Come directly to the Emergency & Trauma entrance or call our 24×7 helpline at +91 98390-00000. Our triage team will begin treatment immediately; formalities can be completed afterwards.' },
  { q: 'Which documents are needed for cashless insurance?', a: 'Please carry your health insurance card or e-card, a valid photo ID, and the policy number. Our TPA helpdesk will coordinate pre-authorisation with your insurer.' },
  { q: 'How and when can I collect my lab reports?', a: 'Most routine pathology and imaging reports are ready the same day. Collect them from the diagnostics counter with your OPD slip or Booking ID.' }
];

const NAV_LINKS = [
  ['#home', 'Home'],
  ['#wings', 'Facilities'],
  ['#standards', 'Care'],
  ['#departments', 'Departments'],
  ['#doctors', 'Specialists'],
  ['#about', 'About'],
  ['#packages', 'Packages'],
  ['#contact', 'Contact']
];

const STAFF_AUTH = { id: 'ADMIN-JI', pin: '2026' };

const statusStyle = (status) =>
  status === 'Confirmed'
    ? 'bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200'
    : status === 'Cancelled'
    ? 'bg-rose-100 text-rose-700 ring-1 ring-rose-200'
    : 'bg-amber-100 text-amber-700 ring-1 ring-amber-200';

const gradText = 'bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] bg-clip-text text-transparent';

const inputCls =
  'w-full px-3.5 py-2.5 text-sm bg-slate-50/70 border border-slate-200 rounded-xl focus:outline-none focus:border-[#1D63DC] focus:ring-4 focus:ring-blue-500/10 transition';

const todayISO = () => new Date().toISOString().split('T')[0];

const AdyantLogo = ({ compact = false }) => (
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
      <span className="block text-sm font-extrabold tracking-tight text-[#0B1F44] sm:text-base">ADYANT INSTITUTE</span>
      {!compact && (
        <span className="block text-[10px] font-bold tracking-widest text-[#0EA5E9] uppercase">Of Medical Science</span>
      )}
    </div>
  </div>
);

const SectionHead = ({ eyebrow, title, accent, sub, light = false }) => (
  <div className="text-center max-w-2xl mx-auto mb-12">
    <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#0EA5E9]">{eyebrow}</span>
    <h2 className={`text-2xl sm:text-4xl font-extrabold mt-1 leading-tight ${light ? 'text-white' : 'text-[#0B1F44]'}`}>
      {title} <span className={light ? 'text-sky-300' : gradText}>{accent}</span>
    </h2>
    {sub && <p className={`text-sm mt-3 ${light ? 'text-slate-300' : 'text-slate-500'}`}>{sub}</p>}
  </div>
);

export default function App() {
  const [viewMode, setViewMode] = useState('public');
  const [mobileMenu, setMobileMenu] = useState(false);

  const [isStaffLoggedIn, setIsStaffLoggedIn] = useState(() => sessionStorage.getItem('adyant_staff_auth') === 'true');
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
  const [quickDate, setQuickDate] = useState(todayISO());
  const [activeIntent, setActiveIntent] = useState('Women & Maternity');
  const [activeWing, setActiveWing] = useState('ot');
  const [copiedId, setCopiedId] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  const [bookingForm, setBookingForm] = useState({
    patientName: '',
    phone: '',
    department: 'Gynecology & Obstetrics',
    doctor: 'Dr. Richa Mishra',
    date: todayISO(),
    packageName: ''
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

  const toastEl = toastMsg ? (
    <div className="fixed bottom-5 right-5 z-[60] flex items-center gap-2 bg-gradient-to-r from-[#071530] to-[#0B1F44] text-white px-4 py-3 rounded-2xl shadow-2xl shadow-blue-950/40 border border-white/15 text-xs font-semibold">
      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
      {toastMsg}
    </div>
  ) : null;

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
    if (staffIdInput.trim().toUpperCase() === STAFF_AUTH.id && staffPinInput.trim() === STAFF_AUTH.pin) {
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

  const openBookingWithDept = (deptName = 'Gynecology & Obstetrics', docName = '', customDate = '', packageName = '') => {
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
      date: customDate || todayISO(),
      packageName
    });
    setGeneratedBooking(null);
    setCopiedId(false);
    setBookingModalOpen(true);
  };

  const openTrack = () => {
    setTrackQuery('');
    setTrackedResults(null);
    setTrackModalOpen(true);
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    const newId = `ADY-2026-${100 + appointments.length + 1}`;
    const entry = {
      id: newId,
      ...bookingForm,
      status: 'Pending',
      createdAt: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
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
    setTrackedResults(appointments.filter((item) => item.id.toLowerCase() === q || item.phone.includes(q)));
  };

  const updateAppointmentStatus = (id, newStatus) => {
    setAppointments((prev) => prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item)));
    showToast(`${id} marked as ${newStatus}`);
  };

  const toggleDoctorAvailability = (id) => {
    setDoctors((prev) => prev.map((doc) => (doc.id === id ? { ...doc, available: !doc.available } : doc)));
    showToast('Doctor OPD status updated');
  };

  const handleAddDoctor = (e) => {
    e.preventDefault();
    if (!newDoctor.name.trim()) return;
    const created = { id: `doc-${Date.now()}`, ...newDoctor, available: true };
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

  const pickIntent = (pill) => {
    setActiveIntent(pill.label);
    setQuickDept(pill.dept);
  };

  const pickQuickDept = (value) => {
    setQuickDept(value);
    const match = INTENT_PILLS.find((p) => p.dept === value);
    setActiveIntent(match ? match.label : '');
  };

  const visibleDoctors = doctors.filter((doc) => {
    const matchesDept = deptFilter === 'All' || doc.department === deptFilter;
    const s = doctorSearch.toLowerCase();
    const matchesText = doc.name.toLowerCase().includes(s) || doc.department.toLowerCase().includes(s);
    return matchesDept && matchesText;
  });

  if (viewMode === 'admin' && isStaffLoggedIn) {
    const filteredAppointments = appointments.filter((app) => {
      const matchesStatus = statusFilter === 'All' || app.status === statusFilter;
      const s = adminSearch.toLowerCase();
      const matchesSearch =
        app.patientName.toLowerCase().includes(s) || app.id.toLowerCase().includes(s) || app.phone.includes(adminSearch);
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
        {badge > 0 && <span className="bg-[#C82333] text-white text-xs px-2 py-0.5 rounded-full font-bold">{badge}</span>}
      </button>
    );

    return (
      <div className="min-h-screen bg-[#F4F7FB] flex flex-col lg:flex-row relative overflow-x-clip">
        <div className="pointer-events-none absolute top-0 right-0 w-[700px] h-[500px] bg-[radial-gradient(circle_at_center,rgba(14,165,233,0.14),transparent_65%)]" />
        {toastEl}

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

            <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-300/70 px-3 mb-2">Hospital Control</p>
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
                Reception & <span className={gradText}>Admin Control</span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-500">Deva Road, Chinhat, Lucknow • Live OPD & Appointment Desk</p>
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
                  <button onClick={() => setAdminTab('appointments')} className="text-xs font-bold text-[#1D63DC] hover:underline">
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
                            {item.packageName && <p className="text-[11px] font-semibold text-[#0EA5E9]">{item.packageName}</p>}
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
                        <td className="py-3.5 px-4 text-slate-600">
                          {item.department}
                          {item.packageName && <p className="text-[11px] font-semibold text-[#0EA5E9]">{item.packageName}</p>}
                        </td>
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
              <form onSubmit={handleAddDoctor} className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xl shadow-blue-950/5 space-y-4 h-fit">
                <div className="flex items-center gap-2 text-[#0B1F44] font-bold">
                  <div className="p-2 rounded-xl bg-gradient-to-br from-[#1D63DC] to-[#0EA5E9] text-white shadow-lg shadow-blue-600/30">
                    <UserPlus className="w-4 h-4" />
                  </div>
                  <h3>Add New Specialist</h3>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Doctor Name</label>
                  <input type="text" required placeholder="Dr. Amitabh Saxena" value={newDoctor.name} onChange={(e) => setNewDoctor({ ...newDoctor, name: e.target.value })} className={inputCls} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Qualification</label>
                  <input type="text" required placeholder="MBBS, MD (Cardiology)" value={newDoctor.qualification} onChange={(e) => setNewDoctor({ ...newDoctor, qualification: e.target.value })} className={inputCls} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Department</label>
                  <select value={newDoctor.department} onChange={(e) => setNewDoctor({ ...newDoctor, department: e.target.value })} className={inputCls}>
                    {DEPARTMENTS.map((d) => (
                      <option key={d.title} value={d.title}>{d.title}</option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">OPD Timing</label>
                    <input type="text" value={newDoctor.timing} onChange={(e) => setNewDoctor({ ...newDoctor, timing: e.target.value })} className={inputCls} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Experience</label>
                    <input type="text" value={newDoctor.experience} onChange={(e) => setNewDoctor({ ...newDoctor, experience: e.target.value })} className={inputCls} />
                  </div>
                </div>
                <button type="submit" className="w-full py-3 bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] hover:opacity-95 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-600/25 transition">
                  Save Doctor Profile
                </button>
              </form>

              <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {doctors.map((doc) => (
                  <div key={doc.id} className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xl shadow-blue-950/5 flex flex-col justify-between hover:-translate-y-1 transition">
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-blue-50 text-[#1D63DC]">{doc.department}</span>
                        <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${doc.available ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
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
                        doc.available ? 'border-rose-200 text-rose-600 hover:bg-rose-50' : 'border-emerald-200 text-emerald-700 hover:bg-emerald-50'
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

  const bookingDoctors = (() => {
    const deptDocs = doctors.filter((d) => d.available && d.department === bookingForm.department);
    return deptDocs.length > 0 ? deptDocs : doctors.filter((d) => d.available);
  })();

  const staffBtnLabel = isStaffLoggedIn ? 'Admin Dashboard →' : 'Staff Login →';
  const wing = WINGS.find((w) => w.key === activeWing) || WINGS[0];
  const WingIcon = wing.icon;

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FB] relative overflow-x-clip">
      <div className="pointer-events-none absolute top-0 left-0 w-full h-[900px] bg-[radial-gradient(ellipse_at_top_left,rgba(29,99,220,0.16),transparent_55%),radial-gradient(ellipse_at_top_right,rgba(14,165,233,0.16),transparent_50%)]" />
      <div className="pointer-events-none absolute top-[2400px] -right-40 w-[600px] h-[600px] rounded-full bg-sky-300/15 blur-3xl" />
      <div className="pointer-events-none absolute top-[4800px] -left-40 w-[600px] h-[600px] rounded-full bg-blue-400/10 blur-3xl" />

      {toastEl}

      <div className="relative z-50 bg-gradient-to-r from-[#061229] via-[#0B1F44] to-[#132E63] text-blue-100 text-xs py-2.5 px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 bg-gradient-to-r from-[#C82333] to-rose-600 text-white font-bold px-3 py-1 rounded-full shadow-lg shadow-rose-900/40">
              <Activity className="w-3.5 h-3.5 animate-pulse" />
              24×7 Emergency & Trauma
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-slate-200">
              <MapPin className="w-3.5 h-3.5 text-sky-400" />
              Deva Road, Chinhat, Lucknow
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
              {staffBtnLabel}
            </button>
          </div>
        </div>
      </div>

      <header className="sticky top-3 z-40 px-4 mt-3">
        <nav className="max-w-7xl mx-auto bg-white/75 backdrop-blur-xl border border-white/80 shadow-xl shadow-blue-950/10 ring-1 ring-slate-200/60 rounded-full px-5 py-2.5 flex items-center justify-between">
          <a href="#home">
            <AdyantLogo />
          </a>

          <ul className="hidden xl:flex items-center gap-0.5 text-sm font-semibold text-[#0B1F44]">
            {NAV_LINKS.map(([href, label]) => (
              <li key={href}>
                <a href={href} className="px-3 py-2 rounded-full hover:bg-blue-50 hover:text-[#1D63DC] transition">
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden sm:flex items-center gap-2.5">
            <button onClick={openTrack} className="px-4 py-2 rounded-full text-xs font-bold bg-[#EEF5FF] text-[#1D63DC] hover:bg-blue-100 border border-blue-200/60 transition">
              Track Status
            </button>
            <button
              onClick={() => openBookingWithDept()}
              className="px-5 py-2.5 rounded-full text-xs font-bold bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] hover:shadow-lg text-white shadow-md shadow-blue-600/30 transition"
            >
              Book Appointment
            </button>
          </div>

          <button onClick={() => setMobileMenu(!mobileMenu)} className="xl:hidden p-2 rounded-full bg-slate-100 text-[#0B1F44]">
            {mobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>

        {mobileMenu && (
          <div className="xl:hidden max-w-7xl mx-auto mt-2 bg-white/95 backdrop-blur-xl rounded-3xl p-5 shadow-2xl border border-slate-100 space-y-3">
            {NAV_LINKS.map(([href, label]) => (
              <a key={href} href={href} onClick={() => setMobileMenu(false)} className="block py-1.5 font-semibold">
                {label}
              </a>
            ))}
            <div className="pt-2 flex flex-wrap gap-2">
              <button
                onClick={() => {
                  setMobileMenu(false);
                  openTrack();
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
              {staffBtnLabel}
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
              <span className="bg-gradient-to-r from-[#1D63DC] via-[#0EA5E9] to-[#22D3EE] bg-clip-text text-transparent">Advanced Medical</span>{' '}
              <span className="bg-gradient-to-r from-[#0B1F44] to-[#1D63DC] bg-clip-text text-transparent">Excellence</span>
            </h1>

            <p className="text-slate-600 text-base sm:text-lg max-w-2xl leading-relaxed">
              Adyant Institute of Medical Science brings 24×7 emergency care, experienced specialists, modern diagnostics, and patient-first treatment together under one roof on Deva Road, Chinhat.
            </p>

            <div className="pt-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-[#0EA5E9]" />
                What do you need today?
              </p>
              <div className="flex flex-wrap gap-2">
                {INTENT_PILLS.map((pill) => {
                  const Icon = pill.icon;
                  const active = activeIntent === pill.label;
                  return (
                    <button
                      key={pill.label}
                      onClick={() => pickIntent(pill)}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition border ${
                        active
                          ? 'bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] text-white border-transparent shadow-lg shadow-blue-600/30 -translate-y-0.5'
                          : 'bg-white/80 backdrop-blur text-[#0B1F44] border-slate-200 hover:border-[#1D63DC]/50 hover:-translate-y-0.5'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {pill.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                onClick={() => openBookingWithDept(quickDept, '', quickDate)}
                className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] hover:shadow-xl hover:-translate-y-0.5 text-white font-bold text-sm shadow-lg shadow-blue-600/30 inline-flex items-center gap-2 transition"
              >
                Book OPD Appointment
                <ArrowRight className="w-4 h-4" />
              </button>
              <a href="#departments" className="px-6 py-3.5 rounded-full bg-white hover:bg-slate-50 text-[#0B1F44] border border-slate-200/90 font-bold text-sm shadow-lg shadow-blue-950/5 transition">
                Explore Departments
              </a>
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
                  <BadgeCheck className="w-3.5 h-3.5 text-[#1D63DC]" />
                  NABH Protocol • Cashless TPA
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
                onChange={(e) => pickQuickDept(e.target.value)}
                className="px-4 py-3 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-2xl text-[#0B1F44] focus:outline-none focus:border-[#1D63DC] focus:ring-4 focus:ring-blue-500/10"
              >
                {DEPARTMENTS.map((d) => (
                  <option key={d.title} value={d.title}>{d.title}</option>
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

      <section className="relative z-10 pt-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Cashless treatment accepted with leading insurers & TPA</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {INSURANCE_PARTNERS.map((p) => (
              <div key={p} className="inline-flex items-center gap-2.5 bg-white rounded-full border border-slate-200/80 shadow-lg shadow-blue-950/5 pl-2 pr-5 py-2 hover:-translate-y-1 hover:border-[#1D63DC]/40 transition">
                <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#1D63DC] to-[#0EA5E9] text-white flex items-center justify-center shadow-md shadow-blue-600/25">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <span className="text-xs font-extrabold text-[#0B1F44]">{p}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 relative overflow-hidden bg-gradient-to-r from-[#050f24] via-[#0B1F44] to-[#163B7A] text-white py-12 px-4">
          <div className="pointer-events-none absolute -top-20 left-1/4 w-96 h-96 rounded-full bg-[#0EA5E9]/20 blur-3xl" />
          <div className="relative max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-5 text-center">
            {METRICS.map(([value, label]) => (
              <div key={label} className="p-5 rounded-3xl bg-white/5 backdrop-blur border border-white/10 shadow-xl shadow-black/20 hover:bg-white/10 transition">
                <p className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-sky-200 to-cyan-300 bg-clip-text text-transparent">{value}</p>
                <p className="text-xs sm:text-sm text-slate-200 mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="wings" className="relative z-10 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <SectionHead
            eyebrow="Hospital Wings"
            title="Everything You Need,"
            accent="On One Campus"
            sub="Explore the critical facilities that support every consultation, surgery and recovery."
          />

          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {WINGS.map((w) => {
              const Icon = w.icon;
              const active = w.key === activeWing;
              return (
                <button
                  key={w.key}
                  onClick={() => setActiveWing(w.key)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition border ${
                    active
                      ? 'bg-gradient-to-r from-[#0B1F44] to-[#1D63DC] text-white border-transparent shadow-lg shadow-blue-900/30'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-[#1D63DC]/40 hover:text-[#1D63DC]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {w.tab}
                </button>
              );
            })}
          </div>

          <div key={wing.key} className={`relative overflow-hidden rounded-[32px] bg-gradient-to-br ${wing.grad} text-white p-6 sm:p-10 shadow-2xl shadow-blue-950/25 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center`}>
            <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-white/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#0EA5E9]/25 blur-3xl" />

            <div className="relative lg:col-span-7 space-y-5">
              <div className="w-14 h-14 rounded-2xl bg-white/15 backdrop-blur border border-white/25 flex items-center justify-center shadow-lg">
                <WingIcon className="w-7 h-7" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight">{wing.title}</h3>
              <p className="text-sm sm:text-base text-slate-100/90 leading-relaxed max-w-xl">{wing.desc}</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {wing.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm bg-white/10 backdrop-blur border border-white/15 rounded-2xl px-4 py-3">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-sky-300" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => openBookingWithDept(wing.dept)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#0B1F44] font-extrabold text-sm shadow-xl hover:-translate-y-0.5 transition"
              >
                Book a Consultation
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="relative lg:col-span-5">
              <div className="rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 p-6 shadow-2xl">
                <p className="text-[11px] font-bold uppercase tracking-wider text-sky-200">Wing Highlights</p>
                <div className="grid grid-cols-3 gap-3 mt-4">
                  {wing.chips.map((c) => (
                    <div key={c} className="rounded-2xl bg-white/15 border border-white/20 py-5 text-center">
                      <WingIcon className="w-5 h-5 mx-auto text-sky-200" />
                      <p className="text-xs font-extrabold mt-2">{c}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex items-center gap-3 rounded-2xl bg-[#071530]/60 border border-white/10 p-4">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </span>
                  <p className="text-xs font-semibold text-slate-100">Operational on campus, Deva Road, Chinhat</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="standards" className="relative z-10 py-16 px-4 bg-[#071530]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 lg:sticky lg:top-28 self-start space-y-5">
            <span className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur text-sky-200 text-xs font-bold px-3.5 py-1 rounded-full border border-white/15">
              <Sparkles className="w-3.5 h-3.5" />
              Our Care Standards
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              Care That Follows a <span className="text-sky-300">Clear Standard</span>
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Four commitments shape every patient journey at Adyant, from the first emergency call to the last follow-up on your phone.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => openBookingWithDept()}
                className="px-6 py-3 rounded-full bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] text-white font-bold text-sm shadow-lg shadow-blue-600/40 hover:-translate-y-0.5 transition inline-flex items-center gap-2"
              >
                Book OPD Slip
                <ArrowRight className="w-4 h-4" />
              </button>
              <button onClick={openTrack} className="px-6 py-3 rounded-full bg-white/10 border border-white/20 text-white font-bold text-sm hover:bg-white/20 transition">
                Track Status
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 pb-10">
            {CARE_STANDARDS.map((c, i) => {
              const Icon = c.icon;
              return (
                <div key={c.no} className="sticky mb-8" style={{ top: 112 + i * 28 }}>
                  <div className={`${c.surface} rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-2xl shadow-black/30`}>
                    <div className="flex items-start justify-between gap-4">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${c.grad} text-white flex items-center justify-center shadow-lg`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className={`text-5xl font-extrabold ${gradText}`}>{c.no}</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#0B1F44] mt-4">{c.title}</h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">{c.text}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {c.points.map((p) => (
                        <li key={p} className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-blue-50 text-[#1D63DC] border border-blue-100">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="departments" className="relative z-10 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <SectionHead
            eyebrow="Clinical Specialities"
            title="Our Dedicated"
            accent="Medical Departments"
            sub="Select a department to consult with our senior specialists or schedule a same-day OPD visit."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DEPARTMENTS.map((dept) => {
              const IconComponent = dept.icon;
              return (
                <div
                  key={dept.title}
                  className={`group relative overflow-hidden bg-gradient-to-br ${dept.tint} to-white rounded-3xl p-6 border border-slate-200/80 shadow-xl shadow-blue-950/5 hover:shadow-2xl hover:-translate-y-1.5 hover:border-[#1D63DC]/40 transition-all duration-300 flex flex-col justify-between`}
                >
                  <div>
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${dept.grad} text-white shadow-lg ${dept.glow} flex items-center justify-center mb-5 group-hover:scale-110 group-hover:-rotate-3 transition`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-extrabold text-[#0B1F44] mb-2">{dept.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed mb-4">{dept.desc}</p>
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {dept.tags.map((t) => (
                        <span key={t} className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white border border-slate-200 text-slate-600">
                          {t}
                        </span>
                      ))}
                    </div>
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

      <section id="doctors" className="relative z-10 py-16 px-4 bg-white border-y border-slate-200/60">
        <div className="max-w-7xl mx-auto">
          <SectionHead
            eyebrow="OPD Schedule & Panel"
            title="Meet Our"
            accent="Senior Specialists"
            sub="Filter by speciality or search doctor name. Live OPD status synced with reception."
          />

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8 bg-gradient-to-r from-[#F4F7FB] to-white p-3 rounded-2xl border border-slate-200/80 shadow-lg shadow-blue-950/5">
            <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
              <button
                onClick={() => setDeptFilter('All')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                  deptFilter === 'All'
                    ? 'bg-gradient-to-r from-[#0B1F44] to-[#1D63DC] text-white shadow-md'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/70'
                }`}
              >
                All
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
                  {d.short}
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

          {visibleDoctors.length === 0 && <p className="text-center text-sm text-slate-500 py-10">No specialists match your search.</p>}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleDoctors.map((doc) => {
              const initials = doc.name.replace('Dr. ', '').split(' ').map((n) => n[0]).join('').slice(0, 2);
              return (
                <div
                  key={doc.id}
                  className="rounded-3xl p-6 bg-gradient-to-br from-[#F8FAFC] to-white border border-slate-200/80 shadow-xl shadow-blue-950/5 hover:shadow-2xl hover:-translate-y-1.5 hover:border-blue-200 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-blue-100/80 text-[#1D63DC]">{doc.department}</span>
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                          doc.available ? 'bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200' : 'bg-rose-100 text-rose-700 ring-1 ring-rose-200'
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

      <section id="about" className="relative z-10 py-16 px-4">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-blue-950/15 border border-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80"
                  alt="Adyant Hospital Infrastructure"
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071530]/60 to-transparent" />
                <div className="absolute top-4 left-4 bg-[#0B1F44]/90 backdrop-blur-md text-white px-4 py-2 rounded-2xl text-xs font-bold shadow-lg border border-white/10">
                  20+ Years Clinical Legacy
                </div>
                <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-xl rounded-2xl p-3.5 grid grid-cols-3 text-center shadow-xl">
                  <div>
                    <p className="text-base font-extrabold text-[#1D63DC]">300+</p>
                    <p className="text-[10px] font-semibold text-slate-500">Beds</p>
                  </div>
                  <div className="border-x border-slate-200">
                    <p className="text-base font-extrabold text-[#0B1F44]">Modular</p>
                    <p className="text-[10px] font-semibold text-slate-500">Operation Theatres</p>
                  </div>
                  <div>
                    <p className="text-base font-extrabold text-[#C82333]">ICU</p>
                    <p className="text-[10px] font-semibold text-slate-500">Ventilator Ready</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0EA5E9]">About Institution</span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0B1F44] leading-tight">
                Welcome to <span className={gradText}>Adyant Institute</span> of Medical Science
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Located near Uptron Chauraha on Deva Road, Chinhat, Adyant Institute of Medical Science combines accessible multi-speciality hospital care with modern medical training and diagnostics. Our campus features modular operation theatres, intensive care units, in-house pathology, and round-the-clock pharmacy support.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  [Building2, 'Eco-Friendly Campus', 'Spacious, hygienic wards & green recovery zones.'],
                  [Syringe, 'Modular OT Complex', 'Infection-controlled operation theatres for safer surgeries.'],
                  [Bed, 'Intensive Care Units', 'Monitored ICU beds with ventilator and critical-care support.'],
                  [Users, 'Patient-First Team', 'Dedicated nursing & specialist doctors on duty.']
                ].map(([Icon, title, text]) => (
                  <div key={title} className="p-4 rounded-2xl bg-gradient-to-br from-[#F4F7FB] to-white border border-slate-200/80 shadow-lg shadow-blue-950/5 hover:border-[#1D63DC]/40 hover:-translate-y-1 transition flex gap-3">
                    <div className="w-10 h-10 shrink-0 rounded-xl bg-gradient-to-br from-[#1D63DC] to-[#0EA5E9] text-white flex items-center justify-center shadow-md shadow-blue-600/25">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-[#0B1F44]">{title}</h4>
                      <p className="text-xs text-slate-500 mt-1">{text}</p>
                    </div>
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
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                {[
                  ['Vision', 'Ethical, affordable and precise care for every family.'],
                  ['Expertise', 'Gynecology, obstetrics and high-risk pregnancy care.'],
                  ['Commitment', 'Patient-first treatment with transparent billing.']
                ].map(([t, d]) => (
                  <div key={t} className="rounded-2xl bg-white/10 backdrop-blur border border-white/15 p-3.5">
                    <p className="text-xs font-extrabold text-sky-300 uppercase tracking-wide">{t}</p>
                    <p className="text-xs text-slate-200 mt-1 leading-relaxed">{d}</p>
                  </div>
                ))}
              </div>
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
                className="relative w-full h-80 object-cover rounded-3xl shadow-2xl border-2 border-white/80"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="packages" className="relative z-10 py-16 px-4 bg-white border-y border-slate-200/60">
        <div className="max-w-7xl mx-auto">
          <SectionHead
            eyebrow="Preventive Care"
            title="Preventive Health"
            accent="Checkup Packages"
            sub="Catch problems early with curated screening packages, reports delivered the same day."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HEALTH_PACKAGES.map((pkg) => {
              const featured = pkg.tag === 'Most Popular';
              return (
                <div
                  key={pkg.name}
                  className={`relative rounded-3xl p-6 border flex flex-col justify-between hover:-translate-y-2 transition-all duration-300 ${
                    featured
                      ? 'bg-gradient-to-br from-[#071530] via-[#0B1F44] to-[#163B7A] text-white border-transparent shadow-2xl shadow-blue-950/30 md:scale-105'
                      : 'bg-white border-slate-200/80 shadow-xl shadow-blue-950/5'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${pkg.grad} text-white flex items-center justify-center shadow-lg`}>
                        <ClipboardList className="w-5 h-5" />
                      </div>
                      <span className={`text-[11px] font-bold px-3 py-1 rounded-full ${featured ? 'bg-amber-400 text-[#0B1F44]' : 'bg-blue-50 text-[#1D63DC]'}`}>
                        {pkg.tag}
                      </span>
                    </div>
                    <h3 className={`text-lg font-extrabold leading-snug ${featured ? 'text-white' : 'text-[#0B1F44]'}`}>{pkg.name}</h3>
                    <p className={`text-xs font-semibold mt-1 ${featured ? 'text-sky-300' : 'text-[#0EA5E9]'}`}>{pkg.tests}+ Tests & Screenings</p>
                    <div className="flex items-end gap-2 mt-4">
                      <span className={`text-3xl font-extrabold ${featured ? 'text-white' : 'text-[#0B1F44]'}`}>{pkg.price}</span>
                      <span className="text-sm line-through mb-1 text-slate-400">{pkg.old}</span>
                    </div>
                    <ul className="mt-5 space-y-2.5">
                      {pkg.features.map((f) => (
                        <li key={f} className={`flex items-start gap-2 text-sm ${featured ? 'text-slate-200' : 'text-slate-600'}`}>
                          <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${featured ? 'text-sky-300' : 'text-emerald-500'}`} />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    onClick={() => openBookingWithDept(pkg.dept, '', '', pkg.name)}
                    className={`mt-6 w-full py-3 rounded-full text-sm font-bold transition ${
                      featured
                        ? 'bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] text-white shadow-lg shadow-blue-600/40 hover:opacity-95'
                        : 'bg-[#0B1F44] hover:bg-[#1D63DC] text-white'
                    }`}
                  >
                    Book Package
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="stories" className="relative z-10 py-16 px-4">
        <div className="max-w-7xl mx-auto space-y-16">
          <div>
            <SectionHead eyebrow="Patient Stories" title="Recovery Journeys from" accent="Our Patients" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((t) => (
                <div key={t.name} className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xl shadow-blue-950/5 hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <Quote className="w-7 h-7 text-[#0EA5E9]/60" />
                      <div className="flex gap-0.5">
                        {[0, 1, 2, 3, 4].map((i) => (
                          <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{t.story}</p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-3">
                    <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${t.grad} text-white font-extrabold text-sm flex items-center justify-center shadow-lg`}>
                      {t.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                    </div>
                    <div>
                      <p className="text-sm font-extrabold text-[#0B1F44]">{t.name}</p>
                      <p className="text-[11px] text-slate-500">{t.place}</p>
                      <span className="inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-[#1D63DC]">{t.dept}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-3xl mx-auto w-full">
            <SectionHead eyebrow="Need Help?" title="Patient" accent="FAQs" />
            <div className="space-y-3">
              {FAQS.map((f, i) => {
                const isOpen = openFaq === i;
                return (
                  <div
                    key={f.q}
                    className={`bg-white rounded-2xl border shadow-lg shadow-blue-950/5 overflow-hidden transition ${isOpen ? 'border-[#1D63DC]/40' : 'border-slate-200/80'}`}
                  >
                    <button onClick={() => setOpenFaq(isOpen ? -1 : i)} className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left">
                      <span className="text-sm font-bold text-[#0B1F44]">{f.q}</span>
                      <span
                        className={`w-7 h-7 shrink-0 rounded-full flex items-center justify-center transition ${
                          isOpen ? 'bg-gradient-to-br from-[#1D63DC] to-[#0EA5E9] text-white' : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>
                    <div className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                      <div className="overflow-hidden">
                        <p className="px-5 pb-5 text-sm text-slate-600 leading-relaxed">{f.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 px-4 pb-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-r from-[#7f1020] via-[#C82333] to-[#e11d48] text-white p-8 shadow-2xl shadow-rose-900/30 flex flex-col justify-between gap-6">
            <div className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-white/15 blur-3xl" />
            <div className="relative flex items-start gap-4">
              <div className="w-14 h-14 shrink-0 rounded-2xl bg-white/20 backdrop-blur border border-white/30 flex items-center justify-center">
                <Siren className="w-7 h-7 animate-pulse" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-rose-100">24×7 Ambulance & Emergency Helpline</p>
                <h3 className="text-2xl sm:text-3xl font-extrabold mt-1">Emergency? Call us right now.</h3>
                <p className="text-sm text-rose-50 mt-1.5">Trauma team, ICU and ambulance support are always on standby at Deva Road, Chinhat.</p>
              </div>
            </div>
            <div className="relative flex flex-wrap gap-3">
              <a href="tel:+919839000000" className="inline-flex items-center gap-2 bg-white text-[#9E1B2B] px-6 py-3.5 rounded-full font-extrabold text-sm shadow-xl hover:-translate-y-0.5 transition">
                <Phone className="w-4 h-4" />
                +91 98390-00000
              </a>
              <a
                href="https://wa.me/919839000000"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 border border-white/30 text-white px-6 py-3.5 rounded-full font-bold text-sm transition"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </a>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#071530] via-[#0B1F44] to-[#1D63DC] text-white p-8 shadow-2xl shadow-blue-950/30 flex flex-col justify-between gap-6">
            <div className="pointer-events-none absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-[#0EA5E9]/30 blur-3xl" />
            <div className="relative flex items-start gap-4">
              <div className="w-14 h-14 shrink-0 rounded-2xl bg-white/15 backdrop-blur border border-white/25 flex items-center justify-center">
                <Calendar className="w-7 h-7" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-sky-200">Planned Visit & OPD Appointment</p>
                <h3 className="text-2xl sm:text-3xl font-extrabold mt-1">Skip the queue. Book your slot.</h3>
                <p className="text-sm text-slate-200 mt-1.5">Reserve an OPD slip in under a minute and track confirmation with your Booking ID or mobile number.</p>
              </div>
            </div>
            <div className="relative flex flex-wrap gap-3">
              <button
                onClick={() => openBookingWithDept()}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] text-white px-6 py-3.5 rounded-full font-extrabold text-sm shadow-xl shadow-blue-600/40 hover:-translate-y-0.5 transition"
              >
                Book Appointment
                <ArrowRight className="w-4 h-4" />
              </button>
              <button onClick={openTrack} className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 border border-white/30 text-white px-6 py-3.5 rounded-full font-bold text-sm transition">
                Track Status
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer id="contact" className="relative z-10 bg-gradient-to-b from-[#0B1F44] to-[#050f24] text-slate-300 pt-14 pb-8 px-4 mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/10">
          <div className="space-y-4">
            <div className="bg-white inline-block p-3 rounded-2xl shadow-lg">
              <AdyantLogo />
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Multi-Speciality Hospital & Medical Science Institute serving Lucknow with 24×7 emergency care, ICU, diagnostics, and compassionate specialists.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#home" className="hover:text-white">Home</a></li>
              <li><a href="#wings" className="hover:text-white">Hospital Facilities</a></li>
              <li><a href="#departments" className="hover:text-white">Medical Departments</a></li>
              <li><a href="#doctors" className="hover:text-white">Doctors OPD Panel</a></li>
              <li><a href="#about" className="hover:text-white">About & Dr. Richa Mishra</a></li>
              <li><a href="#packages" className="hover:text-white">Health Packages</a></li>
              <li>
                <button onClick={openTrack} className="hover:text-white">Track Appointment</button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">OPD & Visiting Hours</h4>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center justify-between gap-3">
                <span>General OPD</span>
                <span className="text-white font-semibold">9 AM – 5 PM</span>
              </li>
              <li className="flex items-center justify-between gap-3">
                <span>Specialist OPD</span>
                <span className="text-white font-semibold">10 AM – 6 PM</span>
              </li>
              <li className="flex items-center justify-between gap-3">
                <span>Diagnostics & Pharmacy</span>
                <span className="text-white font-semibold">24×7</span>
              </li>
              <li className="flex items-center justify-between gap-3">
                <span>Emergency & Trauma</span>
                <span className="text-rose-300 font-semibold">24×7</span>
              </li>
            </ul>
            <button
              onClick={openAdminPortal}
              className="mt-5 inline-flex items-center gap-1.5 bg-gradient-to-r from-amber-400 to-orange-400 text-[#0B1F44] px-4 py-2 rounded-full font-extrabold text-xs shadow-lg shadow-amber-500/20 hover:opacity-95 transition"
            >
              <Lock className="w-3.5 h-3.5" />
              {isStaffLoggedIn ? 'Admin Dashboard →' : 'Staff Admin Login →'}
            </button>
          </div>

          <div className="space-y-3 text-sm">
            <h4 className="text-white font-bold mb-4">Hospital Address</h4>
            <p className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-1" />
              Goyla Anshik, Uptron Chauraha, Deva Road, Chinhat, Lucknow, Uttar Pradesh 226019
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-sky-400 shrink-0" />
              +91 98390-00000 (24×7 Helpline)
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-sky-400 shrink-0" />
              Reception desk assistance on WhatsApp
            </p>
          </div>
        </div>
        <p className="text-center text-xs text-slate-400 pt-6">© 2026 Adyant Institute of Medical Science, Lucknow. All Rights Reserved.</p>
      </footer>

      {loginModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#071530]/75 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 sm:p-7 shadow-2xl shadow-blue-950/40 border border-slate-100 relative">
            <button onClick={() => setLoginModalOpen(false)} className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 text-slate-500 hover:text-slate-800">
              <X className="w-4 h-4" />
            </button>

            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#1D63DC] to-[#0EA5E9] text-white flex items-center justify-center mb-4 shadow-lg shadow-blue-600/30">
              <KeyRound className="w-6 h-6" />
            </div>

            <span className="text-[11px] font-bold uppercase tracking-wider text-[#1D63DC]">Authorized Access Only</span>
            <h3 className="text-2xl font-extrabold text-[#0B1F44] mt-0.5">Staff Admin Login</h3>
            <p className="text-xs text-slate-500 mt-1 mb-5">Enter your hospital reception credentials to manage OPD schedules and patient appointments.</p>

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

              <button type="submit" className="w-full py-3 mt-1 bg-gradient-to-r from-[#0B1F44] to-[#1D63DC] hover:opacity-95 text-white rounded-full font-bold text-sm shadow-lg shadow-blue-900/30 transition">
                Unlock Admin Dashboard
              </button>
            </form>
          </div>
        </div>
      )}

      {bookingModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#0B1F44]/65 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl shadow-blue-950/40 relative max-h-[95vh] overflow-y-auto">
            <button onClick={() => setBookingModalOpen(false)} className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 text-slate-500 hover:text-slate-800">
              <X className="w-4 h-4" />
            </button>

            {!generatedBooking ? (
              <>
                <span className="text-xs font-bold text-[#1D63DC] uppercase">Instant OPD Slip</span>
                <h3 className="text-2xl font-extrabold text-[#0B1F44] mt-0.5 mb-4">Book Appointment</h3>

                {bookingForm.packageName && (
                  <div className="mb-4 flex items-center gap-2 p-3 rounded-xl bg-blue-50 border border-blue-100 text-xs font-bold text-[#1D63DC]">
                    <ClipboardList className="w-4 h-4" />
                    Package: {bookingForm.packageName}
                  </div>
                )}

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
                        <option key={d.title} value={d.title}>{d.title}</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Specialist</label>
                      <select value={bookingForm.doctor} onChange={(e) => setBookingForm({ ...bookingForm, doctor: e.target.value })} className={inputCls}>
                        {bookingDoctors.map((d) => (
                          <option key={d.id} value={d.name}>{d.name}</option>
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

                  <button type="submit" className="w-full py-3 mt-2 bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] hover:opacity-95 text-white rounded-full font-bold text-sm shadow-lg shadow-blue-600/25 transition">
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
                  <p className="text-xs text-slate-500 mt-1">Save your Booking ID to track confirmation status anytime.</p>
                </div>
                <div className="bg-gradient-to-br from-[#F4F7FB] to-blue-50 border border-dashed border-[#1D63DC] rounded-2xl p-4">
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
                  {generatedBooking.packageName && <p className="text-xs font-semibold text-[#0EA5E9] mt-1">{generatedBooking.packageName}</p>}
                </div>
                <button onClick={() => setBookingModalOpen(false)} className="w-full py-2.5 bg-[#0B1F44] text-white rounded-full text-sm font-bold">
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
            <button onClick={() => setTrackModalOpen(false)} className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 text-slate-500 hover:text-slate-800">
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
              <button type="submit" className="px-5 py-2.5 bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] text-white rounded-xl text-sm font-bold shadow-md shadow-blue-600/25">
                Check
              </button>
            </form>

            {trackedResults !== null && (
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {trackedResults.length === 0 ? (
                  <p className="text-sm text-center text-slate-500 py-4">No appointment found for "{trackQuery}".</p>
                ) : (
                  trackedResults.map((item) => (
                    <div key={item.id} className="p-4 rounded-2xl bg-gradient-to-br from-[#F8FAFC] to-white border border-slate-200 shadow-md shadow-blue-950/5 flex items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-bold text-[#1D63DC]">{item.id}</p>
                        <p className="font-bold text-sm text-[#0B1F44]">{item.patientName}</p>
                        <p className="text-xs text-slate-500">
                          {item.doctor} • {item.date}
                        </p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${statusStyle(item.status)}`}>{item.status}</span>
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
