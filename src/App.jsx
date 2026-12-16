import React, { useState, useEffect } from 'react';
import {
  Phone, MapPin, Clock, Calendar, Search, CheckCircle2, Stethoscope, HeartPulse, Eye, Bone, Ear, Smile,
  Award, Building2, Users, Menu, X, LayoutDashboard, UserPlus, ExternalLink, MessageCircle, LogOut, Lock
} from 'lucide-react';

const STAFF_AUTH = { username: 'ADMIN-JI', password: '2026' };
const PHONE_LABEL = '+91 98390-00000';
const PHONE_LINK = 'tel:+919839000000';
const ADDRESS = 'Goyla Anshik, Uptron Chauraha, Near Tata Telco, Deva Road, Chinhat, Lucknow, Uttar Pradesh 226019';

const doc = (n, name, qualification, department, timing, experience, available = true) =>
  ({ id: `doc-${n}`, name, qualification, department, timing, experience, available });

const INITIAL_DOCTORS = [
  doc(1, 'Dr. Richa Mishra', 'MBBS, MS (Chairperson & Senior Consultant)', 'Gynecology & Obstetrics', '10:00 AM - 02:00 PM', '20+ Yrs'),
  doc(2, 'Dr. Arvind Verma', 'MBBS, MS (Orthopedics)', 'Orthopedics & Joint Care', '11:00 AM - 04:00 PM', '14+ Yrs'),
  doc(3, 'Dr. Sneha Srivastava', 'MBBS, MD (Ophthalmology)', 'Ophthalmology (Eye Care)', '10:30 AM - 03:30 PM', '11+ Yrs'),
  doc(4, 'Dr. Rajeev Tiwari', 'MBBS, MD (General Medicine)', 'General Medicine & Surgery', '09:00 AM - 05:00 PM', '16+ Yrs'),
  doc(5, 'Dr. Nidhi Sharma', 'MBBS, MS (ENT)', 'ENT (Ear, Nose & Throat)', '12:00 PM - 04:00 PM', '9+ Yrs', false),
  doc(6, 'Dr. Kunal Rastogi', 'BDS, MDS (Dental Surgery)', 'Dental & Oral Care', '10:00 AM - 06:00 PM', '8+ Yrs')
];

const appt = (n, patientName, phone, department, doctor, date, status) =>
  ({ id: `ADY-2026-${n}`, patientName, phone, department, doctor, date, status, createdAt: '16 Dec 2026' });

const INITIAL_APPOINTMENTS = [
  appt(101, 'Ramesh Chandra', '9839124510', 'Orthopedics & Joint Care', 'Dr. Arvind Verma', '2026-12-17', 'Confirmed'),
  appt(102, 'Priya Singh', '9415087621', 'Gynecology & Obstetrics', 'Dr. Richa Mishra', '2026-12-17', 'Pending'),
  appt(103, 'Mohammad Tariq', '8004512398', 'Ophthalmology (Eye Care)', 'Dr. Sneha Srivastava', '2026-12-18', 'Pending')
];

const DEPARTMENTS = [
  ['Gynecology & Obstetrics', 'Comprehensive maternal care, high-risk pregnancy management, painless delivery, and women wellness.', HeartPulse],
  ['Orthopedics & Joint Care', 'Advanced fracture management, joint replacement consultation, spine care, and sports injury rehabilitation.', Bone],
  ['Ophthalmology (Eye Care)', 'Computerized vision testing, cataract evaluation, glaucoma screening, and complete ocular diagnostics.', Eye],
  ['General Medicine & Surgery', '24x7 acute medical care, diabetes & hypertension management, and minimally invasive surgical procedures.', Stethoscope],
  ['ENT (Ear, Nose & Throat)', 'Microscopic ear examinations, sinusitis treatment, voice disorder therapy, and pediatric ENT care.', Ear],
  ['Dental & Oral Care', 'Painless root canal treatments, cosmetic dentistry, implants, and preventive oral hygiene clinics.', Smile]
].map(([title, desc, icon]) => ({ title, desc, icon }));

