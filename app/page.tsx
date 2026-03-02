"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";

/* ────────────────────────────────────────────────────────────────────────────
   ASSURED PLUMBING SERVICES — Spec Website
   Arc 3: The Process Arc — calm, methodical, professional
   Colors: #1E5F8C (primary blue) + #27AE60 (accent green)
   Signature: Credentials Card
   ──────────────────────────────────────────────────────────────────────────── */

const PHONE = "(732) 508-0533";
const PHONE_HREF = "tel:+17325080533";

/* ─── Intersection Observer Hook ──────────────────────────────────────────── */
function useFadeUp() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const fadeElements = el.querySelectorAll(".fade-up");

    // Add fade-hidden to elements not yet in viewport
    fadeElements.forEach((elem) => {
      elem.classList.add("fade-hidden");
    });

    // Small delay to let the browser paint the hidden state before observing
    requestAnimationFrame(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
      );

      fadeElements.forEach((elem) => observer.observe(elem));

      // Cleanup
      return () => observer.disconnect();
    });
  }, []);

  return ref;
}

/* ─── SVG Icons ───────────────────────────────────────────────────────────── */
const PhoneIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

const MenuIcon = () => (
  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const CloseIcon = () => (
  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const ShieldCheckIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
  </svg>
);

const CheckCircleIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const StarIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const ChevronDownIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);

/* Service icons */
const WaterHeaterIcon = () => (
  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1A3.75 3.75 0 0012 18z" />
  </svg>
);

const DrainIcon = () => (
  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
  </svg>
);

const PipeIcon = () => (
  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l-5.25-3.03a1.5 1.5 0 010-2.6l5.25-3.03a1.5 1.5 0 011.5 0l5.25 3.03a1.5 1.5 0 010 2.6l-5.25 3.03a1.5 1.5 0 01-1.5 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M5.07 14.29l5.25 3.03a1.5 1.5 0 001.5 0l5.25-3.03" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M5.07 17.29l5.25 3.03a1.5 1.5 0 001.5 0l5.25-3.03" />
  </svg>
);

const BathroomIcon = () => (
  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 0h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
  </svg>
);

const SewerIcon = () => (
  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
  </svg>
);

const LeakIcon = () => (
  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
  </svg>
);

const FixtureIcon = () => (
  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l-5.25-3.03a1.5 1.5 0 010-2.6l5.25-3.03a1.5 1.5 0 011.5 0l5.25 3.03a1.5 1.5 0 010 2.6l-5.25 3.03a1.5 1.5 0 01-1.5 0z" />
  </svg>
);

const EmergencyIcon = () => (
  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
  </svg>
);

const MapPinIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 0115 0z" />
  </svg>
);

const ClockIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const MailIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
  </svg>
);

/* ─── Data ────────────────────────────────────────────────────────────────── */
const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Our Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Areas", href: "#areas" },
];

const CREDENTIALS = [
  { icon: "shield", label: "NJ Licensed Plumber", detail: "State of New Jersey" },
  { icon: "check", label: "Fully Insured", detail: "Liability & Workers Comp" },
  { icon: "check", label: "Bonded", detail: "For Your Protection" },
  { icon: "star", label: "5.0 Star Rating", detail: "110+ Google Reviews" },
  { icon: "check", label: "15+ Years Experience", detail: "Trusted Since 2009" },
  { icon: "shield", label: "Satisfaction Guaranteed", detail: "100% or Money Back" },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Call Us",
    description: "Reach out by phone or schedule online. We respond within minutes, not hours.",
  },
  {
    step: "02",
    title: "Free Assessment",
    description: "We diagnose the issue, explain your options clearly, and provide an upfront price.",
  },
  {
    step: "03",
    title: "Expert Service",
    description: "Our licensed plumbers complete the work efficiently with premium parts and materials.",
  },
  {
    step: "04",
    title: "Guaranteed Results",
    description: "Every job backed by our satisfaction guarantee. We clean up and ensure everything is perfect.",
  },
];

