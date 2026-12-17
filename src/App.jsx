import React, { useState, useEffect } from 'react';
import {
  Phone, MapPin, Clock, Calendar, Search, CheckCircle2, Stethoscope, HeartPulse, Eye, Bone, Ear, Smile,
  ShieldCheck, Award, Building2, Users, Menu, X, ArrowRight, LayoutDashboard, UserPlus, ExternalLink,
  MessageCircle, Activity, Lock, LogOut, Copy, Check, Sparkles, KeyRound, AlertCircle, FileCheck2,
  Microscope, Ambulance, BadgeCheck, Quote, Star, Plus, Minus, ClipboardList, Syringe, Mail, Bed, Siren,
  Pill, Smartphone, Zap, FlaskConical, ScanLine, Thermometer, ArrowUp, Download
} from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'https://adyant-hospital.onrender.com';


const INITIAL_DOCTORS = [
  { id: 'doc-1', name: 'Dr. Richa Mishra', qualification: 'MBBS, MS (Chairperson & Senior Consultant)', department: 'Gynecology & Obstetrics', timing: '10:00 AM - 02:00 PM', experience: '20+ Yrs', available: true },
  { id: 'doc-2', name: 'Dr. Arvind Verma', qualification: 'MBBS, MS (Orthopedics)', department: 'Orthopedics & Joint Care', timing: '11:00 AM - 04:00 PM', experience: '14+ Yrs', available: true },
  { id: 'doc-3', name: 'Dr. Sneha Srivastava', qualification: 'MBBS, MD (Ophthalmology)', department: 'Ophthalmology (Eye Care)', timing: '10:30 AM - 03:30 PM', experience: '11+ Yrs', available: true },
  { id: 'doc-4', name: 'Dr. Rajeev Tiwari', qualification: 'MBBS, MD (General Medicine)', department: 'General Medicine & Surgery', timing: '09:00 AM - 05:00 PM', experience: '16+ Yrs', available: true },
  { id: 'doc-5', name: 'Dr. Nidhi Sharma', qualification: 'MBBS, MS (ENT)', department: 'ENT (Ear, Nose & Throat)', timing: '12:00 PM - 04:00 PM', experience: '9+ Yrs', available: false },
  { id: 'doc-6', name: 'Dr. Kunal Rastogi', qualification: 'BDS, MDS (Dental Surgery)', department: 'Dental & Oral Care', timing: '10:00 AM - 06:00 PM', experience: '8+ Yrs', available: true }
];

const INITIAL_APPOINTMENTS = [
  { id: 'ADY-2026-101', patientName: 'Ramesh Chandra', phone: '9839124510', department: 'Orthopedics & Joint Care', doctor: 'Dr. Arvind Verma', date: '2026-12-17', slot: 'Morning 9–12', status: 'Confirmed', createdAt: '16 Dec 2026' },
  { id: 'ADY-2026-102', patientName: 'Priya Singh', phone: '9415087621', department: 'Gynecology & Obstetrics', doctor: 'Dr. Richa Mishra', date: '2026-12-17', slot: 'Morning 9–12', status: 'Pending', createdAt: '16 Dec 2026' },
  { id: 'ADY-2026-103', patientName: 'Mohammad Tariq', phone: '8004512398', department: 'Ophthalmology (Eye Care)', doctor: 'Dr. Sneha Srivastava', date: '2026-12-18', slot: 'Afternoon 12–4', status: 'Pending', createdAt: '16 Dec 2026' }
];

const DEPARTMENTS = [
  { title: 'Gynecology & Obstetrics', short: 'Gynecology', desc: 'Comprehensive maternal care, high-risk pregnancy management, painless delivery, and women wellness.', icon: HeartPulse, grad: 'from-rose-500 to-pink-500', glow: 'shadow-rose-500/40', tint: 'from-rose-100/70', tags: ['Antenatal Care', 'Painless Delivery', 'PCOS & Fertility'] },
  { title: 'Orthopedics & Joint Care', short: 'Orthopedics', desc: 'Advanced fracture management, joint replacement consultation, spine care, and sports injury rehabilitation.', icon: Bone, grad: 'from-amber-500 to-orange-500', glow: 'shadow-amber-500/40', tint: 'from-amber-100/70', tags: ['Knee Pain', 'Fracture Care', 'Spine & Back'] },
  { title: 'Ophthalmology (Eye Care)', short: 'Ophthalmology', desc: 'Computerized vision testing, cataract evaluation, glaucoma screening, and complete ocular diagnostics.', icon: Eye, grad: 'from-sky-500 to-cyan-500', glow: 'shadow-sky-500/40', tint: 'from-sky-100/70', tags: ['Cataract', 'Glaucoma Screening', 'Vision Testing'] },
  { title: 'General Medicine & Surgery', short: 'General', desc: '24x7 acute medical care, diabetes & hypertension management, and minimally invasive surgical procedures.', icon: Stethoscope, grad: 'from-[#1D63DC] to-indigo-600', glow: 'shadow-blue-600/40', tint: 'from-blue-100/70', tags: ['Diabetes & BP', 'Fever & Infections', 'Day-Care Surgery'] },
  { title: 'ENT (Ear, Nose & Throat)', short: 'ENT', desc: 'Microscopic ear examinations, sinusitis treatment, voice disorder therapy, and pediatric ENT care.', icon: Ear, grad: 'from-violet-500 to-purple-600', glow: 'shadow-violet-500/40', tint: 'from-violet-100/70', tags: ['Sinusitis', 'Ear Infections', 'Throat & Voice'] },
  { title: 'Dental & Oral Care', short: 'Dental', desc: 'Painless root canal treatments, cosmetic dentistry, implants, and preventive oral hygiene clinics.', icon: Smile, grad: 'from-emerald-500 to-teal-500', glow: 'shadow-emerald-500/40', tint: 'from-emerald-100/70', tags: ['Root Canal', 'Dental Implants', 'Smile Design'] }
];

const INTENT_PILLS = [
  { label: 'Emergency Care', dept: 'General Medicine & Surgery', icon: Siren },
  { label: 'Women & Maternity', dept: 'Gynecology & Obstetrics', icon: HeartPulse },
  { label: 'Bone & Joint', dept: 'Orthopedics & Joint Care', icon: Bone },
  { label: 'Eye Checkup', dept: 'Ophthalmology (Eye Care)', icon: Eye },
  { label: 'Lab Tests', dept: 'General Medicine & Surgery', icon: FlaskConical }
];

const SYMPTOMS = [
  { label: 'Fever, cold or weakness', icon: Thermometer, dept: 'General Medicine & Surgery' },
  { label: 'Knee, back or joint pain', icon: Bone, dept: 'Orthopedics & Joint Care' },
  { label: 'Pregnancy, periods or PCOS', icon: HeartPulse, dept: 'Gynecology & Obstetrics' },
  { label: 'Blurry vision or eye pain', icon: Eye, dept: 'Ophthalmology (Eye Care)' },
  { label: 'Ear pain, sinus or sore throat', icon: Ear, dept: 'ENT (Ear, Nose & Throat)' },
  { label: 'Toothache or gum trouble', icon: Smile, dept: 'Dental & Oral Care' },
  { label: 'Chest pain, accident or heavy bleeding', icon: Siren, dept: null }
];

const INSURANCE_PARTNERS = ['Ayushman Bharat', 'Star Health', 'HDFC ERGO', 'ICICI Lombard', 'Bajaj Allianz', 'National Insurance'];

const METRICS = [
  { to: 50, suffix: '+', label: 'Specialist Doctors', icon: Users },
  { to: 20, suffix: '+', label: 'Years Clinical Legacy', icon: Award },
  { to: 300, suffix: '+', label: 'Hospital Beds', icon: Bed },
  { to: null, suffix: '24×7', label: 'Emergency & Diagnostics', icon: Activity }
];

const WINGS = [
  { key: 'ot', tab: 'Modular OT & ICU', icon: Syringe, title: 'Modular Operation Theatres & Intensive Care', desc: 'Infection-controlled modular OTs and monitored ICU beds with ventilator support keep every surgery and critical admission safer.', grad: 'from-[#071530] via-[#0B1F44] to-[#1D63DC]', dept: 'General Medicine & Surgery', features: ['Laminar-flow modular operation theatres', 'Ventilator-ready ICU & HDU beds', 'Round-the-clock intensivist coverage', 'Dedicated post-operative recovery ward'], chips: ['ICU', 'OT', 'HDU'] },
  { key: 'lab', tab: 'Diagnostics & Lab', icon: Microscope, title: 'Diagnostics & Pathology Laboratory', desc: 'Digital imaging and automated pathology deliver accurate reports quickly, most of them on the same day.', grad: 'from-[#0B1F44] via-[#1D63DC] to-[#0EA5E9]', dept: 'General Medicine & Surgery', features: ['Digital X-Ray & 4D Ultrasound', 'ECG and 2D Echo screening', 'Automated pathology analyzers', 'Same-day reports on routine tests'], chips: ['X-Ray', 'USG', 'ECG'] },
  { key: 'tpa', tab: 'Cashless & TPA', icon: FileCheck2, title: 'Cashless Insurance & TPA Helpdesk', desc: 'A dedicated TPA desk coordinates pre-authorisation and paperwork so families can focus on recovery.', grad: 'from-[#163B7A] via-[#1D63DC] to-[#0EA5E9]', dept: 'General Medicine & Surgery', features: ['Panel with major insurers & Ayushman Bharat', 'Pre-authorisation handled by our desk', 'Transparent itemised billing', 'Discharge & claim documentation support'], chips: ['TPA', 'Cashless', 'Claims'] },
  { key: 'pharmacy', tab: '24×7 Pharmacy', icon: Pill, title: '24×7 In-House Pharmacy', desc: 'Genuine medicines and surgical supplies available on campus at any hour, including nights and holidays.', grad: 'from-[#071530] via-[#0B3A5C] to-[#0EA5E9]', dept: 'General Medicine & Surgery', features: ['Open round the clock, every day', 'Genuine, batch-verified medicines', 'Surgical & implant supplies on campus', 'Prescription counselling at the counter'], chips: ['24×7', 'Genuine', 'On-Campus'] }
];

