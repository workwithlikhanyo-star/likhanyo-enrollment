"use client";
import { useState, useEffect, useRef } from "react";

const PROGRAMS = [
  {
    id: "bs-cs",
    name: "BS Computer Science",
    level: "Undergraduate",
    duration: "4 Years",
    slots: 60,
    tuition: "₱42,000",
    description: "Master algorithms, software engineering, and cutting-edge computing technologies.",
    icon: "💻",
    color: "#2B7FCC",
  },
  {
    id: "bs-nursing",
    name: "BS Nursing",
    level: "Undergraduate",
    duration: "4 Years",
    slots: 80,
    tuition: "₱55,000",
    description: "Develop clinical expertise and compassionate care skills for modern healthcare.",
    icon: "🩺",
    color: "#1B4F8A",
  },
  {
    id: "bs-education",
    name: "BS Education",
    level: "Undergraduate",
    duration: "4 Years",
    slots: 50,
    tuition: "₱38,000",
    description: "Shape the next generation with evidence-based teaching methodologies.",
    icon: "📚",
    color: "#0D2A4A",
  },
  {
    id: "bs-business",
    name: "BS Business Administration",
    level: "Undergraduate",
    duration: "4 Years",
    slots: 70,
    tuition: "₱40,000",
    description: "Build leadership and strategic management capabilities for global business.",
    icon: "📊",
    color: "#7AAED4",
  },
  {
    id: "ma-education",
    name: "Master of Arts in Education",
    level: "Graduate",
    duration: "2 Years",
    slots: 30,
    tuition: "₱28,000",
    description: "Advance your teaching practice with research-driven graduate studies.",
    icon: "🎓",
    color: "#1B4F8A",
  },
  {
    id: "mba",
    name: "Master of Business Administration",
    level: "Graduate",
    duration: "2 Years",
    slots: 25,
    tuition: "₱35,000",
    description: "Elevate your management career with our industry-linked MBA program.",
    icon: "🏛️",
    color: "#0D2A4A",
  },
];

const STEPS = ["Personal Info", "Program", "Documents", "Review"];

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return { ref, inView };
}