const LINKS = [['home', 'Home'], ['about', 'About'], ['departments', 'Departments'], ['doctors', 'Doctors'], ['contact', 'Contact']];
const EMPTY_DOCTOR = { name: '', qualification: '', department: DEPARTMENTS[0].title, timing: '10:00 AM - 03:00 PM', experience: '5+ Yrs' };

const btn = 'inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-bold transition disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D63DC]';
const primary = `${btn} bg-[#1D63DC] text-white hover:bg-[#1650b5]`;
const ghost = `${btn} border border-slate-300 bg-white text-[#0B1F44] hover:border-[#0B1F44]`;
const field = 'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1D63DC] focus:outline-none focus:ring-2 focus:ring-[#1D63DC]/20';
const card = 'rounded-2xl border border-slate-200 bg-white';
const display = 'font-[Newsreader,Georgia,serif] tracking-tight';
const heading = `${display} text-3xl sm:text-5xl text-[#0B1F44]`;
const badge = {
  Confirmed: 'bg-emerald-100 text-emerald-800',
  Cancelled: 'bg-rose-100 text-rose-800',
  Pending: 'bg-amber-100 text-amber-800'
};

const load = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
};

const today = () => {
  const d = new Date();
  return new Date(d - d.getTimezoneOffset() * 60000).toISOString().split('T')[0];
};

const Field = ({ label, children }) => (
  <label className="block text-xs font-semibold text-slate-600">
    <span className="mb-1 block">{label}</span>
    {children}
  </label>
);

const Status = ({ value }) => (
  <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${badge[value]}`}>{value}</span>
);

const Logo = ({ light }) => (
  <div className="flex items-center gap-3 select-none">
    <svg viewBox="0 0 64 64" className="h-11 w-11 shrink-0 rounded-full border-2 border-[#0B1F44] bg-white p-1">
      <ellipse cx="32" cy="32" rx="22" ry="9" transform="rotate(45 32 32)" fill="none" stroke="#1D63DC" strokeWidth="3" />
      <ellipse cx="32" cy="32" rx="22" ry="9" transform="rotate(-45 32 32)" fill="none" stroke="#9E2A2B" strokeWidth="3" />
      <circle cx="32" cy="32" r="5" fill="#0B1F44" />
    </svg>
    <div className={`leading-tight ${light ? 'text-white' : 'text-[#0B1F44]'}`}>
      <span className={`${display} block text-lg font-semibold`}>Adyant Institute</span>
      <span className="block text-[11px] font-medium opacity-70">of Medical Science</span>
    </div>
  </div>
);

const Modal = ({ title, onClose, children }) => {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#0B1F44]/70 backdrop-blur-sm sm:items-center sm:p-4">
      <div role="dialog" aria-modal="true" aria-label={title} className="max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl">
        <div className="mb-5 flex items-center justify-between gap-3">
          <h3 className={`${display} text-2xl text-[#0B1F44]`}>{title}</h3>
          <button onClick={onClose} aria-label="Close" className="rounded-full bg-slate-100 p-2 text-slate-600 hover:bg-slate-200">
            <X className="h-4 w-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

const Login = ({ onSuccess, onBack }) => {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const submit = (e) => {
    e.preventDefault();
    if (form.username.trim() === STAFF_AUTH.username && form.password === STAFF_AUTH.password) onSuccess();
    else setError('The ID or password is incorrect. Please try again.');
  };
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0B1F44] p-4">
      <form onSubmit={submit} className="w-full max-w-sm space-y-4 rounded-3xl bg-white p-7 shadow-2xl">
        <Logo />
        <h1 className={`${display} flex items-center gap-2 text-2xl text-[#0B1F44]`}>
          <Lock className="h-5 w-5" /> Staff sign in
        </h1>
        <Field label="Staff ID">
          <input required autoComplete="username" className={field} value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
        </Field>
        <Field label="Password">
          <input required type="password" autoComplete="current-password" className={field} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        </Field>
        {error && <p role="alert" className="text-sm font-medium text-rose-700">{error}</p>}
        <button type="submit" className={`${primary} w-full`}>Sign in</button>
        <button type="button" onClick={onBack} className={`${ghost} w-full`}>Back to website</button>
      </form>
    </div>
  );
};

