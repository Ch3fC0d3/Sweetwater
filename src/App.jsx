import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Cpu,
  Stethoscope,
  Rocket,
  ShieldCheck,
  Droplet,
  Feather,
  ThermometerSnowflake,
  Search,
  X,
  FileText,
  Download,
  Eye,
  ArrowLeft,
} from "lucide-react";

/**
 * Sweetwater Helium — One-page site
 *
 * FIX: Removed all stray backslashes/escaped braces that broke JSX (e.g., " and \{) which
 * triggered `Expecting Unicode escape sequence \uXXXX` during TSX parsing.
 * All style objects now use proper `style={{ ... }}` syntax and strings use normal quotes.
 *
 * Notes:
 * - Uses Tailwind utility classes; ensure Tailwind is enabled in your project.
 * - The optional `.animate-ping-slow` keyframes are included at the bottom as a comment.
 */

// ===== BRAND THEME =====
const brand = {
  name: "Sweetwater Helium",
  primary: "#1CA6A6",
  primaryDark: "#0D6B6B",
  accent: "#E6A24D",
  darkBg: "#1B1F24",
  lightBg: "#F6F3EE",
  text: "#DDE3EA",
  muted: "#94A3B8",
};

const documents = [
  {
    slug: "chapter-proposal",
    title: "Navajo Nation Chapters Proposal",
    description: "Complete 26-page proposal covering the project, operating approach, community benefits, and environmental commitments.",
    pages: 26,
    file: "/documents/chapter-proposal.pdf",
    cover: "/documents/covers/chapter-proposal.jpg",
  },
  {
    slug: "chapter-introduction",
    title: "Introduction for Navajo Nation Chapters",
    description: "A concise two-page introduction to Sweetwater Helium, the proposed project areas, and the partnership framework.",
    pages: 2,
    file: "/documents/chapter-introduction.pdf",
    cover: "/documents/covers/chapter-introduction.jpg",
  },
  {
    slug: "investor-proposal",
    title: "Investor Proposal",
    description: "A two-page investor overview of the domestic helium opportunity, strategic advantages, and long-term potential.",
    pages: 2,
    file: "/documents/investor-proposal.pdf",
    cover: "/documents/covers/investor-proposal.jpg",
  },
];

const projectLocations = [
  {
    slug: "chilchinbeto",
    name: "Chilchinbeto",
    well: "Annie Dodge Wauneka #1",
    latitude: 36.678752,
    longitude: -110.084389,
    radiusPixels: 210.021,
    image: "/images/notice-map-chilchinbeto.jpg",
  },
  {
    slug: "dennehotso",
    name: "Dennehotso",
    well: "Manuelito #1",
    latitude: 36.809021,
    longitude: -109.824190,
    radiusPixels: 210.378,
    image: "/images/notice-map-dennehotso.jpg",
  },
  {
    slug: "mexican-water",
    name: "Mexican Water",
    well: "Rudy Shebala #1",
    latitude: 36.876916,
    longitude: -109.596722,
    radiusPixels: 210.564,
    image: "/images/notice-map-mexican-water.jpg",
  },
];

export default function App() {
  if (window.location.pathname.startsWith("/documents")) {
    return <DocumentsPage />;
  }
  return <SweetwaterHeliumPage />;
}