export default function Home() {
  const [step, setStep] = useState(0);
  const [selectedProgram, setSelectedProgram] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    birthdate: "", address: "", gender: "",
    strand: "", gwa: "", school: "",
    program: "", yearLevel: "",
  });

  const heroSection = useInView(0.1);
  const programSection = useInView(0.1);
  const enrollSection = useInView(0.1);
  const statsSection = useInView(0.1);

  const handleInput = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center wave-bg relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="absolute rounded-full border border-white"
              style={{ width: `${200 + i * 100}px`, height: `${200 + i * 100}px`,
                top: "50%", left: "50%", transform: "translate(-50%,-50%)",
                animation: `float ${3 + i}s ease-in-out infinite`, animationDelay: `${i * 0.5}s` }} />
          ))}
        </div>
        <div className="glass-card rounded-3xl p-12 max-w-md w-full mx-4 text-center animate-fade-up">
          <div className="text-7xl mb-6 animate-float">🎓</div>
          <h2 className="font-display text-3xl font-bold mb-3" style={{ color: "var(--deep-current)" }}>
            Application Submitted!
          </h2>
          <p className="text-lg mb-2" style={{ color: "var(--cerulean-depth)" }}>
            Welcome to Likhanyo,<br />
            <strong>{formData.firstName} {formData.lastName}</strong>
          </p>
          <p className="text-sm mb-8" style={{ color: "var(--soft-horizon)" }}>
            Your enrollment application has been received. We'll send a confirmation to <strong>{formData.email}</strong> within 24–48 hours.
          </p>
          <div className="rounded-2xl p-4 mb-8 text-left" style={{ background: "var(--morning-mist)", border: "1px solid var(--still-water)" }}>
            <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--soft-horizon)" }}>Applied Program</p>
            <p className="font-semibold" style={{ color: "var(--deep-current)" }}>
              {PROGRAMS.find(p => p.id === (formData.program || selectedProgram))?.name || "—"}
            </p>
          </div>
          <button className="btn-primary w-full py-4 rounded-2xl font-semibold text-lg"
            onClick={() => { setSubmitted(false); setStep(0); setFormData({ firstName: "", lastName: "", email: "", phone: "", birthdate: "", address: "", gender: "", strand: "", gwa: "", school: "", program: "", yearLevel: "" }); setSelectedProgram(""); }}>
            <span>Start New Application</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: "var(--morning-mist)" }}>
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-card" style={{ borderRadius: 0, borderLeft: "none", borderRight: "none", borderTop: "none" }}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-lg"
              style={{ background: "linear-gradient(135deg, var(--cerulean-depth), var(--open-water))" }}>L</div>
            <div>
              <span className="font-display font-bold text-xl" style={{ color: "var(--deep-current)" }}>Likhanyo</span>
              <span className="text-xs ml-2 hidden sm:inline" style={{ color: "var(--soft-horizon)" }}>Enrollment Portal</span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {["Programs", "Enrollment", "About"].map(item => (
              <button key={item} className="nav-link text-sm font-medium" style={{ color: "var(--cerulean-depth)" }}
                onClick={() => scrollTo(item.toLowerCase())}>
                {item}
              </button>
            ))}
            <button className="btn-primary px-5 py-2.5 rounded-xl text-sm font-semibold"
              onClick={() => scrollTo("enrollment")}>
              <span>Apply Now</span>
            </button>
          </div>
          <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}>
            <div className="w-5 h-0.5 mb-1.5 transition-all" style={{ background: "var(--deep-current)", transform: menuOpen ? "rotate(45deg) translate(4px, 4px)" : "" }} />
            <div className="w-5 h-0.5 mb-1.5" style={{ background: "var(--deep-current)", opacity: menuOpen ? 0 : 1 }} />
            <div className="w-5 h-0.5 transition-all" style={{ background: "var(--deep-current)", transform: menuOpen ? "rotate(-45deg) translate(4px, -4px)" : "" }} />
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden px-6 pb-4 flex flex-col gap-3">
            {["Programs", "Enrollment", "About"].map(item => (
              <button key={item} className="text-sm font-medium text-left py-2" style={{ color: "var(--cerulean-depth)" }}
                onClick={() => scrollTo(item.toLowerCase())}>
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* HERO */}
      <section id="hero" className="relative min-h-screen flex items-center overflow-hidden wave-bg pt-20">
        <div className="absolute inset-0 overflow-hidden">
          <svg className="wave-divider" viewBox="0 0 1200 120" preserveAspectRatio="none" style={{ bottom: 0, height: "80px" }}>
            <path d="M0,60 C300,120 900,0 1200,60 L1200,120 L0,120 Z" fill="var(--morning-mist)" />
          </svg>
          {[...Array(5)].map((_, i) => (
            <div key={i} className="absolute rounded-full"
              style={{ width: `${300 + i * 150}px`, height: `${300 + i * 150}px`,
                background: `radial-gradient(circle, rgba(43,127,204,0.08) 0%, transparent 70%)`,
                top: `${10 + i * 15}%`, left: `${60 + i * 8}%`,
                animation: `float ${4 + i}s ease-in-out infinite`, animationDelay: `${i * 0.8}s` }} />
          ))}
        </div>
        <div ref={heroSection.ref} className="relative max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6 ${heroSection.inView ? "animate-fade-up" : "opacity-0"}`}
              style={{ background: "rgba(43,127,204,0.2)", color: "var(--morning-mist)", border: "1px solid rgba(122,174,212,0.3)" }}>
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Enrollment Open — SY 2026–2027
            </div>
            <h1 className={`font-display text-5xl md:text-6xl font-bold text-white leading-tight mb-6 ${heroSection.inView ? "animate-fade-up delay-100" : "opacity-0"}`}>
              Write Your<br />
              <span style={{ color: "var(--soft-horizon)" }}>Future</span> with<br />
              Likhanyo
            </h1>
            <p className={`text-lg leading-relaxed mb-8 ${heroSection.inView ? "animate-fade-up delay-200" : "opacity-0"}`}
              style={{ color: "rgba(227,242,252,0.85)" }}>
              Join thousands of students who chose excellence. Likhanyo offers world-class education programs designed to unlock your fullest potential.
            </p>
            <div className={`flex flex-wrap gap-4 ${heroSection.inView ? "animate-fade-up delay-300" : "opacity-0"}`}>
              <button className="btn-primary px-8 py-4 rounded-2xl font-semibold text-lg"
                onClick={() => scrollTo("enrollment")}>
                <span>Begin Enrollment</span>
              </button>
              <button className="px-8 py-4 rounded-2xl font-semibold text-lg transition-all hover:bg-white/10"
                style={{ color: "white", border: "2px solid rgba(255,255,255,0.4)" }}
                onClick={() => scrollTo("programs")}>
                Explore Programs
              </button>
            </div>
          </div>
          <div className={`hidden md:flex justify-center ${heroSection.inView ? "animate-fade-up delay-400" : "opacity-0"}`}>
            <div className="relative w-80 h-80">
              <div className="absolute inset-0 rounded-3xl animate-float" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)" }} />
              <div className="absolute inset-4 rounded-2xl flex items-center justify-center" style={{ background: "rgba(255,255,255,0.05)" }}>
                <div className="text-center text-white">
                  <div className="text-8xl mb-4">🎓</div>
                  <p className="font-display text-2xl font-bold">Class of 2030</p>
                  <p style={{ color: "var(--soft-horizon)" }}>Enrollment Now Open</p>
                </div>
              </div>
              {[{ icon: "📚", label: "200+ Faculty", pos: "-top-4 -left-4" },
                { icon: "🏆", label: "Accredited", pos: "-bottom-4 -right-4" }].map(b => (
                <div key={b.label} className={`absolute glass-card rounded-2xl p-3 flex items-center gap-2 ${b.pos}`}
                  style={{ minWidth: "140px" }}>
                  <span className="text-2xl">{b.icon}</span>
                  <span className="text-sm font-semibold" style={{ color: "var(--deep-current)" }}>{b.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section ref={statsSection.ref} className="py-16" style={{ background: "white" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "15,000+", label: "Enrolled Students", icon: "👨‍🎓" },
              { value: "98%", label: "Graduation Rate", icon: "🏅" },
              { value: "200+", label: "Expert Faculty", icon: "👩‍🏫" },
              { value: "50+", label: "Industry Partners", icon: "🤝" },
            ].map((stat, i) => (
              <div key={i} className={`text-center ${statsSection.inView ? `animate-fade-up delay-${i * 100}` : "opacity-0"}`}>
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="font-display text-3xl font-bold mb-1" style={{ color: "var(--cerulean-depth)" }}>{stat.value}</div>
                <div className="text-sm" style={{ color: "var(--soft-horizon)" }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROGRAMS */}
      <section id="programs" className="py-24" style={{ background: "var(--morning-mist)" }}>
        <div ref={programSection.ref} className="max-w-6xl mx-auto px-6">
          <div className={`text-center mb-16 ${programSection.inView ? "animate-fade-up" : "opacity-0"}`}>
            <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "var(--open-water)" }}>Academic Programs</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-2 mb-4" style={{ color: "var(--deep-current)" }}>
              Choose Your Path
            </h2>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--cerulean-depth)" }}>
              From undergraduate to graduate programs, Likhanyo offers a rich spectrum of disciplines to ignite your ambition.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROGRAMS.map((prog, i) => (
              <div key={prog.id}
                className={`glass-card rounded-2xl p-6 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${programSection.inView ? `animate-fade-up delay-${Math.min(i * 100, 500)}` : "opacity-0"} ${selectedProgram === prog.id ? "ring-2 ring-offset-2" : ""}`}
                style={{} as React.CSSProperties}
                onClick={() => { setSelectedProgram(prog.id); setFormData(p => ({ ...p, program: prog.id })); scrollTo("enrollment"); }}>
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                    style={{ background: `${prog.color}18` }}>
                    {prog.icon}
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full"
                    style={{ background: `${prog.color}15`, color: prog.color }}>
                    {prog.level}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold mb-2" style={{ color: "var(--deep-current)" }}>{prog.name}</h3>
                <p className="text-sm mb-4 leading-relaxed" style={{ color: "var(--cerulean-depth)" }}>{prog.description}</p>
                <div className="flex items-center justify-between text-xs pt-4" style={{ borderTop: "1px solid var(--still-water)", color: "var(--soft-horizon)" }}>
                  <span>⏱ {prog.duration}</span>
                  <span>👥 {prog.slots} slots</span>
                  <span>💳 {prog.tuition}/sem</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ENROLLMENT FORM */}
      <section id="enrollment" className="py-24" style={{ background: "white" }}>
        <div ref={enrollSection.ref} className="max-w-3xl mx-auto px-6">
          <div className={`text-center mb-12 ${enrollSection.inView ? "animate-fade-up" : "opacity-0"}`}>
            <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "var(--open-water)" }}>Get Started</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-2 mb-4" style={{ color: "var(--deep-current)" }}>
              Enrollment Form
            </h2>
            <p style={{ color: "var(--soft-horizon)" }}>Complete the form below to begin your application for SY 2026–2027.</p>
          </div>

          {/* Steps */}
          <div className={`flex items-center justify-center mb-10 gap-0 ${enrollSection.inView ? "animate-fade-up delay-100" : "opacity-0"}`}>
            {STEPS.map((s, i) => (
              <div key={s} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div className={`w-9 h-9 rounded-full border-2 flex items-center justify-center text-sm font-bold transition-all duration-300 ${i < step ? "step-complete" : i === step ? "step-active" : "step-inactive"}`}>
                    {i < step ? "✓" : i + 1}
                  </div>
                  <span className="text-xs mt-1 hidden sm:block font-medium" style={{ color: i === step ? "var(--open-water)" : "var(--still-water)" }}>{s}</span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className="w-12 sm:w-20 h-0.5 mx-1 mb-4 transition-all duration-300"
                    style={{ background: i < step ? "var(--cerulean-depth)" : "var(--still-water)" }} />
                )}
              </div>
            ))}
          </div>

          {/* Form Body */}
          <div className={`glass-card rounded-3xl p-8 ${enrollSection.inView ? "animate-fade-up delay-200" : "opacity-0"}`}>
            {/* Step 0: Personal Info */}
            {step === 0 && (
              <div className="space-y-5">
                <h3 className="font-display text-xl font-bold mb-6" style={{ color: "var(--deep-current)" }}>Personal Information</h3>
                <div className="grid sm:grid-cols-2 gap-5">
                  {[["firstName", "First Name"], ["lastName", "Last Name"]].map(([n, l]) => (
                    <div key={n}>
                      <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--cerulean-depth)" }}>{l} *</label>
                      <input name={n} value={(formData as any)[n]} onChange={handleInput} required
                        className="w-full px-4 py-3 rounded-xl border text-sm transition-all"
                        style={{ border: "1.5px solid var(--still-water)", background: "var(--morning-mist)", color: "var(--deep-current)" }}
                        placeholder={l} />
                    </div>
                  ))}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--cerulean-depth)" }}>Email Address *</label>
                  <input name="email" type="email" value={formData.email} onChange={handleInput}
                    className="w-full px-4 py-3 rounded-xl border text-sm"
                    style={{ border: "1.5px solid var(--still-water)", background: "var(--morning-mist)", color: "var(--deep-current)" }}
                    placeholder="you@email.com" />
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--cerulean-depth)" }}>Phone Number *</label>
                    <input name="phone" type="tel" value={formData.phone} onChange={handleInput}
                      className="w-full px-4 py-3 rounded-xl border text-sm"
                      style={{ border: "1.5px solid var(--still-water)", background: "var(--morning-mist)", color: "var(--deep-current)" }}
                      placeholder="+63 9XX XXX XXXX" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--cerulean-depth)" }}>Date of Birth *</label>
                    <input name="birthdate" type="date" value={formData.birthdate} onChange={handleInput}
                      className="w-full px-4 py-3 rounded-xl border text-sm"
                      style={{ border: "1.5px solid var(--still-water)", background: "var(--morning-mist)", color: "var(--deep-current)" }} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--cerulean-depth)" }}>Gender *</label>
                  <select name="gender" value={formData.gender} onChange={handleInput}
                    className="w-full px-4 py-3 rounded-xl border text-sm"
                    style={{ border: "1.5px solid var(--still-water)", background: "var(--morning-mist)", color: "var(--deep-current)" }}>
                    <option value="">Select gender</option>
                    <option>Male</option><option>Female</option><option>Prefer not to say</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--cerulean-depth)" }}>Home Address</label>
                  <textarea name="address" value={formData.address} onChange={handleInput} rows={2}
                    className="w-full px-4 py-3 rounded-xl border text-sm resize-none"
                    style={{ border: "1.5px solid var(--still-water)", background: "var(--morning-mist)", color: "var(--deep-current)" }}
                    placeholder="Street, Barangay, City, Province" />
                </div>
              </div>
            )}

            {/* Step 1: Program Selection */}
            {step === 1 && (
              <div>
                <h3 className="font-display text-xl font-bold mb-6" style={{ color: "var(--deep-current)" }}>Select Your Program</h3>
                <div className="space-y-3">
                  {PROGRAMS.map(prog => (
                    <div key={prog.id}
                      className={`flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all border-2 ${formData.program === prog.id ? "border-[var(--open-water)] bg-[var(--morning-mist)]" : "border-[var(--still-water)] hover:border-[var(--soft-horizon)]"}`}
                      onClick={() => setFormData(p => ({ ...p, program: prog.id }))}>
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                        style={{ background: `${prog.color}18` }}>{prog.icon}</div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm" style={{ color: "var(--deep-current)" }}>{prog.name}</p>
                        <p className="text-xs" style={{ color: "var(--soft-horizon)" }}>{prog.level} · {prog.duration} · {prog.tuition}/sem</p>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${formData.program === prog.id ? "bg-[var(--open-water)] border-[var(--open-water)]" : "border-[var(--still-water)]"}`}>
                        {formData.program === prog.id && <div className="w-2 h-2 rounded-full bg-white" />}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Academic Background */}
            {step === 2 && (
              <div className="space-y-5">
                <h3 className="font-display text-xl font-bold mb-6" style={{ color: "var(--deep-current)" }}>Academic Background</h3>
                <div>
                  <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--cerulean-depth)" }}>Previous School *</label>
                  <input name="school" value={formData.school} onChange={handleInput}
                    className="w-full px-4 py-3 rounded-xl border text-sm"
                    style={{ border: "1.5px solid var(--still-water)", background: "var(--morning-mist)", color: "var(--deep-current)" }}
                    placeholder="Name of your previous school" />
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--cerulean-depth)" }}>SHS Strand / Track *</label>
                    <select name="strand" value={formData.strand} onChange={handleInput}
                      className="w-full px-4 py-3 rounded-xl border text-sm"
                      style={{ border: "1.5px solid var(--still-water)", background: "var(--morning-mist)", color: "var(--deep-current)" }}>
                      <option value="">Select strand</option>
                      <option>STEM</option><option>ABM</option><option>HUMSS</option>
                      <option>GAS</option><option>TVL</option><option>Arts & Design</option>
                      <option>Sports</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--cerulean-depth)" }}>General Weighted Average *</label>
                    <input name="gwa" type="number" min="75" max="100" step="0.01"
                      value={formData.gwa} onChange={handleInput}
                      className="w-full px-4 py-3 rounded-xl border text-sm"
                      style={{ border: "1.5px solid var(--still-water)", background: "var(--morning-mist)", color: "var(--deep-current)" }}
                      placeholder="e.g. 92.50" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--cerulean-depth)" }}>Year Level Applying For *</label>
                  <select name="yearLevel" value={formData.yearLevel} onChange={handleInput}
                    className="w-full px-4 py-3 rounded-xl border text-sm"
                    style={{ border: "1.5px solid var(--still-water)", background: "var(--morning-mist)", color: "var(--deep-current)" }}>
                    <option value="">Select year level</option>
                    <option>1st Year</option><option>2nd Year (Transferee)</option><option>Graduate Student</option>
                  </select>
                </div>
                <div className="rounded-2xl p-4" style={{ background: "var(--morning-mist)", border: "1px solid var(--still-water)" }}>
                  <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--soft-horizon)" }}>📎 Required Documents</p>
                  <ul className="text-sm space-y-1.5" style={{ color: "var(--cerulean-depth)" }}>
                    {["Form 138 / SHS Report Card", "PSA Birth Certificate", "Good Moral Certificate", "2×2 ID Photos (4 pieces)", "Medical Certificate"].map(doc => (
                      <li key={doc} className="flex items-center gap-2">
                        <span className="w-4 h-4 rounded-full flex items-center justify-center text-xs text-white" style={{ background: "var(--open-water)" }}>✓</span>
                        {doc}
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs mt-3" style={{ color: "var(--soft-horizon)" }}>Bring originals and photocopies on enrollment day.</p>
                </div>
              </div>
            )}

            {/* Step 3: Review */}
            {step === 3 && (
              <div>
                <h3 className="font-display text-xl font-bold mb-6" style={{ color: "var(--deep-current)" }}>Review Your Application</h3>
                <div className="space-y-4">
                  {[
                    { label: "Full Name", value: `${formData.firstName} ${formData.lastName}` },
                    { label: "Email", value: formData.email },
                    { label: "Phone", value: formData.phone },
                    { label: "Date of Birth", value: formData.birthdate },
                    { label: "Gender", value: formData.gender },
                    { label: "Program", value: PROGRAMS.find(p => p.id === formData.program)?.name || "—" },
                    { label: "Year Level", value: formData.yearLevel },
                    { label: "Previous School", value: formData.school },
                    { label: "SHS Strand", value: formData.strand },
                    { label: "GWA", value: formData.gwa },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between py-3 text-sm" style={{ borderBottom: "1px solid var(--still-water)" }}>
                      <span style={{ color: "var(--soft-horizon)" }}>{label}</span>
                      <span className="font-medium text-right" style={{ color: "var(--deep-current)" }}>{value || "—"}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 rounded-2xl text-sm" style={{ background: "rgba(43,127,204,0.08)", border: "1px solid rgba(43,127,204,0.2)", color: "var(--cerulean-depth)" }}>
                  By submitting, I confirm that all information provided is accurate and complete.
                </div>
              </div>
            )}

            {/* Nav Buttons */}
            <div className="flex justify-between mt-8 gap-4">
              {step > 0 ? (
                <button onClick={() => setStep(s => s - 1)}
                  className="px-6 py-3 rounded-xl font-semibold text-sm transition-all hover:bg-gray-50"
                  style={{ border: "1.5px solid var(--still-water)", color: "var(--cerulean-depth)" }}>
                  ← Back
                </button>
              ) : <div />}
              {step < STEPS.length - 1 ? (
                <button onClick={() => setStep(s => s + 1)}
                  className="btn-primary px-8 py-3 rounded-xl font-semibold text-sm">
                  <span>Continue →</span>
                </button>
              ) : (
                <button onClick={handleSubmit}
                  className="btn-primary px-8 py-3 rounded-xl font-semibold text-sm">
                  <span>🎓 Submit Application</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 wave-bg relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "var(--soft-horizon)" }}>About Likhanyo</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mt-2 mb-6">
            Shaped by Excellence,<br />Driven by Purpose
          </h2>
          <p className="text-lg leading-relaxed mb-10" style={{ color: "rgba(227,242,252,0.85)" }}>
            Likhanyo has been a beacon of quality education since 1985. Our name, rooted in the Xhosa word for "light," reflects our mission: to illuminate the path of every student toward a meaningful and impactful life. With CHED-recognized programs, dedicated faculty, and a vibrant campus community, Likhanyo is where futures are built.
          </p>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { icon: "🌟", title: "Quality Accreditation", desc: "CHED Level III Accredited programs across all colleges" },
              { icon: "🌍", title: "Global Network", desc: "Partner institutions in 12 countries for exchange programs" },
              { icon: "💼", title: "Career Placement", desc: "94% employment rate within 6 months of graduation" },
            ].map(f => (
              <div key={f.title} className="glass-card rounded-2xl p-6 text-left">
                <div className="text-3xl mb-3">{f.icon}</div>
                <h4 className="font-display font-bold mb-2" style={{ color: "var(--deep-current)" }}>{f.title}</h4>
                <p className="text-sm" style={{ color: "var(--cerulean-depth)" }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12" style={{ background: "var(--deep-current)" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 pb-8" style={{ borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold"
                  style={{ background: "var(--open-water)" }}>L</div>
                <span className="font-display font-bold text-white text-lg">Likhanyo</span>
              </div>
              <p className="text-sm" style={{ color: "var(--soft-horizon)" }}>
                Illuminating futures through quality education since 1985.
              </p>
            </div>
            <div>
              <p className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Quick Links</p>
              <div className="space-y-2">
                {["Programs", "Enrollment", "About", "Contact"].map(l => (
                  <button key={l} className="block text-sm transition-colors hover:text-white"
                    style={{ color: "var(--soft-horizon)" }}
                    onClick={() => scrollTo(l.toLowerCase())}>
                    {l}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Contact Us</p>
              <div className="space-y-2 text-sm" style={{ color: "var(--soft-horizon)" }}>
                <p>📍 123 Likhanyo Drive, Manila, Philippines</p>
                <p>📞 (02) 8XXX-XXXX</p>
                <p>✉️ admissions@likhanyo.edu.ph</p>
              </div>
            </div>
          </div>
          <div className="pt-8 text-center text-xs" style={{ color: "var(--soft-horizon)" }}>
            © 2026 Likhanyo College. All rights reserved. | Privacy Policy | Terms of Use
          </div>
        </div>
      </footer>
    </div>
  );
}