const Table = ({ rows, onStatus, whatsapp }) => (
  <div className="overflow-x-auto">
    <table className="w-full min-w-[760px] text-left text-sm">
      <thead className="bg-slate-50 text-xs text-slate-500">
        <tr>
          {['Booking ID', 'Patient', 'Doctor & department', 'Visit date', 'Status', 'Actions'].map((h) => (
            <th key={h} className="px-4 py-3 font-semibold">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100">
        {rows.length === 0 && (
          <tr><td colSpan={6} className="px-4 py-10 text-center text-slate-500">No appointments match. Clear the search or filter.</td></tr>
        )}
        {rows.map((a) => (
          <tr key={a.id} className="hover:bg-slate-50">
            <td className="px-4 py-3 font-bold text-[#1D63DC]">{a.id}</td>
            <td className="px-4 py-3"><b className="block text-[#0B1F44]">{a.patientName}</b><span className="text-xs text-slate-500">{a.phone}</span></td>
            <td className="px-4 py-3"><span className="block font-medium">{a.doctor}</span><span className="text-xs text-slate-500">{a.department}</span></td>
            <td className="px-4 py-3 text-slate-600">{a.date}</td>
            <td className="px-4 py-3"><Status value={a.status} /></td>
            <td className="px-4 py-3">
              <div className="flex gap-1.5 text-xs font-semibold">
                <button onClick={() => onStatus(a.id, 'Confirmed')} className="rounded-md bg-emerald-700 px-2.5 py-1.5 text-white">Confirm</button>
                {whatsapp && (
                  <a
                    href={`https://wa.me/91${a.phone}?text=${encodeURIComponent(`Hello ${a.patientName}, your appointment (${a.id}) at Adyant Institute of Medical Science with ${a.doctor} on ${a.date} is CONFIRMED.`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-md bg-[#128C4A] px-2.5 py-1.5 text-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                  </a>
                )}
                <button onClick={() => onStatus(a.id, 'Cancelled')} className="rounded-md bg-rose-50 px-2.5 py-1.5 text-rose-700">Cancel</button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default function App() {
  const [viewMode, setViewMode] = useState('public');
  const [authed, setAuthed] = useState(() => sessionStorage.getItem('adyant_staff_auth') === 'true');
  const [menu, setMenu] = useState(false);
  const [doctors, setDoctors] = useState(() => load('adyant_doctors', INITIAL_DOCTORS));
  const [appointments, setAppointments] = useState(() => load('adyant_appointments', INITIAL_APPOINTMENTS));
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({ patientName: '', phone: '', department: DEPARTMENTS[0].title, doctor: '', date: today() });
  const [booked, setBooked] = useState(null);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(null);
  const [tab, setTab] = useState('overview');
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [newDoctor, setNewDoctor] = useState(EMPTY_DOCTOR);
  const [closeModal] = useState(() => () => setModal(null));

  useEffect(() => localStorage.setItem('adyant_doctors', JSON.stringify(doctors)), [doctors]);
  useEffect(() => localStorage.setItem('adyant_appointments', JSON.stringify(appointments)), [appointments]);

  const availableIn = (department) => doctors.filter((d) => d.department === department && d.available);

  const openBooking = (department = DEPARTMENTS[0].title, doctor = '') => {
    setForm({ patientName: '', phone: '', department, doctor: doctor || availableIn(department)[0]?.name || '', date: today() });
    setBooked(null);
    setMenu(false);
    setModal('book');
  };

  const openTrack = () => {
    setQuery('');
    setResults(null);
    setMenu(false);
    setModal('track');
  };

  const submitBooking = (e) => {
    e.preventDefault();
    if (!form.doctor) return;
    const entry = {
      id: `ADY-2026-${100 + appointments.length + 1}`,
      ...form,
      status: 'Pending',
      createdAt: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
    };
    setAppointments([entry, ...appointments]);
    setBooked(entry);
  };

  const track = (e) => {
    e.preventDefault();
    const q = query.trim().toLowerCase();
    setResults(appointments.filter((a) => a.id.toLowerCase() === q || a.phone === q));
  };

  const setStatus = (id, status) => setAppointments((list) => list.map((a) => (a.id === id ? { ...a, status } : a)));

  const signIn = () => {
    sessionStorage.setItem('adyant_staff_auth', 'true');
    setAuthed(true);
  };

  const signOut = () => {
    sessionStorage.removeItem('adyant_staff_auth');
    setAuthed(false);
    setViewMode('public');
  };

  const addDoctor = (e) => {
    e.preventDefault();
    if (!newDoctor.name.trim()) return;
    setDoctors([{ id: `doc-${Date.now()}`, ...newDoctor, available: true }, ...doctors]);
    setNewDoctor(EMPTY_DOCTOR);
  };

  const fonts = <style>{`@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Newsreader:opsz,wght@6..72,400;6..72,600&display=swap');html{scroll-behavior:smooth}body{font-family:Manrope,system-ui,sans-serif}section,footer{scroll-margin-top:90px}@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}`}</style>;

  if (viewMode === 'admin') {
    if (!authed) return <>{fonts}<Login onSuccess={signIn} onBack={() => setViewMode('public')} /></>;

    const q = search.toLowerCase();
    const matches = appointments.filter((a) =>
      a.patientName.toLowerCase().includes(q) || a.id.toLowerCase().includes(q) || a.phone.includes(search));
    const filtered = matches.filter((a) => filter === 'All' || a.status === filter);
    const count = (s) => appointments.filter((a) => a.status === s).length;
    const stats = [
      ['Total bookings', appointments.length, Calendar],
      ['Pending approval', count('Pending'), Clock],
      ['Confirmed OPD', count('Confirmed'), CheckCircle2],
      ['Active doctors', `${doctors.filter((d) => d.available).length}/${doctors.length}`, Stethoscope]
    ];
    const tabs = [['overview', 'Overview', LayoutDashboard], ['appointments', 'Appointments', Calendar], ['doctors', 'Doctors & OPD', Stethoscope]];

    return (
      <div className="flex min-h-screen flex-col bg-[#F3F6FA] text-slate-800 lg:flex-row">
        {fonts}
        <aside className="flex shrink-0 flex-col gap-5 bg-[#0B1F44] p-5 text-white lg:w-64">
          <Logo light />
          <nav className="flex gap-2 overflow-x-auto lg:flex-col">
            {tabs.map(([id, label, Icon]) => (
              <button key={id} onClick={() => setTab(id)} className={`flex shrink-0 items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-semibold ${tab === id ? 'bg-[#1D63DC]' : 'text-slate-300 hover:bg-white/10'}`}>
                <Icon className="h-4 w-4" /> {label}
                {id === 'appointments' && count('Pending') > 0 && <span className="ml-auto rounded-full bg-[#C82333] px-2 text-xs">{count('Pending')}</span>}
              </button>
            ))}
          </nav>
          <div className="flex gap-2 text-sm font-semibold lg:mt-auto lg:flex-col">
            <button onClick={() => setViewMode('public')} className="flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2.5"><ExternalLink className="h-4 w-4" /> Public website</button>
            <button onClick={signOut} className="flex items-center gap-2 rounded-lg px-4 py-2.5 text-rose-200 hover:bg-white/10"><LogOut className="h-4 w-4" /> Sign out</button>
          </div>
        </aside>
        <main className="min-w-0 flex-1 space-y-6 p-4 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className={`${display} text-3xl text-[#0B1F44]`}>Reception desk</h1>
              <p className="text-sm text-slate-500">Deva Road, Chinhat, Lucknow</p>
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="absolute top-3 left-3 h-4 w-4 text-slate-400" />
              <input aria-label="Search appointments" placeholder="Search ID, patient or phone" value={search} onChange={(e) => setSearch(e.target.value)} className={`${field} pl-9`} />
            </div>
          </div>

          {tab === 'overview' && (
            <>
              <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
                {stats.map(([label, value, Icon]) => (
                  <div key={label} className={`${card} p-5`}>
                    <Icon className="mb-3 h-5 w-5 text-[#1D63DC]" />
                    <p className={`${display} text-4xl text-[#0B1F44]`}>{value}</p>
                    <p className="text-xs font-semibold text-slate-500">{label}</p>
                  </div>
                ))}
              </div>
              <div className={`${card} overflow-hidden`}>
                <div className="flex items-center justify-between p-4">
                  <h2 className="font-bold text-[#0B1F44]">Recent appointments</h2>
                  <button onClick={() => setTab('appointments')} className="text-sm font-bold text-[#1D63DC]">Manage all</button>
                </div>
                <Table rows={matches.slice(0, 6)} onStatus={setStatus} />
              </div>
            </>
          )}

          {tab === 'appointments' && (
            <div className={`${card} overflow-hidden`}>
              <div className="flex flex-wrap items-center gap-2 p-4">
                {['All', 'Pending', 'Confirmed', 'Cancelled'].map((s) => (
                  <button key={s} onClick={() => setFilter(s)} className={`rounded-full px-4 py-1.5 text-xs font-bold ${filter === s ? 'bg-[#0B1F44] text-white' : 'bg-slate-100 text-slate-600'}`}>{s}</button>
                ))}
                <span className="ml-auto text-xs text-slate-500">{filtered.length} records</span>
              </div>
              <Table rows={filtered} onStatus={setStatus} whatsapp />
            </div>
          )}

          {tab === 'doctors' && (
            <div className="grid gap-6 xl:grid-cols-3">
              <form onSubmit={addDoctor} className={`${card} h-fit space-y-3 p-5`}>
                <h2 className="flex items-center gap-2 font-bold text-[#0B1F44]"><UserPlus className="h-5 w-5 text-[#1D63DC]" /> Add a doctor</h2>
                {[['name', 'Doctor name'], ['qualification', 'Qualification'], ['timing', 'OPD timing'], ['experience', 'Experience']].map(([key, label]) => (
                  <Field key={key} label={label}>
                    <input required className={field} value={newDoctor[key]} onChange={(e) => setNewDoctor({ ...newDoctor, [key]: e.target.value })} />
                  </Field>
                ))}
                <Field label="Department">
                  <select className={field} value={newDoctor.department} onChange={(e) => setNewDoctor({ ...newDoctor, department: e.target.value })}>
                    {DEPARTMENTS.map((d) => <option key={d.title}>{d.title}</option>)}
                  </select>
                </Field>
                <button type="submit" className={`${primary} w-full`}>Save doctor</button>
              </form>
              <div className="grid h-fit gap-4 sm:grid-cols-2 xl:col-span-2">
                {doctors.map((d) => (
                  <div key={d.id} className={`${card} flex flex-col p-5`}>
                    <h3 className="font-bold text-[#0B1F44]">{d.name}</h3>
                    <p className="text-xs text-slate-500">{d.qualification}</p>
                    <p className="mt-2 text-xs font-semibold text-[#1D63DC]">{d.department}</p>
                    <p className="mt-1 mb-4 text-xs text-slate-600">{d.timing}, {d.experience}</p>
                    <button onClick={() => setDoctors(doctors.map((x) => (x.id === d.id ? { ...x, available: !x.available } : x)))} className={`${ghost} mt-auto`}>
                      {d.available ? 'Mark on leave' : 'Mark available'}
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

  const stats = [['300+', 'Hospital beds'], ['50+', 'Specialist doctors'], ['20+', 'Years of experience'], ['50+', 'Medical & nursing staff']];

  return (
    <div className="min-h-screen bg-white text-slate-700">
      {fonts}
      <div className="bg-[#9E2A2B] px-4 py-2 text-sm text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <span className="font-semibold">24x7 Emergency & Trauma</span>
          <a href={PHONE_LINK} className="inline-flex items-center gap-2 font-extrabold"><Phone className="h-4 w-4" /> {PHONE_LABEL}</a>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
          <a href="#home"><Logo /></a>
          <div className="hidden gap-7 text-sm font-semibold text-[#0B1F44] lg:flex">
            {LINKS.map(([id, label]) => <a key={id} href={`#${id}`} className="hover:text-[#1D63DC]">{label}</a>)}
          </div>
          <div className="hidden gap-2 sm:flex">
            <button onClick={openTrack} className={ghost}>Track status</button>
            <button onClick={() => openBooking()} className={primary}>Book appointment</button>
          </div>
          <button onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu} className="rounded-lg bg-slate-100 p-2 text-[#0B1F44] lg:hidden">
            {menu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
        {menu && (
          <div className="space-y-3 border-t border-slate-100 p-4 lg:hidden">
            {LINKS.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)} className="block font-semibold text-[#0B1F44]">{label}</a>)}
            <div className="grid grid-cols-2 gap-2 sm:hidden">
              <button onClick={openTrack} className={ghost}>Track status</button>
              <button onClick={() => openBooking()} className={primary}>Book</button>
            </div>
          </div>
        )}
      </header>

      <section id="home" className="relative isolate overflow-hidden bg-[#0B1F44] px-4 py-16 text-white lg:py-24">
        <img src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1800&q=80" alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0B1F44] via-[#0B1F44]/90 to-[#0B1F44]/50" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className={`${display} text-4xl leading-[1.05] sm:text-6xl lg:text-7xl`}>Compassionate healthcare and advanced medical excellence</h1>
            <p className="mt-6 max-w-xl text-lg text-blue-100">24x7 emergency care, experienced specialists and modern diagnostics under one roof on Deva Road, Chinhat.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => openBooking()} className={primary}>Book OPD appointment</button>
              <a href="#departments" className={ghost}>Explore departments</a>
            </div>
          </div>
          <div className="rounded-2xl bg-white p-6 text-slate-800 shadow-2xl lg:col-span-5">
            <h2 className={`${display} text-2xl text-[#0B1F44]`}>OPD today</h2>
            <ul className="mt-3 max-h-80 divide-y divide-slate-100 overflow-y-auto">
              {doctors.filter((d) => d.available).map((d) => (
                <li key={d.id} className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <p className="text-sm font-bold text-[#0B1F44]">{d.name}</p>
                    <p className="text-xs text-slate-500">{d.department}</p>
                    <p className="text-xs font-semibold text-emerald-700">{d.timing}</p>
                  </div>
                  <button onClick={() => openBooking(d.department, d.name)} className="rounded-lg bg-blue-50 px-4 py-2 text-xs font-bold text-[#1D63DC] hover:bg-blue-100">Book</button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="border-b border-slate-200 bg-[#F3F6FA] px-4 py-8">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map(([value, label]) => (
            <div key={label}>
              <p className={`${display} text-4xl text-[#0B1F44]`}>{value}</p>
              <p className="text-sm font-medium text-slate-500">{label}</p>
            </div>
          ))}
        </div>
      </div>

      <section id="departments" className="px-4 py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className={heading}>Medical departments</h2>
          <p className="mt-3 text-slate-500">Choose a department to book with a specialist.</p>
          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 md:grid-cols-2 lg:grid-cols-3">
            {DEPARTMENTS.map(({ title, desc, icon: Icon }) => (
              <button key={title} onClick={() => openBooking(title)} className="group flex flex-col items-start bg-white p-7 text-left transition hover:bg-[#0B1F44]">
                <Icon className="h-8 w-8 text-[#9E2A2B] group-hover:text-blue-300" />
                <h3 className={`${display} mt-5 text-2xl text-[#0B1F44] group-hover:text-white`}>{title}</h3>
                <p className="mt-2 mb-5 text-sm leading-relaxed text-slate-500 group-hover:text-blue-100">{desc}</p>
                <span className="mt-auto text-sm font-bold text-[#1D63DC] group-hover:text-blue-300">Book consultation</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="bg-[#F3F6FA] px-4 py-20">
        <div className="mx-auto max-w-7xl space-y-14">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=80" alt="Hospital infrastructure" className="h-96 w-full rounded-2xl object-cover" />
            <div>
              <h2 className={heading}>Welcome to Adyant Institute of Medical Science</h2>
              <p className="mt-5 leading-relaxed">Located near Uptron Chauraha on Deva Road, Chinhat, we combine multi-speciality hospital care with medical training and diagnostics. Our campus features modular operation theatres, intensive care units, in-house pathology and round-the-clock pharmacy support.</p>
              <ul className="mt-6 space-y-4">
                {[[Building2, 'Eco-friendly campus', 'Spacious, hygienic wards and green recovery zones.'], [Award, 'Modern diagnostics', 'Digital X-ray, ultrasound and automated pathology lab.'], [Users, 'Patient-first team', 'Dedicated nurses and specialist doctors on duty.']].map(([Icon, t, d]) => (
                  <li key={t} className="flex gap-4">
                    <Icon className="h-6 w-6 shrink-0 text-[#1D63DC]" />
                    <p className="text-sm"><b className="block text-[#0B1F44]">{t}</b>{d}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="grid overflow-hidden rounded-2xl bg-[#0B1F44] text-white lg:grid-cols-3">
            <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=700&q=80" alt="Dr. Richa Mishra" className="h-80 w-full object-cover object-top" />
            <div className="self-center p-8 lg:col-span-2 lg:p-12">
              <p className={`${display} text-2xl leading-snug sm:text-3xl`}>With over two decades of clinical leadership in Lucknow, Dr. Richa Mishra founded Adyant to bring ethical, affordable and high-precision healthcare to families in Chinhat, Gomti Nagar Extension and surrounding regions.</p>
              <p className="mt-6 font-bold">Dr. Richa Mishra, MBBS, MS</p>
              <p className="text-sm text-blue-200">Founder & Chairperson</p>
            </div>
          </div>
        </div>
      </section>

      <section id="doctors" className="px-4 py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className={heading}>Our senior specialists</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {doctors.map((d) => (
              <article key={d.id} className={`${card} flex flex-col p-6`}>
                <div className="flex items-start justify-between gap-3">
                  <span className={`${display} flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-xl text-[#1D63DC]`}>
                    {d.name.replace('Dr. ', '').split(' ').map((w) => w[0]).join('').slice(0, 2)}
                  </span>
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${d.available ? badge.Confirmed : badge.Cancelled}`}>{d.available ? 'Available today' : 'On leave'}</span>
                </div>
                <h3 className={`${display} mt-4 text-2xl text-[#0B1F44]`}>{d.name}</h3>
                <p className="text-sm font-semibold text-[#1D63DC]">{d.department}</p>
                <p className="mt-1 text-xs text-slate-500">{d.qualification}</p>
                <p className="mt-4 flex items-center gap-2 text-sm"><Clock className="h-4 w-4" /> {d.timing}</p>
                <p className="mt-1 mb-5 flex items-center gap-2 text-sm"><Award className="h-4 w-4" /> {d.experience} experience</p>
                <button disabled={!d.available} onClick={() => openBooking(d.department, d.name)} className={`${primary} mt-auto`}>{d.available ? 'Book appointment' : 'Currently unavailable'}</button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer id="contact" className="bg-[#0B1F44] px-4 pt-16 pb-8 text-slate-300">
        <div className="mx-auto grid max-w-7xl gap-10 border-b border-white/10 pb-10 md:grid-cols-3">
          <div className="space-y-4">
            <Logo light />
            <p className="text-sm">Multi-speciality hospital and medical science institute serving Lucknow with 24x7 emergency care, ICU and diagnostics.</p>
          </div>
          <div className="flex flex-col items-start gap-2 text-sm">
            {LINKS.slice(0, 4).map(([id, label]) => <a key={id} href={`#${id}`} className="hover:text-white">{label}</a>)}
            <button onClick={() => { setViewMode('admin'); window.scrollTo(0, 0); }} className="text-blue-300 hover:underline">Staff login</button>
          </div>
          <div className="space-y-3 text-sm">
            <p className="flex gap-2"><MapPin className="h-4 w-4 shrink-0" /> {ADDRESS}</p>
            <a href={PHONE_LINK} className="flex gap-2 font-bold text-white"><Phone className="h-4 w-4" /> {PHONE_LABEL} (24x7 helpline)</a>
          </div>
        </div>
        <p className="pt-6 text-center text-xs">© 2026 Adyant Institute of Medical Science, Lucknow. All Rights Reserved.</p>
      </footer>

      {modal === 'book' && (
        <Modal title={booked ? 'Appointment requested' : 'Book appointment'} onClose={closeModal}>
          {booked ? (
            <div className="space-y-4 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
              <div className="rounded-xl border border-dashed border-[#1D63DC] bg-blue-50 p-4">
                <p className="text-xs text-slate-500">Your booking ID</p>
                <p className="text-2xl font-extrabold text-[#1D63DC]">{booked.id}</p>
                <p className="text-sm">{booked.doctor}, {booked.date}</p>
              </div>
              <p className="text-sm">Please call {PHONE_LABEL} to confirm your visit.</p>
              <button onClick={closeModal} className={`${primary} w-full`}>Done</button>
            </div>
          ) : (
            <form onSubmit={submitBooking} className="space-y-3">
              <Field label="Patient full name">
                <input required className={field} value={form.patientName} onChange={(e) => setForm({ ...form, patientName: e.target.value })} />
              </Field>
              <Field label="10-digit mobile number">
                <input required type="tel" inputMode="numeric" pattern="[0-9]{10}" maxLength={10} className={field} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </Field>
              <Field label="Department">
                <select className={field} value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value, doctor: availableIn(e.target.value)[0]?.name || '' })}>
                  {DEPARTMENTS.map((d) => <option key={d.title}>{d.title}</option>)}
                </select>
              </Field>
              <Field label="Specialist">
                <select required className={field} value={form.doctor} onChange={(e) => setForm({ ...form, doctor: e.target.value })}>
                  {availableIn(form.department).length === 0 && <option value="">No doctor available</option>}
                  {availableIn(form.department).map((d) => <option key={d.id}>{d.name}</option>)}
                </select>
              </Field>
              <Field label="Preferred date">
                <input required type="date" min={today()} className={field} value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
              </Field>
              {!form.doctor && <p className="text-sm text-rose-700">No doctor is available here. Call {PHONE_LABEL}.</p>}
              <button type="submit" disabled={!form.doctor} className={`${primary} w-full`}>Request appointment</button>
            </form>
          )}
        </Modal>
      )}

      {modal === 'track' && (
        <Modal title="Track your appointment" onClose={closeModal}>
          <form onSubmit={track} className="flex gap-2">
            <input required aria-label="Mobile number or booking ID" placeholder="Mobile number or ADY-2026-101" className={field} value={query} onChange={(e) => { setQuery(e.target.value); setResults(null); }} />
            <button type="submit" className={primary}>Check</button>
          </form>
          {results && (
            <div className="mt-4 space-y-3">
              {results.length === 0 && <p className="text-center text-sm text-slate-500">No appointment found. Enter the full mobile number or booking ID.</p>}
              {results.map((a) => (
                <div key={a.id} className={`${card} flex items-center justify-between gap-3 p-4`}>
                  <div>
                    <p className="text-xs font-bold text-[#1D63DC]">{a.id}</p>
                    <p className="text-sm font-bold text-[#0B1F44]">{a.patientName}</p>
                    <p className="text-xs text-slate-500">{a.doctor}, {a.date}</p>
                  </div>
                  <Status value={a.status} />
                </div>
              ))}
            </div>
          )}
        </Modal>
      )}
    </div>
  );
}