function SweetwaterHeliumPage() {
  const [selectedLocation, setSelectedLocation] = useState(projectLocations[1]);
  const [mapZoom, setMapZoom] = useState(1);
  const heliumProperties = [
    {
      slug: "inert",
      title: "Inert",
      description: "Doesn't react with other elements, and doesn't explode like hydrogen.",
      Icon: ShieldCheck,
    },
    {
      slug: "non-toxic",
      title: "Non-toxic",
      description: "Can be used by humans in a variety of applications.",
      Icon: Droplet,
    },
    {
      slug: "lighter",
      title: "Lighter than air",
      description: "Ability to lift and/or float.",
      Icon: Feather,
    },
    {
      slug: "melting",
      title: "Melting point −272°C",
      description: "Liquid at ultra-cool temps enables superconductivity.",
      Icon: ThermometerSnowflake,
    },
    {
      slug: "molecular",
      title: "Small molecular size",
      description: "Can be used to find the smallest of leaks.",
      Icon: Search,
    },
  ];

  const processSteps = [
    {
      id: "01",
      title: "Identify",
      description: "Locate primary helium accumulations using regional geology and analog wells.",
      phase: "identify",
    },
    {
      id: "02",
      title: "Data",
      description: "Analyze legacy logs, analyze seismic samples to locate most likely zones.",
      phase: "data",
      status: "TUNU is at this phase",
      tags: ["Mexican Water"],
    },
    {
      id: "03",
      title: "Land Withdrawal",
      description: "Advance land withdrawal coordination and approvals with local partners.",
      phase: "leases",
      tags: ["Denihotso", "Chilchinbeto"],
    },
    {
      id: "04",
      title: "Operating Agreements",
      description: "Align operating agreements, project responsibilities, and execution terms before drilling.",
      phase: "agreements",
    },
    {
      id: "05",
      title: "Drill",
      description: "Execute exploratory and appraisal wells to verify deliverability.",
      phase: "drill",
      status: "TOPAZ is at this phase",
    },
    {
      id: "06",
      title: "Produce",
      description: "Build and commission the modular helium processing facility.",
      phase: "produce",
    },
  ];

  const [lightboxImage, setLightboxImage] = useState(null);
  const [activeProperty, setActiveProperty] = useState({ name: "", token: 0 });
  const [newsArticles, setNewsArticles] = useState([]);
  const [newsLoading, setNewsLoading] = useState(true);
  const propertyTimeoutRef = useRef(null);

  const openLightbox = (src, alt) => setLightboxImage({ src, alt });
  const closeLightbox = () => setLightboxImage(null);
  const handleKeyOpen = (event, src, alt) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openLightbox(src, alt);
    }
  };

  const triggerPropertyEffect = (slug) => {
    if (propertyTimeoutRef.current) {
      clearTimeout(propertyTimeoutRef.current);
    }
    const token = Date.now();
    setActiveProperty({ name: slug, token });
    propertyTimeoutRef.current = setTimeout(() => {
      setActiveProperty({ name: "", token: 0 });
    }, 1200);
  };

  const handlePropertyKey = (event, slug) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      triggerPropertyEffect(slug);
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    const nodes = document.querySelectorAll(".reveal");
    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sections = [
      "mission",
      "proposal",
      "locations",
      "facts",
      "uses",
      "technology",
      "geology",
      "process",
      "environment",
      "community",
      "gallery",
      "contact",
    ];
    const sectionEls = sections
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const linkById = new Map();
    document.querySelectorAll('header nav a[href^="#"]').forEach((a) => {
      const id = a.getAttribute("href")?.slice(1);
      if (id) linkById.set(id, a);
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.id;
          const link = linkById.get(id);
          if (!link) return;
          if (entry.isIntersecting) {
            link.setAttribute("data-active", "true");
          } else {
            link.removeAttribute("data-active");
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0.01 }
    );

    sectionEls.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!lightboxImage) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setLightboxImage(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxImage]);

  useEffect(() => {
    fetch("/.netlify/functions/news")
      .then((r) => r.json())
      .then((data) => {
        if (data.articles) {
          setNewsArticles(data.articles.filter((a) => a.title !== "[Removed]"));
        }
      })
      .catch(() => {})
      .finally(() => setNewsLoading(false));
  }, []);

  useEffect(() => {
    return () => {
      if (propertyTimeoutRef.current) {
        clearTimeout(propertyTimeoutRef.current);
      }
    };
  }, []);

  return (
    <div
      className="min-h-screen w-full relative text-slate-100 overflow-x-hidden"
      style={{ background: "#13171C" }}
    >
      {/* Subtle patterned backdrop */}
      <div aria-hidden className="hidden" />

      {/* NAVBAR */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#13171C]/95 backdrop-blur border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 h-16 flex items-center gap-8">
          <div className="flex items-center">
            <img src="/images/logo.png" alt="Sweetwater Helium" className="h-10 w-auto md:h-12" />
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm" style={{ color: "#94A3B8" }}>
            <a href="#mission" className="hover:text-white">
              Mission
            </a>
            <a href="#proposal" className="hover:text-white">
              Overview
            </a>
            <a href="#locations" className="hover:text-white">
              Locations
            </a>
            <a href="#facts" className="hover:text-white">
              Facts
            </a>
            <a href="#uses" className="hover:text-white">
              Uses
            </a>
            <a href="#technology" className="hover:text-white">
              Technology
            </a>
            <a href="#geology" className="hover:text-white">
              Geology
            </a>
            <a href="#process" className="hover:text-white">
              Process
            </a>
            <a href="#environment" className="hover:text-white">
              Environment
            </a>
            <a href="#community" className="hover:text-white">
              Community
            </a>
            <a href="#gallery" className="hover:text-white">
              Gallery
            </a>
            <a href="#news" className="hover:text-white">
              News
            </a>
            <a href="/documents" className="hover:text-white">
              Documents
            </a>
            <a href="#contact" className="hover:text-white">
              Contact
            </a>
          </nav>
          <a
            href="https://sweetwater-helium-market-intelligence.dustyemu.chatgpt.site/"
            className="ml-auto inline-flex shrink-0 items-center rounded-full bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-amber-400"
          >
            Market Intelligence
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="mission" className="relative overflow-hidden pt-4 md:pt-8">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src="/images/arizona.mp4"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-black/55 backdrop-blur-sm" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 pt-12 pb-16">
          <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24">
            <div className="flex-shrink-0">
              <img
                src="/images/logo.png"
                alt="Sweetwater Helium"
                className="w-auto h-[18rem] md:h-[22rem] xl:h-[26rem]"
              />
            </div>
            <div className="max-w-xl space-y-6">
              <p className="text-3xl md:text-4xl leading-snug font-medium" style={{ color: "#DDE3EA" }}>
                Clean, quiet, and sustainable helium production—built around respect for the land, water, and nearby families.
              </p>
              <p className="text-base font-semibold uppercase tracking-[0.18em] text-slate-400">
                Focused on responsible production and long-term stewardship.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#facts"
                  className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3.5 text-white hover:bg-slate-800 transition"
                >
                  Explore the facts <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#community"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-600 px-6 py-3.5 text-slate-100 hover:bg-white/10 transition"
                >
                  Community first
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROPOSAL / OVERVIEW */}
      <section id="proposal" className="bg-[#1E2530] border-y border-white/10 reveal">
        <div className="mx-auto max-w-7xl px-6 py-16 grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Project overview</h2>
            <p className="mt-4 text-slate-300">
              In nearby legacy oil exploration, companies found deep ancient seawater over a mile down—mixed with trapped ancient air. Over geologic time, unique conditions enriched this air with helium. Sweetwater proposes a dedicated helium well to responsibly access this resource, with commitments to local jobs, infrastructure, education, and full site restoration.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#1E2530] p-6 shadow-sm">
            <h3 className="text-lg font-semibold">Immediate community support</h3>
            <ul className="mt-3 list-disc pl-5 text-slate-300 space-y-2">
              <li>Infrastructure funding for wells, irrigation, and essential projects.</li>
              <li>Scholarships and research support focused on water solutions.</li>
              <li>Local hiring with training pathways for technical roles.</li>
              <li>Trust-funded well plugging & full restoration at end of life.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* PROPOSED WELL LOCATIONS */}
      <section id="locations" className="border-y border-white/10 bg-[#13171C] reveal">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400">Project locations</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold tracking-tight">Explore the proposed well sites</h2>
            <p className="mt-4 text-slate-300">
              See the landscape around each proposed injection well. The blue circle extends one-half mile from the well point.
            </p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(260px,0.7fr)]">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#1E2530] shadow-xl">
              <div className="relative aspect-square overflow-hidden bg-slate-800" aria-label={`Satellite map of ${selectedLocation.name} with a half-mile radius around the proposed injection well`} role="img">
                <div
                  className="absolute inset-0 transition-transform duration-200"
                  style={{ transform: `scale(${mapZoom})` }}
                >
                  <img
                    src={selectedLocation.image}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                  />
                  <svg className="absolute inset-0 h-full w-full" viewBox="0 0 768 768" aria-hidden="true">
                    <circle cx="384" cy="384" r={selectedLocation.radiusPixels} fill="#00b2dd" fillOpacity="0.13" stroke="#00b9e5" strokeWidth="4" />
                    <circle cx="384" cy="384" r="7" fill="#123c46" stroke="white" strokeWidth="3" />
                  </svg>
                </div>
                <span className="absolute bottom-4 left-4 rounded-full bg-[#13171C]/85 px-3 py-1.5 text-sm font-semibold text-white backdrop-blur">
                  0.5-mile radius · North ↑
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-4 text-sm text-slate-400">
                <span>Imagery: Esri World Imagery and contributors</span>
                <label className="flex items-center gap-3 text-slate-200">
                  Zoom
                  <input
                    type="range"
                    min="1"
                    max="1.8"
                    step="0.1"
                    value={mapZoom}
                    onChange={(event) => setMapZoom(Number(event.target.value))}
                    aria-label="Zoom the site map"
                    className="w-28 accent-cyan-400"
                  />
                </label>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {projectLocations.map((location) => (
                <button
                  key={location.slug}
                  type="button"
                  onClick={() => { setSelectedLocation(location); setMapZoom(1); }}
                  aria-pressed={selectedLocation.slug === location.slug}
                  className={`rounded-xl border px-5 py-4 text-left transition ${selectedLocation.slug === location.slug ? "border-cyan-400 bg-cyan-950/40" : "border-white/10 bg-[#1E2530] hover:border-cyan-400/50"}`}
                >
                  <strong className="block text-lg text-slate-100">{location.name}</strong>
                  <span className="mt-1 block text-sm text-slate-400">{location.well}</span>
                </button>
              ))}
              <div className="mt-2 rounded-xl border border-white/10 bg-[#1E2530] p-5">
                <p className="font-semibold text-slate-100">{selectedLocation.name} injection well</p>
                <p className="mt-2 text-sm text-slate-300">
                  Proposed location: {selectedLocation.latitude.toFixed(6)}, {selectedLocation.longitude.toFixed(6)}
                </p>
                <a
                  href={`https://www.google.com/maps?q=${selectedLocation.latitude},${selectedLocation.longitude}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block text-sm font-semibold text-cyan-300 hover:text-cyan-200"
                >
                  Open location in Google Maps
                </a>
              </div>
            </div>
          </div>
          <p className="mt-5 max-w-4xl text-sm leading-relaxed text-slate-400">
            Planning visualization based on proposed well coordinates in the August 2026 injection packets. The circles are measured from the well points; they do not show pad, grazing, or property boundaries. Final locations and land interests require confirmation.
          </p>
        </div>
      </section>

      {/* FACTS */}
      <section id="facts" className="relative border-y border-white/10 bg-[#1E2530] reveal">
        <div className="bubble-overlay" aria-hidden />
        <div className="relative z-[1] mx-auto max-w-7xl px-6 py-16 grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-12 items-center">
          <div className="relative flex justify-center">
            <div className="relative h-72 w-72 md:h-80 md:w-80 rounded-full border-4 border-cyan-500/30 bg-gradient-to-br from-cyan-900/30 via-slate-900 to-cyan-800/30 shadow-xl">
              <div className="absolute inset-6 rounded-full border-2 border-cyan-500/30" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-40 w-40 md:h-48 md:w-48 rounded-full bg-slate-900/80 border border-cyan-500/30 flex items-center justify-center text-4xl md:text-5xl font-extrabold text-cyan-300 shadow-inner">
                  He
                </div>
              </div>
              <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 h-6 w-6 rounded-full" style={{ background: brand.accent }} />
              <div className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 h-5 w-5 rounded-full" style={{ background: brand.primary }} />
              <div className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 h-6 w-6 rounded-full" style={{ background: brand.primaryDark }} />
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.18em]" style={{ color: brand.accent }}>
                The properties of helium
              </p>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Unique traits that power its value</h2>
              <p className="text-slate-400 max-w-2xl">
                Helium is best known for being lighter than air, but it actually has many unique qualities that make it important
                for modern technology and industrial applications.
              </p>
            </div>

            <div className="space-y-4">
              {heliumProperties.map(({ slug, title, description, Icon }) => {
                const isActive = activeProperty.name === slug;
                return (
                  <button
                    key={slug}
                    type="button"
                    className={`helium-property flex items-start gap-4 w-full ${isActive ? "is-active" : ""}`}
                    data-effect={slug}
                    onClick={() => triggerPropertyEffect(slug)}
                    onKeyDown={(event) => handlePropertyKey(event, slug)}
                  >
                    <div
                      className="helium-icon h-12 w-12 rounded-full flex items-center justify-center"
                      style={{ background: brand.primary + "1A", color: brand.primaryDark }}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-100 helium-title">{title}</h3>
                      <p className="text-sm text-slate-400">{description}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* USES */}
      <section id="uses" className="bg-[#1E2530] reveal">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Technology powered by helium</h2>
          <div className="mt-6 grid md:grid-cols-3 gap-4">
            <Usecard icon={<Stethoscope className="h-5 w-5" />} title="Medical (MRI)" imageSrc="/images/mri.png" imageAlt="MRI equipment" onImageClick={openLightbox}>
              Cooling superconducting magnets for high-resolution imaging.
            </Usecard>
            <Usecard icon={<Cpu className="h-5 w-5" />} title="Semiconductors" imageSrc="/images/semiconductors.png" imageAlt="Semiconductor wafers" onImageClick={openLightbox}>
              Ultra-clean purge/carrier gas; precision cooling and leak detection in chip fabs.
            </Usecard>
            <Usecard icon={<Rocket className="h-5 w-5" />} title="Aerospace" imageSrc="/images/aerospace.png" imageAlt="Rocket launch" onImageClick={openLightbox}>
              Pressurization, purging, and cryogenic operations in rocketry and spaceflight.
            </Usecard>
          </div>
        </div>
      </section>

      {/* GEOLOGY */}
      <section id="geology" className="bg-[#1E2530] border-y border-white/10 reveal">
        <div className="mx-auto max-w-7xl px-6 py-16 grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">How helium accumulates</h2>
            <ul className="mt-4 space-y-2 text-slate-300">
              <li>Source: Thorium/uranium decay in certain rocks generates helium.</li>
              <li>Release: Heating & fluids liberate helium into water/gas phases.</li>
              <li>Migration: Faults and fractures provide pathways.</li>
              <li>Trap & Seal: Evaporites, clays, shales create tight seals.</li>
              <li>Time: Ancient systems often favor enrichment.</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#1E2530] p-6 shadow-sm">
            <h3 className="text-lg font-semibold">Regional context</h3>
            <p className="mt-2 text-slate-300">
              Nearby legacy wells showed no commercial oil/gas, aligning the area with helium-forward potential consistent with regional production.
            </p>
          </div>
        </div>
      </section>

      {/* ENVIRONMENT */}
      <section id="environment" className="bg-[#1E2530] border-y border-white/10 reveal">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Designed to be clean, quiet, and neighbor-friendly</h2>
          <div className="mt-6 grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-white/10 p-6 bg-[#1E2530]">
              <h3 className="text-lg font-semibold">Safety & environment</h3>
              <ul className="mt-3 list-disc pl-5 text-slate-300 space-y-2">
                <li>Inert, non-toxic, non-flammable gas; no flaring in normal operation.</li>
                <li>Closed-loop process; zero routine chemical waste.</li>
                <li>Continuous monitoring by trained staff.</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 p-6 bg-[#1E2530]">
              <h3 className="text-lg font-semibold">Neighbors & noise</h3>
              <ul className="mt-3 list-disc pl-5 text-slate-300 space-y-2">
                <li>Acoustically insulated enclosures for compressors/purifiers.</li>
                <li>Compact layout to minimize visual and acoustic impact.</li>
                <li>Suitable near existing roads and utilities subject to permitting.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* COMMUNITY (appeal without naming) */}
      <section id="community" className="bg-[#1E2530] reveal">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Community first</h2>
          <div className="mt-6 grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-white/10 p-6 bg-[#1E2530]">
              <h3 className="text-lg font-semibold">What neighbors can expect</h3>
              <ul className="mt-3 list-disc pl-5 text-slate-300 space-y-2">
                <li>Low-profile facilities that blend with the landscape.</li>
                <li>Employment & training with a focus on nearby residents.</li>
                <li>Scholarships and youth programs in science/skills.</li>
                <li>Transparent communication throughout construction and operations.</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 p-6 bg-[#1E2530]">
              <h3 className="text-lg font-semibold">Our commitments</h3>
              <ul className="mt-3 list-disc pl-5 text-slate-300 space-y-2">
                <li>Independent monitoring of air, water, and sound—shared publicly.</li>
                <li>Trust-funded reserves for future well plugging & site restoration.</li>
                <li>Infrastructure funding with community input.</li>
                <li>Respect for cultural sites and community calendars in planning.</li>
              </ul>
            </div>
          </div>
          <div className="mt-6 rounded-2xl border border-white/10 bg-[#1E2530] p-6">
            <h3 className="text-lg font-semibold">Listening & partnership</h3>
            <p className="mt-2 text-slate-300">
              We meet with local leaders, chapters, and families to understand priorities, incorporate feedback, and build long-term value close to home.
            </p>
          </div>
        </div>
      </section>

      {/* TECHNOLOGY WE ARE ADDING */}
      <section id="technology" className="bg-[#1E2530] border-y border-white/10 reveal">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Technology we’re utilizing</h2>
              <p className="mt-4 text-slate-300 leading-relaxed">
                We are advancing a compact, hypersaline treatment train that integrates membrane separation with closed-loop
                reinjection. This design minimizes surface impacts while preserving the quality of local water and soil systems.
                The illustration highlights the three core modular options under evaluation for the Sweetwater Helium site.
              </p>
              <ul className="mt-6 space-y-3 text-slate-300">
                <li className="flex gap-3">
                  <span className="mt-2 h-2.5 w-2.5 rounded-full" style={{ background: brand.accent }} />
                  Modular treatment skids sized for rapid deployment and easy servicing.
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 h-2.5 w-2.5 rounded-full" style={{ background: brand.accent }} />
                  Integrated monitoring for flow, pressure, and chemistry to safeguard aquifers.
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 h-2.5 w-2.5 rounded-full" style={{ background: brand.accent }} />
                  Low-profile layout that fits within the existing pad footprint and supports enclosure options.
                </li>
              </ul>
            </div>
            <figure
              className="rounded-2xl overflow-hidden ring-1 ring-white/10 bg-[#1E2530] cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-slate-400"
              role="button"
              tabIndex={0}
              onClick={() => openLightbox("/images/Top3_Options_Hypersaline_AZ.pptx.gif", "Hypersaline treatment configurations under review for the Sweetwater pad.")}
              onKeyDown={(event) => handleKeyOpen(event, "/images/Top3_Options_Hypersaline_AZ.pptx.gif", "Hypersaline treatment configurations under review for the Sweetwater pad.")}
            >
              <img
                src="/images/Top3_Options_Hypersaline_AZ.pptx.gif"
                alt="Top three hypersaline treatment options for Sweetwater"
                className="w-full h-full object-contain bg-[#1E2530]"
                loading="lazy"
                decoding="async"
              />
              <figcaption className="px-4 py-3 text-sm text-slate-400">Hypersaline treatment configurations under review for the Sweetwater pad.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="bg-[#1E2530] border-y border-white/10 reveal">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Project gallery</h2>
          <p className="mt-2 text-slate-400">Swap these placeholders with your actual images or diagrams.</p>
          <div className="mt-6 grid md:grid-cols-3 gap-4">
            {[
              { src: "/images/plant-enclosed.png", caption: "Low-noise plant enclosure (concept)" },
              { src: "/images/casing-program.png", caption: "Casing program schematic" },
              { src: "/images/area-map.jpg", caption: "Regional area map" },
              { src: "/images/drill-site.png", caption: "Proposed drill site design" },
              { src: "/images/helium-tanks.jpg", caption: "Cryogenic helium storage tanks" },
              { src: "/images/community-meeting.png", caption: "Community partnership meeting" },
              { src: "/images/geology-crosssection.png", caption: "Helium-bearing formation cross-section" },
              { src: "/images/environmental-monitoring.jpg", caption: "Environmental monitoring station" },
              { src: "/images/desert-landscape.jpg", caption: "Surrounding landscape at sunset" },
            ].map((img, index) => (
              <figure
                key={index}
                className="rounded-2xl overflow-hidden ring-1 ring-white/10 bg-[#1E2530] cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-slate-400"
                role="button"
                tabIndex={0}
                onClick={() => openLightbox(img.src, img.caption)}
                onKeyDown={(event) => handleKeyOpen(event, img.src, img.caption)}
              >
                <img src={img.src} alt={img.caption} className="w-full h-56 object-cover" loading="lazy" decoding="async" />
                <figcaption className="px-4 py-3 text-sm text-slate-400">{img.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="bg-[#1E2530] reveal">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">From prospect to production</h2>
            <p className="mt-4 text-slate-300">
              A clear sequence of milestones guides the project from early identification and leasing through drilling, reserves, and production.
            </p>
          </div>
          <div className="process-grid mt-10">
            {processSteps.map((step) => (
              <article key={step.id} className="process-step" data-phase={step.phase}>
                <div className="step-meta">
                  <span className="step-number">{step.id}</span>
                  <span className="step-title">{step.title}</span>
                </div>
                <p className="step-description">{step.description}</p>
                {step.tags && step.tags.length > 0 && (
                  <div className="step-tags" aria-label={`${step.title} phase locations`}>
                    {step.tags.map((tag) => (
                      <span key={tag} className="step-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* NEWS */}
      <section id="news" className="bg-[#13171C] border-y border-white/10 reveal">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-10">In the news</h2>
          {newsLoading ? (
            <div className="text-slate-400">Loading news…</div>
          ) : newsArticles.length === 0 ? (
            <div className="text-slate-400">No articles found.</div>
          ) : (
            <div className="grid lg:grid-cols-[1fr_1fr] gap-6">
              {/* Featured article */}
              {newsArticles[0] && (
                <a
                  href={newsArticles[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl border border-white/10 bg-[#1E2530] p-8 flex flex-col justify-between hover:border-cyan-500/40 transition group"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold" style={{ background: brand.primaryDark, color: brand.primary }}>01</span>
                      <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: brand.primary }}>Featured Story</span>
                    </div>
                    <p className="text-xs text-slate-400 uppercase tracking-widest mb-3">
                      {newsArticles[0].source?.name} &bull; {new Date(newsArticles[0].publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                    </p>
                    <h3 className="text-2xl font-extrabold leading-snug text-slate-100 group-hover:text-cyan-300 transition">{newsArticles[0].title}</h3>
                    {newsArticles[0].description && (
                      <p className="mt-4 text-slate-300 leading-relaxed line-clamp-3">{newsArticles[0].description}</p>
                    )}
                  </div>
                  <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold" style={{ color: brand.primary }}>
                    Read story <ArrowRight className="h-4 w-4" />
                  </div>
                </a>
              )}
              {/* Secondary articles */}
              <div className="flex flex-col gap-4">
                {newsArticles.slice(1, 5).map((article, idx) => (
                  <a
                    key={idx}
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-white/10 bg-[#1E2530] p-5 flex gap-4 hover:border-cyan-500/40 transition group"
                  >
                    <span className="flex-shrink-0 inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold" style={{ background: brand.primaryDark, color: brand.primary }}>
                      {String(idx + 2).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400 uppercase tracking-widest mb-1">
                        {article.source?.name} &bull; {new Date(article.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                      </p>
                      <h3 className="font-bold text-slate-100 leading-snug group-hover:text-cyan-300 transition line-clamp-2">{article.title}</h3>
                      {article.description && (
                        <p className="mt-1 text-sm text-slate-400 line-clamp-2">{article.description}</p>
                      )}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative reveal" style={{ background: "#13171C" }}>
        <div className="mx-auto max-w-7xl px-6 py-16 text-white">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Let’s talk helium</h2>
              <p className="mt-2 text-slate-300 max-w-2xl">
                Ready to collaborate or learn more about our work? Reach out to us anytime.
              </p>
            </div>
            <a
              href="mailto:tom@sweetwaterhelium.com"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3 text-white ring-1 ring-white/30 hover:bg-white/20"
            >
              Contact us <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0F1318]">
        <div className="mx-auto max-w-7xl px-6 py-10 text-sm text-slate-400 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div>© {new Date().getFullYear()} {brand.name}. All rights reserved.</div>
          <div className="flex items-center gap-4">
            <a href="#mission" className="hover:text-white">
              Mission
            </a>
            <a href="#community" className="hover:text-white">
              Community
            </a>
            <a href="/documents" className="hover:text-white">
              Documents
            </a>
          </div>
        </div>
      </footer>
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center px-4"
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-5xl w-full"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white"
            >
              <X className="h-5 w-5" />
              <span className="sr-only">Close image</span>
            </button>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              className="w-full h-auto rounded-xl shadow-2xl"
            />
          </div>
        </div>
      )}
    </div>
  );
}

function DocumentsPage() {
  const slug = window.location.pathname.split("/").filter(Boolean)[1];
  const selected = documents.find((document) => document.slug === slug);

  if (slug && !selected) {
    return (
      <main className="min-h-screen grid place-items-center bg-[#13171C] px-6 text-slate-100">
        <div className="max-w-lg text-center">
          <FileText className="mx-auto h-12 w-12 text-cyan-400" />
          <h1 className="mt-5 text-3xl font-extrabold">Document not found</h1>
          <a href="/documents" className="mt-7 inline-flex items-center gap-2 rounded-full bg-cyan-700 px-5 py-3 font-semibold hover:bg-cyan-600">
            <ArrowLeft className="h-4 w-4" /> View all documents
          </a>
        </div>
      </main>
    );
  }

  if (selected) {
    return (
      <div className="min-h-screen bg-[#13171C] text-slate-100">
        <header className="border-b border-white/10 bg-[#0F1318]">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4">
            <a href="/" aria-label="Sweetwater Helium home">
              <img src="/images/logo.png" alt="Sweetwater Helium" className="h-11 w-auto" />
            </a>
            <div className="flex flex-wrap items-center gap-3">
              <a href="/documents" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold hover:bg-white/10">
                <ArrowLeft className="h-4 w-4" /> All documents
              </a>
              <a href={selected.file} download className="inline-flex items-center gap-2 rounded-full bg-cyan-700 px-4 py-2 text-sm font-semibold hover:bg-cyan-600">
                <Download className="h-4 w-4" /> Download PDF
              </a>
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-7xl px-4 py-7 md:px-6">
          <div className="mb-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-400">Sweetwater Helium document</p>
            <h1 className="mt-2 text-2xl font-extrabold md:text-3xl">{selected.title}</h1>
            <p className="mt-1 text-sm text-slate-400">{selected.pages} pages · Use the PDF controls to move between pages, zoom, or print.</p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-white shadow-2xl">
            <object data={`${selected.file}#view=FitH`} type="application/pdf" className="h-[76vh] min-h-[620px] w-full" aria-label={selected.title}>
              <div className="grid min-h-[620px] place-items-center bg-[#1E2530] p-8 text-center">
                <div>
                  <FileText className="mx-auto h-12 w-12 text-cyan-400" />
                  <p className="mt-4 text-lg font-semibold">Your browser cannot display the reader here.</p>
                  <a href={selected.file} className="mt-5 inline-flex items-center gap-2 rounded-full bg-cyan-700 px-5 py-3 font-semibold">
                    <Eye className="h-4 w-4" /> Open the PDF
                  </a>
                </div>
              </div>
            </object>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#13171C] text-slate-100">
      <header className="border-b border-white/10 bg-[#0F1318]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="/" aria-label="Sweetwater Helium home">
            <img src="/images/logo.png" alt="Sweetwater Helium" className="h-12 w-auto" />
          </a>
          <a href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Main site
          </a>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-400">Resource library</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">Sweetwater Helium documents</h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-300">Select a document to read it online, move through its pages, or download a copy.</p>
        </div>
        <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {documents.map((document) => (
            <article key={document.slug} className="group overflow-hidden rounded-2xl border border-white/10 bg-[#1E2530] shadow-xl transition hover:-translate-y-1 hover:border-cyan-500/40">
              <a href={`/documents/${document.slug}`} className="block aspect-[8.5/11] overflow-hidden bg-slate-100">
                <img src={document.cover} alt={`Cover of ${document.title}`} className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-[1.02]" />
              </a>
              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">{document.pages} pages</p>
                <h2 className="mt-2 text-xl font-bold leading-snug">{document.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{document.description}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={`/documents/${document.slug}`} className="inline-flex items-center gap-2 rounded-full bg-cyan-700 px-4 py-2.5 text-sm font-semibold hover:bg-cyan-600">
                    <Eye className="h-4 w-4" /> Read online
                  </a>
                  <a href={document.file} download className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm font-semibold hover:bg-white/10">
                    <Download className="h-4 w-4" /> Download
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}

// ===== Reusable Components =====
function Infocard({ icon, title, bullets }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#1E2530] p-6">
      <div className="flex items-center gap-3 text-slate-300">
        <div className="grid place-items-center h-10 w-10 rounded-xl" style={{ background: brand.primary + "15", color: brand.primaryDark }}>
          {icon}
        </div>
        <h3 className="text-lg font-semibold text-slate-100">{title}</h3>
      </div>
      <ul className="mt-4 space-y-2 text-slate-300">
        {bullets.map((b, i) => (
          <li key={i} className="flex gap-2">
            <span className="mt-1.5 h-2 w-2 rounded-full" style={{ background: brand.accent }} />
            {b}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Usecard({ icon, title, children, imageSrc, imageAlt, onImageClick }) {
  return (
    <div className="rounded-xl border border-white/10 p-5 bg-[#1E2530] space-y-3">
      {imageSrc && (
        <button
          type="button"
          onClick={() => onImageClick?.(imageSrc, imageAlt ?? title)}
          className="h-32 w-full overflow-hidden rounded-lg ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-slate-400"
        >
          <img src={imageSrc} alt={imageAlt ?? title} className="h-full w-full object-cover cursor-zoom-in" loading="lazy" decoding="async" />
        </button>
      )}
      <div className="flex items-center gap-2 text-slate-100">
        <div className="grid place-items-center h-9 w-9 rounded-lg" style={{ background: brand.primary + "15", color: brand.primaryDark }}>
          {icon}
        </div>
        <h4 className="font-semibold">{title}</h4>
      </div>
      <p className="text-slate-300 text-sm leading-relaxed">{children}</p>
    </div>
  );
}

/* Optional CSS to add if you want the slow ping animation
.animate-ping-slow { animation: ping 2.5s cubic-bezier(0, 0, 0.2, 1) infinite; }
@keyframes ping { 75%, 100% { transform: scale(1.1); opacity: 0; } }
*/