const SERVICES = [
  {
    icon: <WaterHeaterIcon />,
    title: "Water Heaters",
    description: "Installation, repair, and replacement of tank and tankless water heaters. Fast, reliable hot water solutions.",
  },
  {
    icon: <DrainIcon />,
    title: "Drain Cleaning",
    description: "Professional drain clearing using advanced equipment. Stubborn clogs removed with zero damage to your pipes.",
  },
  {
    icon: <PipeIcon />,
    title: "Pipe Repair",
    description: "From minor leaks to full repiping. We repair and replace copper, PVC, and all pipe materials.",
  },
  {
    icon: <BathroomIcon />,
    title: "Bathroom Remodeling",
    description: "Complete bathroom plumbing for remodels. Fixture relocation, new installations, and upgrades.",
  },
  {
    icon: <SewerIcon />,
    title: "Sewer Lines",
    description: "Sewer line inspection, repair, and replacement. Camera inspection to diagnose issues accurately.",
  },
  {
    icon: <LeakIcon />,
    title: "Leak Detection",
    description: "Advanced leak detection to find hidden water damage before it gets worse. Non-invasive methods.",
  },
  {
    icon: <FixtureIcon />,
    title: "Fixture Installation",
    description: "Faucets, toilets, sinks, garbage disposals — expert installation of all plumbing fixtures.",
  },
  {
    icon: <EmergencyIcon />,
    title: "Emergency Service",
    description: "Plumbing emergencies don't wait. Call us for urgent repairs when you need help fast.",
  },
];

const TESTIMONIALS = [
  {
    name: "Jennifer M.",
    location: "Tinton Falls, NJ",
    text: "Steven is the most honest and trustworthy plumber we've ever worked with. He's reliable, fair-priced, and always goes above and beyond. Highly recommended!",
    rating: 5,
  },
  {
    name: "Robert K.",
    location: "Ocean, NJ",
    text: "Called in the morning, Steven was here by the afternoon. Fixed our water heater quickly and explained everything clearly. No surprises on the bill. Will use again!",
    rating: 5,
  },
  {
    name: "Maria S.",
    location: "Lakewood, NJ",
    text: "We've used Assured Plumbing for sinks, toilets, faucets, installations, repairs, and more. Steven always calls back within minutes and arrives on time. Best plumber in the area.",
    rating: 5,
  },
  {
    name: "David T.",
    location: "Eatontown, NJ",
    text: "Professional, clean, and extremely knowledgeable. Steven found and fixed a leak that two other plumbers missed. Fair pricing and outstanding work quality.",
    rating: 5,
  },
  {
    name: "Susan L.",
    location: "Rumson, NJ",
    text: "From start to finish, the experience was excellent. Steven assessed the issue, gave us a clear quote, and completed the job perfectly. Our go-to plumber from now on.",
    rating: 5,
  },
  {
    name: "Anthony P.",
    location: "Long Branch, NJ",
    text: "Had a bathroom remodel and Steven handled all the plumbing. On time, on budget, and the quality of work was exceptional. Couldn't be happier!",
    rating: 5,
  },
];

const SERVICE_AREAS = [
  "Ocean", "Tinton Falls", "Lakewood", "Eatontown", "Long Branch",
  "Rumson", "Red Bank", "Asbury Park", "Toms River", "Brick",
  "Howell", "Freehold", "Middletown", "Holmdel", "Marlboro",
  "Wall Township", "Neptune", "Deal", "Colts Neck", "Manasquan",
];