const CARE_STANDARDS = [
  { no: '01', title: 'Emergency & Rapid Triage', icon: Ambulance, grad: 'from-rose-500 to-red-600', text: 'Every emergency patient is triaged on arrival and treatment begins before formalities. Trauma team, ICU and ambulance stay on standby 24×7.', points: ['Immediate triage on arrival', 'Trauma & ICU on standby', 'Formalities after stabilisation'] },
  { no: '02', title: 'Maternity & Women Care', icon: HeartPulse, grad: 'from-pink-500 to-rose-500', text: 'From antenatal visits to painless delivery and high-risk pregnancy management, led by our chairperson and a caring nursing team.', points: ['Antenatal & postnatal programmes', 'Painless & safe delivery options', 'PCOS, fertility & wellness care'] },
  { no: '03', title: 'Joint, Spine & Eye Diagnostics', icon: ScanLine, grad: 'from-[#1D63DC] to-[#0EA5E9]', text: 'Precise imaging, bone assessment, vision testing and glaucoma screening help our specialists decide the right treatment early.', points: ['Digital X-Ray & bone evaluation', 'Computerized vision testing', 'Cataract & glaucoma screening'] },
  { no: '04', title: 'Paperless OPD & Live Tracking', icon: Smartphone, grad: 'from-violet-500 to-indigo-600', text: 'Book an OPD slip online, receive a Booking ID, and track confirmation by ID or mobile number without queueing at the counter.', points: ['Instant digital OPD slip', 'Track status by ID or mobile', 'WhatsApp confirmation from reception'] }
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

const SLOTS = ['Morning 9–12', 'Afternoon 12–4', 'Evening 4–6'];

const STAFF_AUTH = { id: 'ADMIN-JI', pin: '2026' };

const statusStyle = (status) =>
  status === 'Confirmed'
    ? 'bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200'
    : status === 'Cancelled'
    ? 'bg-rose-100 text-rose-700 ring-1 ring-rose-200'
    : 'bg-amber-100 text-amber-700 ring-1 ring-amber-200';

const gradText = 'bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] bg-clip-text text-transparent';

const glassL = 'bg-white/65 backdrop-blur-xl border border-white/80 shadow-xl shadow-blue-950/10 ring-1 ring-slate-200/60';
const glassD = 'bg-white/[0.07] backdrop-blur-xl border border-white/15 shadow-2xl shadow-black/30';

const inputCls =
  'w-full px-3.5 py-2.5 text-sm bg-white/70 border border-slate-200 rounded-xl focus:outline-none focus:border-[#1D63DC] focus:ring-4 focus:ring-blue-500/10 transition';

const inputDark =
  'w-full px-3.5 py-2.5 text-sm bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-400 focus:ring-4 focus:ring-sky-400/20 transition';

const todayISO = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().split('T')[0];

const spotMove = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
};

const priceNum = (s) => parseInt(String(s).replace(/[^\d]/g, ''), 10) || 0;

const Reveal = ({ children, delay = 0, className = '' }) => {
  const [el, setEl] = useState(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [el]);
  return (
    <div ref={setEl} style={{ transitionDelay: `${delay}ms` }} className={`reveal ${shown ? 'in' : ''} ${className}`}>
      {children}
    </div>
  );
};

const CountUp = ({ to, suffix = '' }) => {
  const [el, setEl] = useState(null);
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!el) return undefined;
    let raf;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (t) => {
          const p = Math.min((t - start) / 1700, 1);
          setVal(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [el, to]);
  return (
    <span ref={setEl}>
      {val}
      {suffix}
    </span>
  );
};

const TiltCard = ({ children, className = '' }) => {
  const [style, setStyle] = useState({});
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    setStyle({ transform: `perspective(1100px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) scale(1.02)` });
  };
  return (
    <div onMouseMove={move} onMouseLeave={() => setStyle({})} style={style} className={`transition-transform duration-200 ease-out will-change-transform ${className}`}>
      {children}
    </div>
  );
};

const Aurora = ({ intense = false }) => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden">
    <div className={`absolute -top-32 -left-24 w-[520px] h-[520px] rounded-full bg-[#1D63DC] blur-[110px] animate-blob ${intense ? 'opacity-50' : 'opacity-35'}`} />
    <div className={`absolute top-1/4 -right-32 w-[560px] h-[560px] rounded-full bg-[#0EA5E9] blur-[120px] animate-blob [animation-delay:-5s] ${intense ? 'opacity-45' : 'opacity-30'}`} />
    <div className="absolute -bottom-40 left-1/3 w-[480px] h-[480px] rounded-full bg-[#C82333] blur-[130px] animate-blob [animation-delay:-9s] opacity-20" />
    <div className="absolute inset-0 grid-fade" />
  </div>
);

const AdyantLogo = ({ compact = false, dark = false }) => (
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
      <span className={`block text-sm font-extrabold tracking-tight sm:text-base ${dark ? 'text-white' : 'text-[#0B1F44]'}`}>ADYANT INSTITUTE</span>
      {!compact && <span className="block text-[10px] font-bold tracking-widest text-[#0EA5E9] uppercase">Of Medical Science</span>}
    </div>
  </div>
);