/* ─── MAIN COMPONENT ──────────────────────────────────────────────────────── */
export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const containerRef = useFadeUp();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = useCallback((href: string) => {
    setMobileMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen bg-white">
      {/* ─── NAV (Dark Solid) ────────────────────────────────────────────── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-[#133D5A] shadow-lg" : "bg-[#1E5F8C]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <a href="#" className="flex-shrink-0">
              <Image
                src="/logo-transparent.png"
                alt="Assured Plumbing Services"
                width={200}
                height={48}
                className="h-9 lg:h-11 w-auto brightness-0 invert"
                priority
              />
            </a>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="text-white/90 hover:text-white text-sm font-medium transition-colors"
                >
                  {link.label}
                </button>
              ))}
              <a
                href={PHONE_HREF}
                className="flex items-center gap-2 bg-accent hover:bg-accent-light text-white px-5 py-2.5 rounded-lg font-semibold text-sm transition-colors"
              >
                <PhoneIcon className="w-4 h-4" />
                {PHONE}
              </a>
            </div>

            {/* Mobile: Phone + Hamburger */}
            <div className="flex lg:hidden items-center gap-3">
              <a
                href={PHONE_HREF}
                className="flex items-center gap-1.5 bg-accent hover:bg-accent-light text-white px-3 py-2 rounded-lg text-sm font-semibold transition-colors"
              >
                <PhoneIcon className="w-4 h-4" />
                <span className="hidden sm:inline">Call Now</span>
              </a>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-white p-1"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden mobile-menu-enter ${mobileMenuOpen ? "open" : ""}`}
        >
          <div className="bg-[#133D5A] border-t border-white/10 px-4 py-3 space-y-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="block w-full text-left text-white/90 hover:text-white hover:bg-white/10 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* ─── HERO SPLIT ──────────────────────────────────────────────────── */}
      <section className="pt-16 lg:pt-20 bg-gradient-to-br from-[#F0F7FA] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Left: Content */}
            <div className="fade-up">
              <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
                <ShieldCheckIcon className="w-4 h-4" />
                Licensed &amp; Insured NJ Plumber
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1A2A3A] leading-tight mb-6">
                Assured Quality,{" "}
                <span className="text-primary">Every Time</span>
              </h1>
              <p className="text-lg sm:text-xl text-[#4A6070] leading-relaxed mb-8 max-w-lg">
                Professional plumbing services you can count on. From routine
                repairs to complete installations — done right, guaranteed.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-light text-white px-8 py-4 rounded-xl font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5"
                >
                  <PhoneIcon className="w-5 h-5" />
                  Schedule Service
                </a>
                <button
                  onClick={() => scrollTo("#process")}
                  className="inline-flex items-center justify-center gap-2 border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 rounded-xl font-bold text-lg transition-all"
                >
                  Our Process
                  <ChevronDownIcon />
                </button>
              </div>
              {/* Trust micro-badges */}
              <div className="flex flex-wrap items-center gap-4 mt-8 pt-8 border-t border-gray-200">
                <div className="flex items-center gap-1.5 text-sm text-[#4A6070]">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon key={i} className="w-4 h-4" />
                    ))}
                  </div>
                  <span className="font-semibold text-[#1A2A3A]">5.0</span>
                  <span>/ 110+ Reviews</span>
                </div>
                <div className="w-px h-4 bg-gray-300 hidden sm:block" />
                <div className="flex items-center gap-1.5 text-sm text-[#4A6070]">
                  <CheckCircleIcon className="w-4 h-4 text-accent" />
                  15+ Years Serving NJ
                </div>
              </div>
            </div>

            {/* Right: Hero Image */}
            <div className="fade-up fade-up-delay-2 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/hero-image.png"
                  alt="Licensed plumber performing professional repair work"
                  width={800}
                  height={800}
                  className="w-full h-auto object-cover"
                  priority
                />
                {/* Floating badge */}
                <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                      <ShieldCheckIcon className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="text-xs text-[#4A6070]">Backed by</p>
                      <p className="text-sm font-bold text-[#1A2A3A]">
                        110+ 5-Star Reviews
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CREDENTIALS CARD (SIGNATURE ELEMENT) ────────────────────────── */}
      <section id="credentials" className="bg-[#F0F7FA] py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="fade-up text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1A2A3A] mb-3">
              Why Homeowners Trust Us
            </h2>
            <p className="text-[#4A6070] text-lg">
              Licensed, insured, and committed to excellence on every job
            </p>
          </div>
          <div className="fade-up fade-up-delay-1">
            <div className="bg-white rounded-2xl shadow-xl border border-primary/10 overflow-hidden">
              {/* Card header */}
              <div className="bg-gradient-to-r from-primary to-primary-light px-6 sm:px-8 py-5 flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <ShieldCheckIcon className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg sm:text-xl">
                    Verified Credentials
                  </h3>
                  <p className="text-white/80 text-sm">
                    Assured Plumbing Services — Ocean, NJ
                  </p>
                </div>
              </div>
              {/* Credentials grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0">
                {CREDENTIALS.map((cred, i) => (
                  <div
                    key={i}
                    className={`flex items-start gap-4 px-6 sm:px-8 py-5 ${
                      i < CREDENTIALS.length - (CREDENTIALS.length % 3 === 0 ? 3 : CREDENTIALS.length % 3)
                        ? "border-b border-gray-100"
                        : ""
                    } ${i % 3 !== 2 ? "lg:border-r lg:border-gray-100" : ""} ${
                      i % 2 !== 1 ? "sm:border-r sm:border-gray-100 lg:border-r-0" : ""
                    } ${i % 3 !== 2 ? "lg:border-r lg:border-gray-100" : ""}`}
                  >
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center mt-0.5">
                      {cred.icon === "shield" ? (
                        <ShieldCheckIcon className="w-5 h-5 text-accent" />
                      ) : cred.icon === "star" ? (
                        <StarIcon className="w-5 h-5 text-yellow-500" />
                      ) : (
                        <CheckCircleIcon className="w-5 h-5 text-accent" />
                      )}
                    </div>
                    <div>
                      <p className="font-bold text-[#1A2A3A] text-sm sm:text-base">
                        {cred.label}
                      </p>
                      <p className="text-[#4A6070] text-xs sm:text-sm">
                        {cred.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── PROCESS TIMELINE ────────────────────────────────────────────── */}
      <section id="process" className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="fade-up text-center mb-14">
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">
              How It Works
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1A2A3A] mb-3">
              Our Simple 4-Step Process
            </h2>
            <p className="text-[#4A6070] text-lg max-w-2xl mx-auto">
              No surprises, no hidden fees. Just clear communication and quality
              work from start to finish.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((step, i) => (
              <div
                key={i}
                className={`fade-up fade-up-delay-${i + 1} relative`}
              >
                {/* Connector line (desktop) */}
                {i < PROCESS_STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[calc(50%+40px)] right-[-40px] h-0.5 bg-gradient-to-r from-primary/30 to-primary/10" />
                )}
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-2xl text-white font-bold text-xl mb-5 shadow-lg shadow-primary/20">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-bold text-[#1A2A3A] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-[#4A6070] text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SERVICES GRID ───────────────────────────────────────────────── */}
      <section id="services" className="bg-[#F0F7FA] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="fade-up text-center mb-14">
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">
              What We Do
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1A2A3A] mb-3">
              Professional Plumbing Services
            </h2>
            <p className="text-[#4A6070] text-lg max-w-2xl mx-auto">
              From routine maintenance to complex installations, our licensed
              team handles it all with precision and care.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service, i) => (
              <div
                key={i}
                className={`fade-up fade-up-delay-${(i % 4) + 1} group bg-white rounded-xl p-6 shadow-sm hover:shadow-lg border border-gray-100 hover:border-primary/20 transition-all duration-300 hover:-translate-y-1`}
              >
                <div className="w-14 h-14 bg-primary/10 group-hover:bg-primary rounded-xl flex items-center justify-center text-primary group-hover:text-white mb-4 transition-colors duration-300">
                  {service.icon}
                </div>
                <h3 className="text-lg font-bold text-[#1A2A3A] mb-2">
                  {service.title}
                </h3>
                <p className="text-[#4A6070] text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── ABOUT SPLIT ─────────────────────────────────────────────────── */}
      <section id="about" className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Image */}
            <div className="fade-up relative order-2 lg:order-1">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="/about-image.png"
                  alt="Steven Barbiero - Owner of Assured Plumbing Services"
                  width={800}
                  height={533}
                  className="w-full h-auto object-cover"
                />
              </div>
              {/* Experience badge */}
              <div className="absolute -bottom-4 -right-4 sm:bottom-6 sm:right-6 bg-primary text-white rounded-xl px-5 py-4 shadow-lg">
                <p className="text-3xl font-bold">15+</p>
                <p className="text-sm text-white/80">Years Serving NJ</p>
              </div>
            </div>

            {/* Content */}
            <div className="fade-up fade-up-delay-2 order-1 lg:order-2">
              <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">
                About Us
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1A2A3A] mb-6">
                Meet Steven Barbiero
              </h2>
              <p className="text-[#4A6070] text-lg leading-relaxed mb-4">
                With over 15 years of experience in residential and commercial
                plumbing, Steven Barbiero founded Assured Plumbing Services with
                one mission: deliver honest, reliable plumbing work at fair
                prices.
              </p>
              <p className="text-[#4A6070] text-lg leading-relaxed mb-6">
                Based in Ocean, NJ, we treat every home like our own. That means
                showing up on time, communicating clearly, using quality
                materials, and cleaning up when we&apos;re done. No shortcuts,
                no surprises — just assured quality, every time.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Jobs Completed", value: "2,000+" },
                  { label: "Google Rating", value: "5.0 Stars" },
                  { label: "Response Time", value: "< 30 Min" },
                  { label: "Satisfaction", value: "100%" },
                ].map((stat, i) => (
                  <div
                    key={i}
                    className="bg-[#F0F7FA] rounded-xl px-4 py-3 text-center"
                  >
                    <p className="text-2xl font-bold text-primary">
                      {stat.value}
                    </p>
                    <p className="text-xs text-[#4A6070] font-medium">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ────────────────────────────────────────────────── */}
      <section id="reviews" className="bg-[#F0F7FA] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="fade-up text-center mb-14">
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">
              Testimonials
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1A2A3A] mb-3">
              What Our Customers Say
            </h2>
            <p className="text-[#4A6070] text-lg">
              110+ five-star reviews from homeowners across Monmouth &amp; Ocean
              County
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((review, i) => (
              <div
                key={i}
                className={`fade-up fade-up-delay-${(i % 3) + 1} bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow`}
              >
                {/* Stars */}
                <div className="flex gap-0.5 text-yellow-400 mb-4">
                  {[...Array(review.rating)].map((_, j) => (
                    <StarIcon key={j} className="w-5 h-5" />
                  ))}
                </div>
                <p className="text-[#1A2A3A] leading-relaxed mb-4 text-sm">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-primary font-bold text-sm">
                      {review.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-[#1A2A3A] text-sm">
                      {review.name}
                    </p>
                    <p className="text-[#4A6070] text-xs">{review.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SERVICE AREAS ───────────────────────────────────────────────── */}
      <section id="areas" className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="fade-up text-center mb-10">
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">
              Coverage Area
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1A2A3A] mb-3">
              Serving Monmouth &amp; Ocean County
            </h2>
            <p className="text-[#4A6070] text-lg max-w-2xl mx-auto">
              Based in Ocean, NJ — proudly serving communities throughout
              Monmouth and Ocean County with reliable plumbing services.
            </p>
          </div>

          <div className="fade-up fade-up-delay-1 flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {SERVICE_AREAS.map((area, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1.5 bg-[#F0F7FA] hover:bg-primary hover:text-white text-[#1A2A3A] px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-default"
              >
                <MapPinIcon className="w-3.5 h-3.5" />
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA SECTION ─────────────────────────────────────────────────── */}
      <section className="bg-gradient-to-br from-primary to-[#164A6D] py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="fade-up">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-full mb-6">
              <PhoneIcon className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready for Reliable Plumbing?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
              Schedule your free assessment today. No obligation, no hidden fees
              — just honest, professional plumbing service you can count on.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-2 bg-accent hover:bg-accent-light text-white px-8 py-4 rounded-xl font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 w-full sm:w-auto justify-center"
              >
                <PhoneIcon className="w-5 h-5" />
                {PHONE}
              </a>
              <p className="text-white/60 text-sm">
                Mon – Fri: 8:00 AM – 4:00 PM
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ──────────────────────────────────────────────────────── */}
      <footer className="bg-[#0F2D42] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand */}
            <div className="lg:col-span-1">
              <Image
                src="/logo-transparent.png"
                alt="Assured Plumbing Services"
                width={180}
                height={44}
                className="h-9 w-auto brightness-0 invert mb-4"
              />
              <p className="text-white/60 text-sm leading-relaxed mb-4">
                Licensed NJ plumber serving Ocean, Monmouth &amp; Ocean County.
                Honest, reliable service since 2009.
              </p>
              <div className="flex items-center gap-1 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} className="w-4 h-4" />
                ))}
                <span className="text-white/60 text-sm ml-2">
                  5.0 / 110+ Reviews
                </span>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold text-sm uppercase tracking-wider mb-4 text-white/80">
                Quick Links
              </h4>
              <div className="space-y-2.5">
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.href}
                    onClick={() => scrollTo(link.href)}
                    className="block text-white/60 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-bold text-sm uppercase tracking-wider mb-4 text-white/80">
                Services
              </h4>
              <div className="space-y-2.5">
                {SERVICES.slice(0, 6).map((service, i) => (
                  <p key={i} className="text-white/60 text-sm">
                    {service.title}
                  </p>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-bold text-sm uppercase tracking-wider mb-4 text-white/80">
                Contact
              </h4>
              <div className="space-y-3">
                <a
                  href={PHONE_HREF}
                  className="flex items-center gap-2 text-white/60 hover:text-white text-sm transition-colors"
                >
                  <PhoneIcon className="w-4 h-4 flex-shrink-0" />
                  {PHONE}
                </a>
                <div className="flex items-center gap-2 text-white/60 text-sm">
                  <MapPinIcon className="w-4 h-4 flex-shrink-0" />
                  <span>3 Pine Lane, Ocean, NJ 07712</span>
                </div>
                <div className="flex items-center gap-2 text-white/60 text-sm">
                  <ClockIcon className="w-4 h-4 flex-shrink-0" />
                  <span>Mon – Fri: 8:00 AM – 4:00 PM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-xs">
              &copy; {new Date().getFullYear()} Assured Plumbing Services. All
              rights reserved.
            </p>
            <p className="text-white/40 text-xs">
              Serving Ocean, Monmouth &amp; Ocean County, NJ
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