const SectionHead = ({ eyebrow, title, accent, sub, light = false }) => (
  <Reveal className="text-center max-w-2xl mx-auto mb-12">
    <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${light ? 'text-sky-200 bg-white/10 border-white/15' : 'text-[#1D63DC] bg-white/70 border-blue-100'}`}>
      <Sparkles className="w-3 h-3" />
      {eyebrow}
    </span>
    <h2 className={`text-3xl sm:text-4xl font-extrabold mt-3 leading-tight ${light ? 'text-white' : 'text-[#0B1F44]'}`}>
      {title} <span className={light ? 'text-shimmer' : gradText}>{accent}</span>
    </h2>
    {sub && <p className={`text-sm sm:text-base mt-3 ${light ? 'text-slate-300' : 'text-slate-500'}`}>{sub}</p>}
  </Reveal>
);

export default function App() {
  const [viewMode, setViewMode] = useState('public');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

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

  useEffect(() => {
    fetch(`${API_URL}/api/appointments`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        const list = Array.isArray(data) ? data : data.appointments || data.data;
        if (!Array.isArray(list)) throw new Error('Unexpected response format');
        setAppointments(list.map((a) => ({ ...a, id: a.bookingId || a.id || a._id })));
      })
      .catch((err) => console.error('Failed to load appointments:', err));
  }, []);

  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [trackModalOpen, setTrackModalOpen] = useState(false);
  const [deptFilter, setDeptFilter] = useState('All');
  const [doctorSearch, setDoctorSearch] = useState('');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [quickDept, setQuickDept] = useState('Gynecology & Obstetrics');
  const [quickDate, setQuickDate] = useState(todayISO());
  const [activeIntent, setActiveIntent] = useState('Women & Maternity');
  const [activeWing, setActiveWing] = useState('ot');
  const [symptom, setSymptom] = useState(null);
  const [testiIdx, setTestiIdx] = useState(0);
  const [testiPaused, setTestiPaused] = useState(false);
  const [copiedId, setCopiedId] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  const [bookingForm, setBookingForm] = useState({
    patientName: '',
    phone: '',
    department: 'Gynecology & Obstetrics',
    doctor: 'Dr. Richa Mishra',
    date: todayISO(),
    slot: SLOTS[0],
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

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setScrollPct(max > 0 ? (h.scrollTop / max) * 100 : 0);
      setShowTop(h.scrollTop > 700);
      let cur = '#home';
      NAV_LINKS.forEach(([href]) => {
        const s = document.querySelector(href);
        if (s && s.getBoundingClientRect().top <= 200) cur = href;
      });
      setActiveSection(cur);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [viewMode]);

  useEffect(() => {
    if (testiPaused) return undefined;
    const t = setInterval(() => setTestiIdx((i) => (i + 1) % TESTIMONIALS.length), 5500);
    return () => clearInterval(t);
  }, [testiPaused]);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  const toastEl = toastMsg ? (
    <div className="fixed bottom-5 left-5 z-[70] flex items-center gap-2 bg-[#071530]/90 backdrop-blur-xl text-white px-4 py-3 rounded-2xl shadow-2xl shadow-blue-950/40 border border-white/15 text-xs font-semibold animate-pop">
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
      slot: SLOTS[0],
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

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    const newId = `ADY-2026-${100 + appointments.length + 1}`;
    const entry = {
      id: newId,
      ...bookingForm,
      status: 'Pending',
      createdAt: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
    };
    try {
      const res = await fetch(`${API_URL}/api/appointments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookingId: newId,
          patientName: bookingForm.patientName,
          phone: bookingForm.phone,
          department: bookingForm.department,
          doctor: bookingForm.doctor,
          date: bookingForm.date,
          packageName: bookingForm.packageName,
          status: 'Pending'
        })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setAppointments((prev) => [entry, ...prev]);
      setGeneratedBooking(entry);
      showToast(`Booking ${newId} Requested`);
    } catch (err) {
      console.error('Booking failed:', err);
      showToast('Booking failed. Please try again.');
    }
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

  const exportCsv = () => {
    const rows = [['ID', 'Patient', 'Phone', 'Department', 'Doctor', 'Date', 'Slot', 'Package', 'Status']];
    appointments.forEach((a) =>
      rows.push([a.id, a.patientName, a.phone, a.department, a.doctor, a.date, a.slot || '', a.packageName || '', a.status])
    );
    const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'adyant-appointments.csv';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Appointments exported');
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
    const matchesAvail = !onlyAvailable || doc.available;
    return matchesDept && matchesText && matchesAvail;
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
    const cancelledCount = appointments.filter((a) => a.status === 'Cancelled').length;
    const activeDoctorsCount = doctors.filter((d) => d.available).length;

    const deptCounts = DEPARTMENTS.map((d) => ({
      short: d.short,
      grad: d.grad,
      count: appointments.filter((a) => a.department === d.title).length
    }));
    const maxDept = Math.max(1, ...deptCounts.map((d) => d.count));
    const totalAppts = Math.max(1, appointments.length);

    const stats = [
      { label: 'Total Bookings', value: appointments.length, note: 'Live synced', icon: Calendar, grad: 'from-[#1D63DC] to-[#0EA5E9]', noteCls: 'text-emerald-300' },
      { label: 'Pending Approval', value: pendingCount, note: 'Needs confirmation call', icon: Clock, grad: 'from-amber-500 to-orange-500', noteCls: 'text-slate-300' },
      { label: 'Confirmed OPD', value: confirmedCount, note: 'Scheduled for visit', icon: CheckCircle2, grad: 'from-emerald-500 to-teal-500', noteCls: 'text-slate-300' },
      { label: 'Active Doctors', value: `${activeDoctorsCount}/${doctors.length}`, note: 'Available for OPD today', icon: Stethoscope, grad: 'from-violet-500 to-indigo-600', noteCls: 'text-slate-300' }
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

    const waLink = (item) =>
      `https://wa.me/91${item.phone}?text=${encodeURIComponent(
        `Hello ${item.patientName}, your appointment (${item.id}) at Adyant Institute of Medical Science with ${item.doctor} on ${item.date}${item.slot ? ` (${item.slot})` : ''} is CONFIRMED.`
      )}`;

    return (
      <div className="min-h-screen bg-[#071530] text-white flex flex-col lg:flex-row relative overflow-x-clip font-sans">
        <Aurora />
        {toastEl}

        <aside className={`relative w-full lg:w-72 ${glassD} lg:rounded-none flex flex-col justify-between p-5 shrink-0`}>
          <div>
            <div className="bg-white rounded-2xl p-3 mb-6 shadow-lg shadow-black/20">
              <AdyantLogo compact />
            </div>

            <div className="px-3.5 py-3 mb-5 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-sky-300">Active Session</p>
                <p className="text-xs font-bold text-white">Reception Desk ({STAFF_AUTH.id})</p>
              </div>
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 animate-ring" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
            </div>

            <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-300/70 px-3 mb-2">Hospital Control</p>
            <nav className="space-y-1.5">
              {navBtn('overview', LayoutDashboard, 'Dashboard Overview', 0)}
              {navBtn('appointments', Calendar, 'Appointments', pendingCount)}
              {navBtn('doctors', Stethoscope, 'Doctors & OPD', 0)}
            </nav>
          </div>

          <div className="pt-6 border-t border-white/10 mt-6 space-y-2">
            <button onClick={exportCsv} className="w-full flex items-center justify-center gap-2 bg-sky-500/20 hover:bg-sky-500/40 text-sky-100 py-2.5 px-4 rounded-xl text-xs font-semibold transition">
              <Download className="w-4 h-4" />
              Export Appointments CSV
            </button>
            <button onClick={() => setViewMode('public')} className="w-full flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white py-2.5 px-4 rounded-xl text-xs font-semibold transition">
              <ExternalLink className="w-4 h-4" />
              View Public Website
            </button>
            <button onClick={handleStaffLogout} className="w-full flex items-center justify-center gap-2 bg-rose-500/20 hover:bg-rose-600 text-rose-200 hover:text-white py-2.5 px-4 rounded-xl text-xs font-semibold transition">
              <LogOut className="w-4 h-4" />
              Lock & Logout
            </button>
          </div>
        </aside>

        <main className="relative flex-1 p-5 sm:p-8 overflow-y-auto">
          <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${glassD} p-4 sm:p-5 rounded-3xl mb-6`}>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold">
                Reception & <span className="text-shimmer">Admin Control</span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-300">Deva Road, Chinhat, Lucknow • Live OPD & Appointment Desk</p>
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search Booking ID or Patient..."
                value={adminSearch}
                onChange={(e) => setAdminSearch(e.target.value)}
                className={`${inputDark} pl-10`}
              />
            </div>
          </div>

          {adminTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((s) => {
                  const Icon = s.icon;
                  return (
                    <div key={s.label} onMouseMove={spotMove} className={`spot ${glassD} p-5 rounded-3xl hover:-translate-y-1.5 transition duration-300`}>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold text-slate-300 uppercase">{s.label}</span>
                        <div className={`p-2.5 bg-gradient-to-br ${s.grad} text-white rounded-xl shadow-lg`}>
                          <Icon className="w-4 h-4" />
                        </div>
                      </div>
                      <p className="text-3xl font-extrabold">{s.value}</p>
                      <p className={`text-xs mt-1 font-semibold ${s.noteCls}`}>{s.note}</p>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className={`${glassD} rounded-3xl p-5 lg:col-span-2`}>
                  <h3 className="font-bold mb-4">Bookings by Department</h3>
                  <div className="space-y-3">
                    {deptCounts.map((d) => (
                      <div key={d.short} className="flex items-center gap-3 text-xs">
                        <span className="w-24 text-slate-300 font-semibold">{d.short}</span>
                        <div className="flex-1 h-2.5 rounded-full bg-white/10 overflow-hidden">
                          <div className={`h-full rounded-full bg-gradient-to-r ${d.grad} transition-all duration-1000`} style={{ width: `${(d.count / maxDept) * 100}%` }} />
                        </div>
                        <span className="w-5 text-right font-bold">{d.count}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className={`${glassD} rounded-3xl p-5`}>
                  <h3 className="font-bold mb-4">Status Split</h3>
                  <div className="flex h-3 rounded-full overflow-hidden bg-white/10">
                    <div className="bg-emerald-400" style={{ width: `${(confirmedCount / totalAppts) * 100}%` }} />
                    <div className="bg-amber-400" style={{ width: `${(pendingCount / totalAppts) * 100}%` }} />
                    <div className="bg-rose-400" style={{ width: `${(cancelledCount / totalAppts) * 100}%` }} />
                  </div>
                  <ul className="mt-4 space-y-2 text-xs">
                    <li className="flex justify-between"><span className="text-emerald-300">Confirmed</span><b>{confirmedCount}</b></li>
                    <li className="flex justify-between"><span className="text-amber-300">Pending</span><b>{pendingCount}</b></li>
                    <li className="flex justify-between"><span className="text-rose-300">Cancelled</span><b>{cancelledCount}</b></li>
                  </ul>
                </div>
              </div>

              <div className={`${glassD} rounded-3xl overflow-hidden`}>
                <div className="p-5 border-b border-white/10 flex items-center justify-between">
                  <h2 className="font-bold">Recent Patient Appointments</h2>
                  <button onClick={() => setAdminTab('appointments')} className="text-xs font-bold text-sky-300 hover:underline">
                    Manage All →
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-white/5 text-[11px] font-bold uppercase text-slate-300 border-b border-white/10">
                        <th className="py-3 px-4">Booking ID</th>
                        <th className="py-3 px-4">Patient</th>
                        <th className="py-3 px-4">Department & Doctor</th>
                        <th className="py-3 px-4">Visit</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Quick Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 text-sm">
                      {filteredAppointments.slice(0, 6).map((item) => (
                        <tr key={item.id} className="hover:bg-white/5 transition">
                          <td className="py-3.5 px-4 font-bold text-sky-300">{item.id}</td>
                          <td className="py-3.5 px-4">
                            <p className="font-semibold">{item.patientName}</p>
                            <p className="text-xs text-slate-400">{item.phone}</p>
                          </td>
                          <td className="py-3.5 px-4">
                            <p className="font-medium">{item.doctor}</p>
                            <p className="text-xs text-slate-400">{item.department}</p>
                            {item.packageName && <p className="text-[11px] font-semibold text-sky-300">{item.packageName}</p>}
                          </td>
                          <td className="py-3.5 px-4 text-slate-300">
                            {item.date}
                            {item.slot && <p className="text-[11px] text-slate-400">{item.slot}</p>}
                          </td>
                          <td className="py-3.5 px-4">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${statusStyle(item.status)}`}>{item.status}</span>
                          </td>
                          <td className="py-3.5 px-4 text-right space-x-1.5 whitespace-nowrap">
                            <button onClick={() => updateAppointmentStatus(item.id, 'Confirmed')} className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold">
                              Confirm
                            </button>
                            <button onClick={() => updateAppointmentStatus(item.id, 'Cancelled')} className="px-2.5 py-1 bg-rose-500/20 hover:bg-rose-500/40 text-rose-200 rounded-lg text-xs font-semibold">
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
            <div className={`${glassD} rounded-3xl overflow-hidden`}>
              <div className="p-5 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {['All', 'Pending', 'Confirmed', 'Cancelled'].map((st) => (
                    <button
                      key={st}
                      onClick={() => setStatusFilter(st)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                        statusFilter === st ? 'bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] text-white shadow-md' : 'bg-white/10 text-slate-300 hover:bg-white/20'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
                <span className="text-xs text-slate-400">Showing {filteredAppointments.length} records</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-white/5 text-[11px] font-bold uppercase text-slate-300 border-b border-white/10">
                      <th className="py-3 px-4">ID</th>
                      <th className="py-3 px-4">Patient Details</th>
                      <th className="py-3 px-4">Department</th>
                      <th className="py-3 px-4">Doctor</th>
                      <th className="py-3 px-4">Date & Slot</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 text-sm">
                    {filteredAppointments.map((item) => (
                      <tr key={item.id} className="hover:bg-white/5 transition">
                        <td className="py-3.5 px-4 font-bold text-sky-300">{item.id}</td>
                        <td className="py-3.5 px-4">
                          <p className="font-semibold">{item.patientName}</p>
                          <p className="text-xs text-slate-400">{item.phone}</p>
                        </td>
                        <td className="py-3.5 px-4 text-slate-300">
                          {item.department}
                          {item.packageName && <p className="text-[11px] font-semibold text-sky-300">{item.packageName}</p>}
                        </td>
                        <td className="py-3.5 px-4 font-medium">{item.doctor}</td>
                        <td className="py-3.5 px-4 text-slate-300">
                          {item.date}
                          {item.slot && <p className="text-[11px] text-slate-400">{item.slot}</p>}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${statusStyle(item.status)}`}>{item.status}</span>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button onClick={() => updateAppointmentStatus(item.id, 'Confirmed')} className="px-2.5 py-1 bg-emerald-600 text-white rounded-lg text-xs font-semibold hover:bg-emerald-500">
                              Confirm
                            </button>
                            <a href={waLink(item)} target="_blank" rel="noreferrer" className="px-2.5 py-1 bg-[#25D366] text-white rounded-lg text-xs font-semibold hover:opacity-90 inline-flex items-center gap-1">
                              <MessageCircle className="w-3.5 h-3.5" />
                              WhatsApp
                            </a>
                            <button onClick={() => updateAppointmentStatus(item.id, 'Cancelled')} className="px-2.5 py-1 bg-rose-500/20 text-rose-200 rounded-lg text-xs font-semibold hover:bg-rose-500/40">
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
              <form onSubmit={handleAddDoctor} className={`${glassD} p-6 rounded-3xl space-y-4 h-fit`}>
                <div className="flex items-center gap-2 font-bold">
                  <div className="p-2 rounded-xl bg-gradient-to-br from-[#1D63DC] to-[#0EA5E9] text-white shadow-lg shadow-blue-600/30">
                    <UserPlus className="w-4 h-4" />
                  </div>
                  <h3>Add New Specialist</h3>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Doctor Name</label>
                  <input type="text" required placeholder="Dr. Amitabh Saxena" value={newDoctor.name} onChange={(e) => setNewDoctor({ ...newDoctor, name: e.target.value })} className={inputDark} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Qualification</label>
                  <input type="text" required placeholder="MBBS, MD (Cardiology)" value={newDoctor.qualification} onChange={(e) => setNewDoctor({ ...newDoctor, qualification: e.target.value })} className={inputDark} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Department</label>
                  <select value={newDoctor.department} onChange={(e) => setNewDoctor({ ...newDoctor, department: e.target.value })} className={inputDark}>
                    {DEPARTMENTS.map((d) => (
                      <option key={d.title} value={d.title} className="text-slate-900">{d.title}</option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">OPD Timing</label>
                    <input type="text" value={newDoctor.timing} onChange={(e) => setNewDoctor({ ...newDoctor, timing: e.target.value })} className={inputDark} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Experience</label>
                    <input type="text" value={newDoctor.experience} onChange={(e) => setNewDoctor({ ...newDoctor, experience: e.target.value })} className={inputDark} />
                  </div>
                </div>
                <button type="submit" className="w-full py-3 bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] hover:opacity-95 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-600/25 transition">
                  Save Doctor Profile
                </button>
              </form>

              <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {doctors.map((doc) => (
                  <div key={doc.id} onMouseMove={spotMove} className={`spot ${glassD} p-5 rounded-3xl flex flex-col justify-between hover:-translate-y-1.5 transition duration-300`}>
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-200">{doc.department}</span>
                        <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${doc.available ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                          {doc.available ? 'OPD Active' : 'On Leave'}
                        </span>
                      </div>
                      <h4 className="font-bold text-base">{doc.name}</h4>
                      <p className="text-xs text-slate-400 mt-0.5">{doc.qualification}</p>
                      <p className="text-xs text-slate-300 mt-3 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-sky-300" />
                        {doc.timing} • {doc.experience}
                      </p>
                    </div>
                    <button
                      onClick={() => toggleDoctorAvailability(doc.id)}
                      className={`mt-4 w-full py-2 rounded-xl text-xs font-bold border transition ${
                        doc.available ? 'border-rose-400/40 text-rose-200 hover:bg-rose-500/20' : 'border-emerald-400/40 text-emerald-200 hover:bg-emerald-500/20'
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
  const availableCount = doctors.filter((d) => d.available).length;
  const sym = symptom !== null ? SYMPTOMS[symptom] : null;
  const symDoctors = sym && sym.dept ? doctors.filter((d) => d.department === sym.dept && d.available) : [];
  const testi = TESTIMONIALS[testiIdx];

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FB] relative overflow-x-clip font-sans">
      <div className="fixed top-0 left-0 right-0 h-1 z-[80] bg-transparent">
        <div className="h-full bg-gradient-to-r from-[#1D63DC] via-[#0EA5E9] to-[#C82333] transition-[width] duration-150" style={{ width: `${scrollPct}%` }} />
      </div>

      {toastEl}

      <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3">
        {showTop && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-11 h-11 rounded-full bg-white/80 backdrop-blur-xl border border-white shadow-xl shadow-blue-950/20 text-[#0B1F44] flex items-center justify-center hover:-translate-y-1 transition animate-pop"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}
        <a
          href="https://wa.me/919839000000"
          target="_blank"
          rel="noreferrer"
          className="w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xl shadow-emerald-600/40 hover:scale-110 transition"
        >
          <MessageCircle className="w-6 h-6" />
        </a>
        <a href="tel:+919839000000" className="relative w-14 h-14 rounded-full bg-gradient-to-br from-[#C82333] to-rose-600 text-white flex items-center justify-center shadow-xl shadow-rose-700/50 hover:scale-110 transition">
          <span className="absolute inset-0 rounded-full bg-[#C82333] animate-ring" />
          <Phone className="relative w-6 h-6" />
        </a>
      </div>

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
              className="inline-flex items-center gap-1.5 bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-[#0B1F44] px-4 py-1.5 rounded-full font-extrabold transition shadow-lg shadow-amber-500/30 ring-1 ring-white/30 hover:scale-105"
            >
              <Lock className="w-3.5 h-3.5" />
              {staffBtnLabel}
            </button>
          </div>
        </div>
      </div>

      <header className="sticky top-3 z-40 px-4 mt-3 -mb-[76px]">
        <nav className={`max-w-7xl mx-auto ${glassL} rounded-full px-5 py-2.5 flex items-center justify-between`}>
          <a href="#home">
            <AdyantLogo />
          </a>

          <ul className="hidden xl:flex items-center gap-0.5 text-sm font-semibold text-[#0B1F44]">
            {NAV_LINKS.map(([href, label]) => (
              <li key={href}>
                <a
                  href={href}
                  className={`px-3 py-2 rounded-full transition ${
                    activeSection === href ? 'bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] text-white shadow-md shadow-blue-600/30' : 'hover:bg-blue-50 hover:text-[#1D63DC]'
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden sm:flex items-center gap-2.5">
            <button onClick={openTrack} className="px-4 py-2 rounded-full text-xs font-bold bg-[#EEF5FF] text-[#1D63DC] hover:bg-blue-100 border border-blue-200/60 transition">
              Track Your Status
            </button>
            <button onClick={() => openBookingWithDept()} className="px-5 py-2.5 rounded-full text-xs font-bold bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] hover:shadow-lg hover:-translate-y-0.5 text-white shadow-md shadow-blue-600/30 transition">
              Book Appointment
            </button>
          </div>

          <button onClick={() => setMobileMenu(!mobileMenu)} className="xl:hidden p-2 rounded-full bg-slate-100 text-[#0B1F44]">
            {mobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>

        {mobileMenu && (
          <div className={`xl:hidden max-w-7xl mx-auto mt-2 ${glassL} rounded-3xl p-5 space-y-3 animate-pop`}>
            {NAV_LINKS.map(([href, label]) => (
              <a key={href} href={href} onClick={() => setMobileMenu(false)} className="block py-1.5 font-semibold text-[#0B1F44]">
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

      <section id="home" className="relative isolate pt-32 pb-16 px-4 bg-[#071530] text-white">
        <Aurora intense />
        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-sky-200 px-4 py-1.5 rounded-full text-xs font-bold border border-white/20 animate-slide-up">
              <ShieldCheck className="w-4 h-4" />
              Trusted Multi-Speciality Care & Medical Science • Lucknow
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-extrabold leading-[1.04] tracking-tight animate-slide-up [animation-delay:100ms]">
              Compassionate Healthcare & <span className="text-shimmer">Advanced Medical</span> Excellence
            </h1>

            <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed animate-slide-up [animation-delay:200ms]">
              Adyant Institute of Medical Science brings 24×7 emergency care, experienced specialists, modern diagnostics, and patient-first treatment together under one roof on Deva Road, Chinhat.
            </p>

            <div className="animate-slide-up [animation-delay:300ms]">
              <p className="text-[11px] font-bold uppercase tracking-wider text-sky-200/80 mb-2.5 flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-amber-300" />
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
                          ? 'bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] text-white border-transparent shadow-lg shadow-blue-500/40 -translate-y-0.5 scale-105'
                          : 'bg-white/10 backdrop-blur text-white border-white/20 hover:bg-white/20 hover:-translate-y-0.5'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {pill.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-1 animate-slide-up [animation-delay:400ms]">
              <button
                onClick={() => openBookingWithDept(quickDept, '', quickDate)}
                className="relative overflow-hidden px-7 py-3.5 rounded-full bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] hover:shadow-xl hover:shadow-sky-500/40 hover:-translate-y-0.5 text-white font-bold text-sm shadow-lg shadow-blue-600/40 inline-flex items-center gap-2 transition"
              >
                <span className="absolute inset-y-0 w-12 bg-white/30 animate-shine" />
                <span className="relative">Book OPD Appointment</span>
                <ArrowRight className="relative w-4 h-4" />
              </button>
              <a href="#departments" className="px-6 py-3.5 rounded-full bg-white/10 backdrop-blur hover:bg-white/20 text-white border border-white/25 font-bold text-sm transition">
                Explore Departments
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 animate-slide-up [animation-delay:250ms]">
            <TiltCard className="relative">
              <div className="absolute -inset-5 bg-gradient-to-tr from-[#1D63DC]/50 via-[#0EA5E9]/30 to-[#C82333]/20 blur-3xl rounded-[48px]" />
              <div className="relative rounded-[32px] overflow-hidden bg-white/10 backdrop-blur-xl p-3 shadow-2xl shadow-black/40 border border-white/25">
                <img
                  src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1000&q=80"
                  alt="Adyant Institute of Medical Science Campus"
                  className="w-full h-80 sm:h-96 object-cover rounded-[24px]"
                />
                <div className="absolute inset-3 rounded-[24px] bg-gradient-to-t from-[#071530]/80 via-transparent to-[#071530]/20 pointer-events-none" />
                <div className="absolute top-6 right-6 bg-[#071530]/70 backdrop-blur-md text-white px-3.5 py-1.5 rounded-full text-[11px] font-bold flex items-center gap-2 shadow-lg border border-white/20">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 animate-ring" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  OPD Open Today
                </div>
                <div className="absolute top-6 left-6 bg-white/80 backdrop-blur-xl text-[#0B1F44] px-3 py-1.5 rounded-full text-[11px] font-extrabold flex items-center gap-1.5 shadow-lg">
                  <BadgeCheck className="w-3.5 h-3.5 text-[#1D63DC]" />
                  NABH Protocol • Cashless TPA
                </div>
                <div className="absolute bottom-6 left-6 right-6 bg-white/15 backdrop-blur-xl rounded-2xl p-4 shadow-xl border border-white/25 grid grid-cols-3 text-center text-white">
                  <div>
                    <p className="text-lg sm:text-xl font-extrabold text-sky-300">300+</p>
                    <p className="text-[11px] font-semibold text-slate-200">Hospital Beds</p>
                  </div>
                  <div className="border-x border-white/20">
                    <p className="text-lg sm:text-xl font-extrabold">50+</p>
                    <p className="text-[11px] font-semibold text-slate-200">Specialists</p>
                  </div>
                  <div>
                    <p className="text-lg sm:text-xl font-extrabold text-rose-300">24×7</p>
                    <p className="text-[11px] font-semibold text-slate-200">Emergency Care</p>
                  </div>
                </div>
              </div>

              <div className="hidden sm:flex absolute -left-8 top-1/2 animate-float items-center gap-2 bg-white/85 backdrop-blur-xl text-[#0B1F44] px-3.5 py-2 rounded-2xl shadow-xl text-[11px] font-extrabold border border-white">
                <span className="p-1.5 rounded-lg bg-gradient-to-br from-rose-500 to-red-600 text-white">
                  <Bed className="w-3.5 h-3.5" />
                </span>
                24×7 ICU Ready
              </div>
              <div className="hidden sm:flex absolute -right-6 top-[58%] animate-float-slow items-center gap-2 bg-white/85 backdrop-blur-xl text-[#0B1F44] px-3.5 py-2 rounded-2xl shadow-xl text-[11px] font-extrabold border border-white">
                <span className="p-1.5 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 text-white">
                  <Stethoscope className="w-3.5 h-3.5" />
                </span>
                {availableCount} Specialists Available
              </div>
            </TiltCard>
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto mt-14">
          <div className={`${glassD} rounded-3xl p-4 sm:p-5 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4`}>
            <div className="flex items-center gap-3 px-2">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#1D63DC] to-[#0EA5E9] text-white flex items-center justify-center shrink-0 shadow-lg shadow-blue-600/40">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wide">Quick OPD Desk</p>
                <p className="text-xs text-slate-300">Select speciality & preferred visit date</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1">
              <select
                value={quickDept}
                onChange={(e) => pickQuickDept(e.target.value)}
                className="px-4 py-3 text-xs font-semibold bg-white/10 border border-white/20 rounded-2xl text-white focus:outline-none focus:border-sky-400 focus:ring-4 focus:ring-sky-400/20"
              >
                {DEPARTMENTS.map((d) => (
                  <option key={d.title} value={d.title} className="text-slate-900">{d.title}</option>
                ))}
              </select>

              <input
                type="date"
                value={quickDate}
                onChange={(e) => setQuickDate(e.target.value)}
                className="px-4 py-3 text-xs font-semibold bg-white/10 border border-white/20 rounded-2xl text-white [color-scheme:dark] focus:outline-none focus:border-sky-400 focus:ring-4 focus:ring-sky-400/20"
              />

              <button
                onClick={() => openBookingWithDept(quickDept, '', quickDate)}
                className="px-5 py-3 rounded-2xl bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] hover:shadow-xl hover:shadow-sky-500/40 text-white text-xs font-bold transition flex items-center justify-center gap-2"
              >
                Proceed to OPD Slip
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 pt-14 mesh-light">
        <div className="max-w-7xl mx-auto px-4">
          <Reveal className="text-center mb-6">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Cashless treatment accepted with leading insurers & TPA</p>
          </Reveal>
        </div>
        <div className="relative overflow-hidden py-3 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
          <div className="flex w-max gap-4 animate-marquee">
            {[...INSURANCE_PARTNERS, ...INSURANCE_PARTNERS].map((p, i) => (
              <div key={`${p}-${i}`} className={`${glassL} inline-flex items-center gap-2.5 rounded-full pl-2 pr-6 py-2.5 hover:-translate-y-1 hover:border-[#1D63DC]/40 transition`}>
                <span className="w-9 h-9 rounded-full bg-gradient-to-br from-[#1D63DC] to-[#0EA5E9] text-white flex items-center justify-center shadow-md shadow-blue-600/25">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <span className="text-sm font-extrabold text-[#0B1F44] whitespace-nowrap">{p}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 relative overflow-hidden bg-gradient-to-r from-[#050f24] via-[#1D63DC] to-[#0EA5E9] bg-anim animate-gradient text-white py-14 px-4">
          <div className="absolute inset-0 grid-fade opacity-60" />
          <div className="relative max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-5 text-center">
            {METRICS.map((m, i) => {
              const Icon = m.icon;
              return (
                <Reveal key={m.label} delay={i * 90}>
                  <div onMouseMove={spotMove} className={`spot ${glassD} p-6 rounded-3xl hover:-translate-y-2 hover:bg-white/15 transition duration-300`}>
                    <Icon className="w-5 h-5 mx-auto text-sky-200 mb-2" />
                    <p className="text-3xl sm:text-4xl font-extrabold">{m.to === null ? m.suffix : <CountUp to={m.to} suffix={m.suffix} />}</p>
                    <p className="text-xs sm:text-sm text-slate-100 mt-1">{m.label}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="wings" className="relative z-10 py-20 px-4 mesh-light">
        <div className="max-w-7xl mx-auto">
          <SectionHead eyebrow="Hospital Wings" title="Everything You Need," accent="On One Campus" sub="Explore the critical facilities that support every consultation, surgery and recovery." />

          <Reveal className="flex flex-wrap justify-center gap-2 mb-8">
            {WINGS.map((w) => {
              const Icon = w.icon;
              const active = w.key === activeWing;
              return (
                <button
                  key={w.key}
                  onClick={() => setActiveWing(w.key)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition border ${
                    active
                      ? 'bg-gradient-to-r from-[#0B1F44] to-[#1D63DC] text-white border-transparent shadow-lg shadow-blue-900/30 scale-105'
                      : `${glassL} text-slate-600 hover:text-[#1D63DC] hover:-translate-y-0.5`
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {w.tab}
                </button>
              );
            })}
          </Reveal>

          <div key={wing.key} className={`relative overflow-hidden rounded-[32px] bg-gradient-to-br ${wing.grad} text-white p-6 sm:p-10 shadow-2xl shadow-blue-950/25 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-pop`}>
            <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-white/20 blur-3xl animate-blob" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#0EA5E9]/30 blur-3xl animate-blob [animation-delay:-6s]" />
            <div className="pointer-events-none absolute inset-0 grid-fade opacity-50" />

            <div className="relative lg:col-span-7 space-y-5">
              <div className="w-14 h-14 rounded-2xl bg-white/15 backdrop-blur border border-white/25 flex items-center justify-center shadow-lg animate-float">
                <WingIcon className="w-7 h-7" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight">{wing.title}</h3>
              <p className="text-sm sm:text-base text-slate-100/90 leading-relaxed max-w-xl">{wing.desc}</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {wing.features.map((f, i) => (
                  <li key={f} style={{ animationDelay: `${i * 90}ms` }} className="flex items-start gap-2.5 text-sm bg-white/10 backdrop-blur border border-white/20 rounded-2xl px-4 py-3 hover:bg-white/20 hover:-translate-y-0.5 transition animate-slide-up">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-sky-300" />
                    {f}
                  </li>
                ))}
              </ul>
              <button onClick={() => openBookingWithDept(wing.dept)} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#0B1F44] font-extrabold text-sm shadow-xl hover:-translate-y-0.5 hover:shadow-2xl transition">
                Book a Consultation
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="relative lg:col-span-5">
              <div className="rounded-3xl bg-white/10 backdrop-blur-xl border border-white/25 p-6 shadow-2xl">
                <p className="text-[11px] font-bold uppercase tracking-wider text-sky-200">Wing Highlights</p>
                <div className="grid grid-cols-3 gap-3 mt-4">
                  {wing.chips.map((c, i) => (
                    <div key={c} style={{ animationDelay: `${i * 120}ms` }} className="rounded-2xl bg-white/15 border border-white/20 py-5 text-center hover:bg-white/25 hover:-translate-y-1 transition animate-pop">
                      <WingIcon className="w-5 h-5 mx-auto text-sky-200" />
                      <p className="text-xs font-extrabold mt-2">{c}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex items-center gap-3 rounded-2xl bg-[#071530]/50 border border-white/10 p-4">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 animate-ring" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </span>
                  <p className="text-xs font-semibold text-slate-100">Operational on campus, Deva Road, Chinhat</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="standards" className="relative isolate z-10 py-20 px-4 bg-[#071530]">
        <Aurora />
        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 lg:sticky lg:top-28 self-start space-y-5">
            <span className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur text-sky-200 text-xs font-bold px-3.5 py-1 rounded-full border border-white/15">
              <Sparkles className="w-3.5 h-3.5" />
              Our Care Standards
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              Care That Follows a <span className="text-shimmer">Clear Standard</span>
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Four commitments shape every patient journey at Adyant, from the first emergency call to the last follow-up on your phone.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button onClick={() => openBookingWithDept()} className="px-6 py-3 rounded-full bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] text-white font-bold text-sm shadow-lg shadow-blue-600/40 hover:-translate-y-0.5 transition inline-flex items-center gap-2">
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
                  <div onMouseMove={spotMove} className="spot min-h-[300px] rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#12306B] to-[#0B1F44] border border-white/20 shadow-2xl shadow-black/50 hover:border-sky-400/50 transition">
                    <div className="flex items-start justify-between gap-4">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${c.grad} text-white flex items-center justify-center shadow-lg`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-5xl font-extrabold text-white/15">{c.no}</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-4">{c.title}</h3>
                    <p className="text-sm text-slate-300 mt-2 leading-relaxed">{c.text}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {c.points.map((p) => (
                        <li key={p} className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-white/10 text-sky-100 border border-white/15 hover:bg-white/20 transition">
                          <CheckCircle2 className="w-3.5 h-3.5 text-sky-300" />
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

      <section id="departments" className="relative z-10 py-20 px-4 mesh-light">
        <div className="max-w-7xl mx-auto">
          <SectionHead eyebrow="Clinical Specialities" title="Our Dedicated" accent="Medical Departments" sub="Hover over a department to see treatments and available doctors, or let our Care Finder guide you." />

          <Reveal className="mb-12">
            <div className={`${glassL} rounded-[28px] p-5 sm:p-7`}>
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#1D63DC] to-[#0EA5E9] text-white flex items-center justify-center shadow-lg shadow-blue-600/30">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-[#0B1F44]">Smart Care Finder</h3>
                  <p className="text-xs text-slate-500">Tap what you are feeling and we will point you to the right department.</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {SYMPTOMS.map((s, i) => {
                  const Icon = s.icon;
                  const active = symptom === i;
                  return (
                    <button
                      key={s.label}
                      onClick={() => setSymptom(active ? null : i)}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition border ${
                        active
                          ? s.dept
                            ? 'bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] text-white border-transparent shadow-lg shadow-blue-600/30 scale-105'
                            : 'bg-gradient-to-r from-[#C82333] to-rose-600 text-white border-transparent shadow-lg shadow-rose-600/30 scale-105'
                          : 'bg-white/80 text-slate-600 border-slate-200 hover:border-[#1D63DC]/40 hover:-translate-y-0.5'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {s.label}
                    </button>
                  );
                })}
              </div>

              {sym && (
                <div key={symptom} className="mt-5 animate-pop">
                  {sym.dept ? (
                    <div className="rounded-2xl bg-gradient-to-r from-[#071530] to-[#163B7A] text-white p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-sky-300">Recommended Department</p>
                        <p className="text-lg font-extrabold mt-0.5">{sym.dept}</p>
                        <p className="text-xs text-slate-300 mt-1.5">
                          {symDoctors.length > 0 ? `Available today: ${symDoctors.map((d) => d.name).join(', ')}` : 'No specialist is available today. Reception will suggest the next slot.'}
                        </p>
                        <p className="text-[11px] text-slate-400 mt-1.5">Guidance only, not a diagnosis. Please consult a doctor.</p>
                      </div>
                      <button onClick={() => openBookingWithDept(sym.dept)} className="shrink-0 px-6 py-3 rounded-full bg-white text-[#0B1F44] font-extrabold text-sm shadow-xl hover:-translate-y-0.5 transition inline-flex items-center gap-2 justify-center">
                        Book This Department
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="rounded-2xl bg-gradient-to-r from-[#7f1020] to-[#C82333] text-white p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-rose-100">This may be an emergency</p>
                        <p className="text-lg font-extrabold mt-0.5">Do not wait for an appointment.</p>
                        <p className="text-xs text-rose-50 mt-1.5">Call our 24×7 helpline or come straight to the Emergency & Trauma entrance.</p>
                      </div>
                      <a href="tel:+919839000000" className="shrink-0 px-6 py-3 rounded-full bg-white text-[#9E1B2B] font-extrabold text-sm shadow-xl hover:-translate-y-0.5 transition inline-flex items-center gap-2 justify-center">
                        <Phone className="w-4 h-4" />
                        Call +91 98390-00000
                      </a>
                    </div>
                  )}
                </div>
              )}
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DEPARTMENTS.map((dept, idx) => {
              const IconComponent = dept.icon;
              const deptDocs = doctors.filter((d) => d.department === dept.title);
              return (
                <Reveal key={dept.title} delay={idx * 80} className="h-full">
                  <div
                    onMouseMove={spotMove}
                    className={`spot spot-light group relative h-full min-h-[340px] overflow-hidden bg-gradient-to-br ${dept.tint} to-white/80 backdrop-blur-xl rounded-3xl p-6 border border-white shadow-xl shadow-blue-950/10 ring-1 ring-slate-200/60 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between`}
                  >
                    <div>
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${dept.grad} text-white shadow-lg ${dept.glow} flex items-center justify-center mb-5 group-hover:scale-110 group-hover:-rotate-6 transition`}>
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <h3 className="text-lg font-extrabold text-[#0B1F44] mb-2">{dept.title}</h3>
                      <p className="text-sm text-slate-500 leading-relaxed mb-4">{dept.desc}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D63DC]">
                      Hover for details
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                    </span>

                    <div className="absolute inset-0 z-10 p-6 flex flex-col justify-between bg-gradient-to-br from-[#071530]/95 via-[#0B1F44]/95 to-[#163B7A]/95 backdrop-blur-xl text-white opacity-0 translate-y-6 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-500">
                      <div>
                        <div className="flex items-center gap-3 mb-4">
                          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${dept.grad} flex items-center justify-center shadow-lg`}>
                            <IconComponent className="w-5 h-5" />
                          </div>
                          <h4 className="font-extrabold leading-tight">{dept.title}</h4>
                        </div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-sky-300 mb-2">Treatments</p>
                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {dept.tags.map((t) => (
                            <span key={t} className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/10 border border-white/20">
                              {t}
                            </span>
                          ))}
                        </div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-sky-300 mb-2">Doctors</p>
                        <ul className="space-y-1.5">
                          {deptDocs.length === 0 && <li className="text-xs text-slate-300">Panel being updated.</li>}
                          {deptDocs.map((d) => (
                            <li key={d.id} className="flex items-center justify-between gap-2 text-xs">
                              <span className="font-semibold">{d.name}</span>
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${d.available ? 'bg-emerald-400/20 text-emerald-300' : 'bg-rose-400/20 text-rose-300'}`}>
                                {d.available ? d.timing : 'On Leave'}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <button onClick={() => openBookingWithDept(dept.title)} className="mt-4 w-full py-2.5 rounded-full bg-white text-[#0B1F44] text-xs font-extrabold hover:-translate-y-0.5 transition inline-flex items-center justify-center gap-1.5">
                        Book Specialist Consultation
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="doctors" className="relative isolate z-10 py-20 px-4 bg-gradient-to-b from-white to-[#EAF1FB] border-y border-slate-200/60">
        <div className="max-w-7xl mx-auto">
          <SectionHead eyebrow="OPD Schedule & Panel" title="Meet Our" accent="Senior Specialists" sub="Filter by speciality, search by name, and hover a card for the full OPD profile." />

          <Reveal>
            <div className={`${glassL} flex flex-col lg:flex-row items-center justify-between gap-4 mb-8 p-3 rounded-2xl`}>
              <div className="flex flex-wrap gap-1.5 w-full lg:w-auto">
                <button
                  onClick={() => setDeptFilter('All')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                    deptFilter === 'All' ? 'bg-gradient-to-r from-[#0B1F44] to-[#1D63DC] text-white shadow-md' : 'bg-white/80 text-slate-600 hover:bg-white border border-slate-200/70'
                  }`}
                >
                  All
                </button>
                {DEPARTMENTS.map((d) => (
                  <button
                    key={d.title}
                    onClick={() => setDeptFilter(d.title)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                      deptFilter === d.title ? 'bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] text-white shadow-md' : 'bg-white/80 text-slate-600 hover:bg-white border border-slate-200/70'
                    }`}
                  >
                    {d.short}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3 w-full lg:w-auto">
                <button
                  onClick={() => setOnlyAvailable(!onlyAvailable)}
                  className={`shrink-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-bold border transition ${
                    onlyAvailable ? 'bg-emerald-500 text-white border-transparent shadow-md shadow-emerald-500/30' : 'bg-white/80 text-slate-600 border-slate-200'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${onlyAvailable ? 'bg-white' : 'bg-emerald-500'}`} />
                  Available today
                </button>
                <div className="relative w-full lg:w-64">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search doctor name..."
                    value={doctorSearch}
                    onChange={(e) => setDoctorSearch(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 text-xs bg-white/80 border border-slate-200 rounded-full focus:outline-none focus:border-[#1D63DC] focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          {visibleDoctors.length === 0 && <p className="text-center text-sm text-slate-500 py-10">No specialists match your search.</p>}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleDoctors.map((doc, idx) => {
              const initials = doc.name.replace('Dr. ', '').split(' ').map((n) => n[0]).join('').slice(0, 2);
              return (
                <Reveal key={doc.id} delay={(idx % 3) * 90} className="h-full">
                  <div
                    onMouseMove={spotMove}
                    className="spot spot-light group relative h-full min-h-[300px] overflow-hidden rounded-3xl p-6 bg-white/70 backdrop-blur-xl border border-white shadow-xl shadow-blue-950/10 ring-1 ring-slate-200/60 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-blue-100/80 text-[#1D63DC]">{doc.department}</span>
                        <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${doc.available ? 'bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200' : 'bg-rose-100 text-rose-700 ring-1 ring-rose-200'}`}>
                          {doc.available ? 'Available Today' : 'On Leave'}
                        </span>
                      </div>

                      <div className="flex items-center gap-3.5">
                        <div className="relative shrink-0">
                          {doc.available && <span className="absolute inset-0 rounded-2xl bg-[#1D63DC]/40 animate-ring" />}
                          <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0B1F44] via-[#1D63DC] to-[#0EA5E9] text-white font-extrabold text-lg flex items-center justify-center shadow-lg shadow-blue-600/30 ring-4 ring-white group-hover:scale-105 transition">
                            {initials}
                          </div>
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
                        doc.available ? 'bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] hover:shadow-lg text-white shadow-md shadow-blue-600/25' : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      {doc.available ? 'Book Appointment' : 'Currently Unavailable'}
                    </button>

                    <div className="absolute inset-0 z-10 p-6 flex flex-col justify-between bg-gradient-to-br from-[#071530]/95 via-[#0B1F44]/95 to-[#1D63DC]/90 backdrop-blur-xl text-white opacity-0 translate-y-6 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-500">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-sky-300">{doc.department}</p>
                        <h4 className="text-xl font-extrabold mt-1">{doc.name}</h4>
                        <p className="text-xs text-slate-300 mt-1">{doc.qualification}</p>
                        <div className="grid grid-cols-2 gap-3 mt-5">
                          <div className="rounded-2xl bg-white/10 border border-white/15 p-3">
                            <p className="text-[10px] uppercase tracking-wider text-sky-200">OPD</p>
                            <p className="text-xs font-bold mt-0.5">{doc.timing}</p>
                          </div>
                          <div className="rounded-2xl bg-white/10 border border-white/15 p-3">
                            <p className="text-[10px] uppercase tracking-wider text-sky-200">Experience</p>
                            <p className="text-xs font-bold mt-0.5">{doc.experience}</p>
                          </div>
                        </div>
                        <p className={`inline-flex items-center gap-1.5 mt-4 text-[11px] font-bold px-3 py-1 rounded-full ${doc.available ? 'bg-emerald-400/20 text-emerald-300' : 'bg-rose-400/20 text-rose-300'}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${doc.available ? 'bg-emerald-300' : 'bg-rose-300'}`} />
                          {doc.available ? 'Taking OPD patients today' : 'On leave today'}
                        </p>
                      </div>
                      <div className="flex gap-2 mt-4">
                        <button
                          disabled={!doc.available}
                          onClick={() => openBookingWithDept(doc.department, doc.name)}
                          className={`flex-1 py-2.5 rounded-full text-xs font-extrabold transition ${doc.available ? 'bg-white text-[#0B1F44] hover:-translate-y-0.5' : 'bg-white/20 text-white/50 cursor-not-allowed'}`}
                        >
                          Book Now
                        </button>
                        <a
                          href={`https://wa.me/919839000000?text=${encodeURIComponent(`Hello, I would like to consult ${doc.name} (${doc.department}) at Adyant Institute of Medical Science.`)}`}
                          target="_blank"
                          rel="noreferrer"
                          className="px-4 py-2.5 rounded-full bg-[#25D366] text-white text-xs font-extrabold inline-flex items-center gap-1.5 hover:-translate-y-0.5 transition"
                        >
                          <MessageCircle className="w-4 h-4" />
                          Ask
                        </a>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="about" className="relative z-10 py-20 px-4 mesh-light">
        <div className="max-w-7xl mx-auto space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-5">
              <TiltCard>
                <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-blue-950/20 border-4 border-white">
                  <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80" alt="Adyant Hospital Infrastructure" className="w-full h-96 object-cover hover:scale-105 transition duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071530]/70 to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 bg-[#0B1F44]/80 backdrop-blur-md text-white px-4 py-2 rounded-2xl text-xs font-bold shadow-lg border border-white/20">20+ Years Clinical Legacy</div>
                  <div className="absolute bottom-4 left-4 right-4 bg-white/20 backdrop-blur-xl rounded-2xl p-3.5 grid grid-cols-3 text-center shadow-xl border border-white/30 text-white">
                    <div>
                      <p className="text-base font-extrabold text-sky-200">300+</p>
                      <p className="text-[10px] font-semibold">Beds</p>
                    </div>
                    <div className="border-x border-white/25">
                      <p className="text-base font-extrabold">Modular</p>
                      <p className="text-[10px] font-semibold">Operation Theatres</p>
                    </div>
                    <div>
                      <p className="text-base font-extrabold text-rose-200">ICU</p>
                      <p className="text-[10px] font-semibold">Ventilator Ready</p>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </Reveal>

            <div className="lg:col-span-7 space-y-4">
              <Reveal>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border text-[#1D63DC] bg-white/70 border-blue-100">
                  <Sparkles className="w-3 h-3" />
                  About Institution
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1F44] leading-tight mt-3">
                  Welcome to <span className={gradText}>Adyant Institute</span> of Medical Science
                </h2>
                <p className="text-slate-600 leading-relaxed mt-4">
                  Located near Uptron Chauraha on Deva Road, Chinhat, Adyant Institute of Medical Science combines accessible multi-speciality hospital care with modern medical training and diagnostics. Our campus features modular operation theatres, intensive care units, in-house pathology, and round-the-clock pharmacy support.
                </p>
              </Reveal>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  [Building2, 'Eco-Friendly Campus', 'Spacious, hygienic wards & green recovery zones.'],
                  [Syringe, 'Modular OT Complex', 'Infection-controlled operation theatres for safer surgeries.'],
                  [Bed, 'Intensive Care Units', 'Monitored ICU beds with ventilator and critical-care support.'],
                  [Users, 'Patient-First Team', 'Dedicated nursing & specialist doctors on duty.']
                ].map(([Icon, title, text], i) => (
                  <Reveal key={title} delay={i * 90}>
                    <div onMouseMove={spotMove} className={`spot spot-light ${glassL} h-full p-4 rounded-2xl hover:-translate-y-1.5 hover:border-[#1D63DC]/40 transition flex gap-3`}>
                      <div className="w-10 h-10 shrink-0 rounded-xl bg-gradient-to-br from-[#1D63DC] to-[#0EA5E9] text-white flex items-center justify-center shadow-md shadow-blue-600/25">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-[#0B1F44]">{title}</h4>
                        <p className="text-xs text-slate-500 mt-1">{text}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>

          <Reveal>
            <div className="relative isolate overflow-hidden bg-[#071530] rounded-[32px] p-6 sm:p-10 shadow-2xl shadow-blue-950/30 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <Aurora />
              <div className="relative lg:col-span-8 space-y-4 text-white">
                <span className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur text-sky-200 text-xs font-bold px-3.5 py-1 rounded-full border border-white/15">
                  <Sparkles className="w-3.5 h-3.5" />
                  Founder & Chairperson Spotlight
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold">
                  Dr. Richa Mishra <span className="text-sky-300 text-lg font-bold">(MBBS, MS)</span>
                </h3>
                <Quote className="w-8 h-8 text-sky-400/70" />
                <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                  With over two decades of clinical leadership across premier medical institutions in Lucknow, Dr. Richa Mishra founded Adyant Institute of Medical Science with a clear mission: bringing ethical, affordable, and high-precision healthcare to families in Chinhat, Gomti Nagar Extension, and surrounding regions.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  {[
                    ['Vision', 'Ethical, affordable and precise care for every family.'],
                    ['Expertise', 'Gynecology, obstetrics and high-risk pregnancy care.'],
                    ['Commitment', 'Patient-first treatment with transparent billing.']
                  ].map(([t, d]) => (
                    <div key={t} className="rounded-2xl bg-white/10 backdrop-blur border border-white/15 p-3.5 hover:bg-white/20 hover:-translate-y-1 transition">
                      <p className="text-xs font-extrabold text-sky-300 uppercase tracking-wide">{t}</p>
                      <p className="text-xs text-slate-200 mt-1 leading-relaxed">{d}</p>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2.5 pt-1">
                  <span className="px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold">20+ Yrs Experience</span>
                  <span className="px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold">Gynecology & Obstetrics</span>
                  <button onClick={() => openBookingWithDept('Gynecology & Obstetrics', 'Dr. Richa Mishra')} className="px-4 py-1.5 rounded-full bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] text-xs font-bold shadow-lg shadow-blue-600/40 hover:scale-105 transition">
                    Consult Dr. Richa →
                  </button>
                </div>
              </div>
              <div className="relative lg:col-span-4">
                <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-[#1D63DC] to-[#0EA5E9] opacity-70 blur-lg animate-pulse" />
                <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=700&q=80" alt="Dr. Richa Mishra" className="relative w-full h-80 object-cover rounded-3xl shadow-2xl border-2 border-white/80" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="packages" className="relative isolate z-10 py-20 px-4 bg-[#071530]">
        <Aurora />
        <div className="relative z-10 max-w-7xl mx-auto">
          <SectionHead light eyebrow="Preventive Care" title="Preventive Health" accent="Checkup Packages" sub="Catch problems early with curated screening packages, reports delivered the same day." />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {HEALTH_PACKAGES.map((pkg, idx) => {
              const featured = pkg.tag === 'Most Popular';
              const saving = priceNum(pkg.old) - priceNum(pkg.price);
              const card = (
                <div
                  onMouseMove={spotMove}
                  className={`spot group relative overflow-hidden h-full rounded-3xl p-6 flex flex-col justify-between hover:-translate-y-2 transition-all duration-300 ${
                    featured ? 'bg-gradient-to-br from-[#0B1F44] to-[#12306B]' : `${glassD}`
                  }`}
                >
                  {featured && <span className="absolute inset-y-0 w-16 bg-white/10 animate-shine pointer-events-none" />}
                  <div className="relative">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${pkg.grad} text-white flex items-center justify-center shadow-lg group-hover:rotate-6 group-hover:scale-110 transition`}>
                        <ClipboardList className="w-5 h-5" />
                      </div>
                      <span className={`text-[11px] font-bold px-3 py-1 rounded-full ${featured ? 'bg-amber-400 text-[#0B1F44]' : 'bg-white/15 text-sky-100'}`}>{pkg.tag}</span>
                    </div>
                    <h3 className="text-lg font-extrabold leading-snug text-white">{pkg.name}</h3>
                    <p className="text-xs font-semibold mt-1 text-sky-300">{pkg.tests}+ Tests & Screenings</p>
                    <div className="flex items-end gap-2 mt-4">
                      <span className="text-3xl font-extrabold text-white">{pkg.price}</span>
                      <span className="text-sm line-through mb-1 text-slate-400">{pkg.old}</span>
                      <span className="mb-1 ml-auto text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-400/20 text-emerald-300">Save ₹{saving.toLocaleString('en-IN')}</span>
                    </div>
                    <ul className="mt-5 space-y-2.5">
                      {pkg.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-sm text-slate-200">
                          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-sky-300" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    onClick={() => openBookingWithDept(pkg.dept, '', '', pkg.name)}
                    className={`relative mt-6 w-full py-3 rounded-full text-sm font-bold transition ${
                      featured ? 'bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] text-white shadow-lg shadow-blue-600/40 hover:opacity-95' : 'bg-white text-[#0B1F44] hover:bg-sky-100'
                    }`}
                  >
                    Book Package
                  </button>
                </div>
              );
              return (
                <Reveal key={pkg.name} delay={idx * 100} className="h-full">
                  {featured ? <div className="h-full p-[2px] rounded-3xl bg-gradient-to-r from-[#1D63DC] via-[#22D3EE] to-[#C82333] bg-anim animate-gradient md:scale-105">{card}</div> : card}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="stories" className="relative z-10 py-20 px-4 mesh-light">
        <div className="max-w-7xl mx-auto space-y-20">
          <div>
            <SectionHead eyebrow="Patient Stories" title="Recovery Journeys from" accent="Our Patients" />
            <Reveal>
              <div onMouseEnter={() => setTestiPaused(true)} onMouseLeave={() => setTestiPaused(false)} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div key={testiIdx} className={`${glassL} lg:col-span-8 rounded-[28px] p-7 sm:p-10 flex flex-col justify-between animate-pop`}>
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <Quote className="w-10 h-10 text-[#0EA5E9]/60" />
                      <div className="flex gap-0.5">
                        {[0, 1, 2, 3, 4].map((i) => (
                          <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                        ))}
                      </div>
                    </div>
                    <p className="text-lg sm:text-xl text-[#0B1F44] font-medium leading-relaxed">{testi.story}</p>
                  </div>
                  <div className="mt-8 pt-5 border-t border-slate-200/70 flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${testi.grad} text-white font-extrabold text-sm flex items-center justify-center shadow-lg`}>
                      {testi.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                    </div>
                    <div>
                      <p className="text-sm font-extrabold text-[#0B1F44]">{testi.name}</p>
                      <p className="text-[11px] text-slate-500">{testi.place}</p>
                    </div>
                    <span className="ml-auto text-[10px] font-bold px-2.5 py-1 rounded-full bg-blue-50 text-[#1D63DC]">{testi.dept}</span>
                  </div>
                </div>

                <div className="lg:col-span-4 flex lg:flex-col gap-3">
                  {TESTIMONIALS.map((t, i) => (
                    <button
                      key={t.name}
                      onClick={() => setTestiIdx(i)}
                      className={`flex-1 text-left rounded-2xl p-4 border transition flex items-center gap-3 ${
                        i === testiIdx ? 'bg-gradient-to-r from-[#0B1F44] to-[#1D63DC] text-white border-transparent shadow-xl shadow-blue-900/30 scale-[1.03]' : `${glassL} text-[#0B1F44] hover:-translate-y-0.5`
                      }`}
                    >
                      <span className={`w-10 h-10 shrink-0 rounded-xl bg-gradient-to-br ${t.grad} text-white font-extrabold text-xs flex items-center justify-center`}>
                        {t.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                      </span>
                      <span className="hidden sm:block">
                        <span className="block text-sm font-extrabold">{t.name}</span>
                        <span className={`block text-[11px] ${i === testiIdx ? 'text-sky-200' : 'text-slate-500'}`}>{t.dept}</span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <div className="max-w-3xl mx-auto w-full">
            <SectionHead eyebrow="Need Help?" title="Patient" accent="FAQs" />
            <div className="space-y-3">
              {FAQS.map((f, i) => {
                const isOpen = openFaq === i;
                return (
                  <Reveal key={f.q} delay={i * 70}>
                    <div className={`${glassL} rounded-2xl overflow-hidden transition ${isOpen ? 'border-[#1D63DC]/40 shadow-2xl' : ''}`}>
                      <button onClick={() => setOpenFaq(isOpen ? -1 : i)} className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left">
                        <span className="text-sm font-bold text-[#0B1F44]">{f.q}</span>
                        <span className={`w-7 h-7 shrink-0 rounded-full flex items-center justify-center transition ${isOpen ? 'bg-gradient-to-br from-[#1D63DC] to-[#0EA5E9] text-white rotate-180' : 'bg-slate-100 text-slate-500'}`}>
                          {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                        </span>
                      </button>
                      <div className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                        <div className="overflow-hidden">
                          <p className="px-5 pb-5 text-sm text-slate-600 leading-relaxed">{f.a}</p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 px-4 pb-20 mesh-light">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-5">
          <Reveal>
            <div className="relative overflow-hidden h-full rounded-[32px] bg-gradient-to-r from-[#7f1020] via-[#C82333] to-[#e11d48] bg-anim animate-gradient text-white p-8 shadow-2xl shadow-rose-900/30 flex flex-col justify-between gap-6">
              <div className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-white/20 blur-3xl animate-blob" />
              <div className="relative flex items-start gap-4">
                <div className="relative w-14 h-14 shrink-0 rounded-2xl bg-white/20 backdrop-blur border border-white/30 flex items-center justify-center">
                  <span className="absolute inset-0 rounded-2xl bg-white/30 animate-ring" />
                  <Siren className="relative w-7 h-7" />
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
                <a href="https://wa.me/919839000000" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 backdrop-blur border border-white/30 text-white px-6 py-3.5 rounded-full font-bold text-sm transition">
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Us
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative overflow-hidden h-full rounded-[32px] bg-gradient-to-br from-[#071530] via-[#0B1F44] to-[#1D63DC] bg-anim animate-gradient text-white p-8 shadow-2xl shadow-blue-950/30 flex flex-col justify-between gap-6">
              <div className="pointer-events-none absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-[#0EA5E9]/40 blur-3xl animate-blob" />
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
                <button onClick={() => openBookingWithDept()} className="inline-flex items-center gap-2 bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] text-white px-6 py-3.5 rounded-full font-extrabold text-sm shadow-xl shadow-blue-600/40 hover:-translate-y-0.5 transition">
                  Book Appointment
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button onClick={openTrack} className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 backdrop-blur border border-white/30 text-white px-6 py-3.5 rounded-full font-bold text-sm transition">
                  Track Status
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer id="contact" className="relative isolate z-10 bg-[#050f24] text-slate-300 pt-16 pb-8 px-4 mt-auto">
        <Aurora />
        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/10">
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
              <li><a href="#home" className="hover:text-white hover:translate-x-1 inline-block transition">Home</a></li>
              <li><a href="#wings" className="hover:text-white hover:translate-x-1 inline-block transition">Hospital Facilities</a></li>
              <li><a href="#departments" className="hover:text-white hover:translate-x-1 inline-block transition">Medical Departments</a></li>
              <li><a href="#doctors" className="hover:text-white hover:translate-x-1 inline-block transition">Doctors OPD Panel</a></li>
              <li><a href="#about" className="hover:text-white hover:translate-x-1 inline-block transition">About & Dr. Richa Mishra</a></li>
              <li><a href="#packages" className="hover:text-white hover:translate-x-1 inline-block transition">Health Packages</a></li>
              <li>
                <button onClick={openTrack} className="hover:text-white hover:translate-x-1 inline-block transition">Track Appointment</button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">OPD & Visiting Hours</h4>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center justify-between gap-3"><span>General OPD</span><span className="text-white font-semibold">9 AM – 5 PM</span></li>
              <li className="flex items-center justify-between gap-3"><span>Specialist OPD</span><span className="text-white font-semibold">10 AM – 6 PM</span></li>
              <li className="flex items-center justify-between gap-3"><span>Diagnostics & Pharmacy</span><span className="text-white font-semibold">24×7</span></li>
              <li className="flex items-center justify-between gap-3"><span>Emergency & Trauma</span><span className="text-rose-300 font-semibold">24×7</span></li>
            </ul>
            <button onClick={openAdminPortal} className="mt-5 inline-flex items-center gap-1.5 bg-gradient-to-r from-amber-400 to-orange-400 text-[#0B1F44] px-4 py-2 rounded-full font-extrabold text-xs shadow-lg shadow-amber-500/20 hover:scale-105 transition">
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
        <p className="relative z-10 text-center text-xs text-slate-400 pt-6">© 2026 Adyant Institute of Medical Science, Lucknow. All Rights Reserved.</p>
      </footer>

      {loginModalOpen && (
        <div className="fixed inset-0 z-[90] bg-[#071530]/70 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white/90 backdrop-blur-2xl rounded-3xl max-w-sm w-full p-6 sm:p-7 shadow-2xl shadow-blue-950/50 border border-white relative animate-pop">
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
                <input type="text" required placeholder="Enter Staff ID" value={staffIdInput} onChange={(e) => setStaffIdInput(e.target.value)} className={`${inputCls} uppercase`} />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Security PIN</label>
                <input type="password" required placeholder="••••" value={staffPinInput} onChange={(e) => setStaffPinInput(e.target.value)} className={inputCls} />
              </div>
              <button type="submit" className="w-full py-3 mt-1 bg-gradient-to-r from-[#0B1F44] to-[#1D63DC] hover:opacity-95 text-white rounded-full font-bold text-sm shadow-lg shadow-blue-900/30 transition">
                Unlock Admin Dashboard
              </button>
            </form>
          </div>
        </div>
      )}

      {bookingModalOpen && (
        <div className="fixed inset-0 z-[90] bg-[#071530]/70 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white/90 backdrop-blur-2xl rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl shadow-blue-950/50 border border-white relative max-h-[95vh] overflow-y-auto animate-pop">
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
                    <input type="text" required placeholder="Enter patient name" value={bookingForm.patientName} onChange={(e) => setBookingForm({ ...bookingForm, patientName: e.target.value })} className={inputCls} />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Mobile Number</label>
                    <input type="tel" required pattern="[0-9]{10}" placeholder="10-digit mobile number" value={bookingForm.phone} onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })} className={inputCls} />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Department</label>
                    <select
                      value={bookingForm.department}
                      onChange={(e) => {
                        const dept = e.target.value;
                        const firstDoc = doctors.find((d) => d.department === dept && d.available)?.name || doctors.find((d) => d.available)?.name || '';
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
                      <input type="date" required min={todayISO()} value={bookingForm.date} onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })} className={inputCls} />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5">Preferred Time Slot</label>
                    <div className="grid grid-cols-3 gap-2">
                      {SLOTS.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setBookingForm({ ...bookingForm, slot: s })}
                          className={`py-2 rounded-xl text-[11px] font-bold border transition ${
                            bookingForm.slot === s ? 'bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] text-white border-transparent shadow-md shadow-blue-600/25' : 'bg-white/70 text-slate-600 border-slate-200 hover:border-[#1D63DC]/40'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button type="submit" className="w-full py-3 mt-2 bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] hover:opacity-95 text-white rounded-full font-bold text-sm shadow-lg shadow-blue-600/25 transition">
                    Confirm Booking Request
                  </button>
                </form>
              </>
            ) : (
              <div className="text-center py-4 space-y-4">
                <div className="relative w-14 h-14 mx-auto">
                  <span className="absolute inset-0 rounded-full bg-emerald-400/50 animate-ring" />
                  <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 text-white flex items-center justify-center shadow-lg shadow-emerald-500/30">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-[#0B1F44]">Appointment Requested!</h3>
                  <p className="text-xs text-slate-500 mt-1">Save your Booking ID to track confirmation status anytime.</p>
                </div>
                <div className="bg-gradient-to-br from-[#F4F7FB] to-blue-50 border border-dashed border-[#1D63DC] rounded-2xl p-4">
                  <p className="text-[11px] font-semibold text-slate-500 uppercase">Your Booking ID</p>
                  <div className="flex items-center justify-center gap-2 mt-1">
                    <p className="text-2xl font-extrabold text-[#1D63DC] tracking-wide">{generatedBooking.id}</p>
                    <button type="button" onClick={() => copyBookingId(generatedBooking.id)} className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-[#1D63DC]" title="Copy ID">
                      {copiedId ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                  <p className="text-xs text-slate-600 mt-2">
                    {generatedBooking.doctor} • {generatedBooking.date} • {generatedBooking.slot}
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
        <div className="fixed inset-0 z-[90] bg-[#071530]/70 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white/90 backdrop-blur-2xl rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl shadow-blue-950/50 border border-white relative animate-pop">
            <button onClick={() => setTrackModalOpen(false)} className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 text-slate-500 hover:text-slate-800">
              <X className="w-4 h-4" />
            </button>

            <span className="text-xs font-bold text-[#1D63DC] uppercase">Live OPD Status</span>
            <h3 className="text-2xl font-extrabold text-[#0B1F44] mt-0.5 mb-4">Track Your Appointment</h3>

            <form onSubmit={handleTrackSearch} className="flex gap-2 mb-5">
              <input type="text" required placeholder="Enter Mobile No. or ADY-2026-101" value={trackQuery} onChange={(e) => setTrackQuery(e.target.value)} className={`${inputCls} flex-1`} />
              <button type="submit" className="px-5 py-2.5 bg-gradient-to-r from-[#1D63DC] to-[#0EA5E9] text-white rounded-xl text-sm font-bold shadow-md shadow-blue-600/25">
                Check
              </button>
            </form>

            {trackedResults !== null && (
              <div className="space-y-3 max-h-72 overflow-y-auto">
                {trackedResults.length === 0 ? (
                  <p className="text-sm text-center text-slate-500 py-4">No appointment found for "{trackQuery}".</p>
                ) : (
                  trackedResults.map((item) => {
                    const step = item.status === 'Confirmed' ? 1 : 0;
                    const cancelled = item.status === 'Cancelled';
                    return (
                      <div key={item.id} className="p-4 rounded-2xl bg-white/80 border border-slate-200 shadow-md shadow-blue-950/5 animate-slide-up">
                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <p className="text-xs font-bold text-[#1D63DC]">{item.id}</p>
                            <p className="font-bold text-sm text-[#0B1F44]">{item.patientName}</p>
                            <p className="text-xs text-slate-500">
                              {item.doctor} • {item.date}
                              {item.slot ? ` • ${item.slot}` : ''}
                            </p>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${statusStyle(item.status)}`}>{item.status}</span>
                        </div>
                        {cancelled ? (
                          <p className="mt-3 text-[11px] font-semibold text-rose-600">This booking was cancelled. Please book a new slot.</p>
                        ) : (
                          <div className="mt-4 flex items-center">
                            {['Requested', 'Confirmed', 'Visit'].map((label, i) => (
                              <div key={label} className="flex items-center flex-1 last:flex-none">
                                <div className="flex flex-col items-center gap-1">
                                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-extrabold transition ${i <= step ? 'bg-gradient-to-br from-[#1D63DC] to-[#0EA5E9] text-white shadow-md shadow-blue-600/30' : 'bg-slate-200 text-slate-400'}`}>
                                    {i <= step ? <Check className="w-3 h-3" /> : i + 1}
                                  </span>
                                  <span className="text-[10px] font-semibold text-slate-500">{label}</span>
                                </div>
                                {i < 2 && <span className={`flex-1 h-0.5 mx-2 mb-4 rounded ${i < step ? 'bg-[#1D63DC]' : 'bg-slate-200'}`} />}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
