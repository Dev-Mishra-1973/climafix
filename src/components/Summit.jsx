import React from "react";
import summitBanner from "../assets/summitbanner.jpeg";

import attendStartups from "../assets/img1.jpeg";
import attendInvestors from "../assets/img2.png";
import attendExperts from "../assets/img3.jpeg";
import attendAI from "../assets/img4.png";

import agendaPdf from "../assets/CFXaug20.pdf";

const IconCalendar = ({ className = "h-7 w-7" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    stroke="currentColor"
    strokeWidth="1.8"
    aria-hidden="true"
  >
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
    <rect x="7" y="14" width="3" height="3" />
    <rect x="12" y="14" width="3" height="3" />
    <rect x="17" y="14" width="3" height="3" />
  </svg>
);

const IconMapPin = ({ className = "h-7 w-7" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    stroke="currentColor"
    strokeWidth="1.8"
    aria-hidden="true"
  >
    <path d="M12 22s8-6.5 8-12a8 8 0 0 0-16 0c0 5.5 8 12 8 12z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const IconFood = ({ className = "h-7 w-7" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    stroke="currentColor"
    strokeWidth="1.8"
    aria-hidden="true"
  >
    <path d="M4 3v9a4 4 0 0 0 8 0V3" />
    <path d="M12 7H4" />
    <path d="M16 3v18" />
    <path d="M21 8h-5" />
  </svg>
);

const IconDoc = ({ className = "h-7 w-7" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    stroke="currentColor"
    strokeWidth="1.8"
    aria-hidden="true"
  >
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <path d="M14 2v6h6" />
    <line x1="8" y1="13" x2="16" y2="13" />
    <line x1="8" y1="17" x2="16" y2="17" />
  </svg>
);

const IconList = ({ className = "h-7 w-7" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    stroke="currentColor"
    strokeWidth="1.8"
    aria-hidden="true"
  >
    <line x1="8" y1="6" x2="21" y2="6" />
    <line x1="8" y1="12" x2="21" y2="12" />
    <line x1="8" y1="18" x2="21" y2="18" />
    <circle cx="4" cy="6" r="1.5" />
    <circle cx="4" cy="12" r="1.5" />
    <circle cx="4" cy="18" r="1.5" />
  </svg>
);

const programPartners = [
  "SCALE (Spectrum Impact + CHEMTECH)",
  "Technip Energies",
  "Natur Tec",
  "Orbi2aNext",
  "Yantra Harvest",
  "IN44",
  "HDFC Bank Parivarthan",
];

const supportPartners = [
  "ITEL (Immersive Technology Entrepreneurship Labs)",
  "DPurpose Foundation",
  "Startup Singam",
  "IITM Research Park",
];

const agenda = [
  {
    day: "Day 1",
    date: "Sep 11, 2025",
    core: [
      "First half - Bio-solutions",
      "Second half - Energy efficiency + Digital/IT",
    ],
    sessions: [
      "Keynote",
      "Startup stories",
      "Expert talks",
      "Industry Investor Insights",
      "Startup pitches",
      "Special Mentions",
      "Networking Dinner (7-9 pm)",
    ],
  },
  {
    day: "Day 2",
    date: "Sep 12, 2025",
    core: ["First half - Deep tech", "Second half - Translational research"],
    sessions: [
      "Startup stories",
      "Expert talks",
      "Industry Investor Insights",
      "Startup pitches",
      "Special Mentions",
      "Panel discussion",
    ],
  },
];

const attendData = [
  {
    title: "Meet 400+ Startups",
    img: attendStartups,
    points: [
      "30 Curated Startup Pitches",
      "Pan-India Startups",
      "Across Climate Tech Domains",
      "Across Stages of Development",
    ],
    cta: { text: "Click to Know More", href: "#summit" },
  },
  {
    title: "Interact With 150+ Investors",
    img: attendInvestors,
    points: [
      "Angel to Series A & Private Equity",
      "25+ Family Offices",
      "50+ Corporate Venture Arms",
    ],
    cta: { text: "Click to Know More", href: "#summit" },
  },
  {
    title: "Gain Insights from Experts",
    img: attendExperts,
    points: [
      "Successful Startup Stories",
      "Innovation Trends from Investors",
      "Industry Implementations",
    ],
    cta: { text: "Click to Know More", href: "#summit" },
  },
  {
    title: "AI 4 Climate Action",
    img: attendAI,
    points: [
      "Key trends for AI in climate",
      "Prominent Indian AI 4 Climate startups",
      "Indian industry implementing AI",
    ],
    cta: { text: "Click to Know More", href: "#summit" },
  },
];

const StatCard = ({ icon, title, children, cta }) => (
  <div className="relative bg-white rounded-2xl shadow-md p-6 flex flex-col hover:shadow-2xl hover:-translate-y-1 hover:scale-[1.02] transition-all duration-300">
    <div className="absolute -top-6 left-6 h-10 w-10 rounded-xl bg-white shadow flex items-center justify-center text-indigo-700">
      {icon}
    </div>
    <div className="h-1 w-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 rounded-t-xl -mt-1 mb-4" />
    <h4 className="text-xl font-semibold text-gray-800 mb-3">{title}</h4>
    <div className="text-gray-600 mb-4">{children}</div>
    <div className="mt-auto" />
    {cta && (
      <a
        href={cta.href}
        target={cta.target || "_self"}
        rel="noreferrer"
        className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-800 text-white font-semibold px-4 py-2 rounded-lg shadow"
      >
        {cta.text}
      </a>
    )}
  </div>
);

const Summit = () => (
  <section
    id="summit"
    className="min-h-screen bg-white py-14 px-5 flex flex-col items-center"
  >
    {/* Banner */}
    <div className="w-full max-w-4xl mx-auto mb-10 rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:scale-105">
      <img
        src={summitBanner}
        alt="CLIMAFIX Summit 2025"
        className="w-full h-auto object-cover"
      />
    </div>

    {/* Heading */}
    <div className="text-center mb-10">
      <h1 className="text-5xl font-extrabold text-green-700 mb-4">
        CLIMAFIX Summit 2025
      </h1>
      <div className="text-xl text-gray-500 font-semibold">
        Last Updated: Sep 10, 2025
      </div>
      <div className="text-lg text-gray-800 my-1">
        <b>Dates:</b> Sep 11 &amp; 12, 2025
      </div>
      <div className="text-lg text-gray-600">
        Venue: Main Auditorium, 7th Floor, Block D, IIT Madras Research Park,
        Chennai
      </div>
    </div>

    {/* Intro */}
    <div className="max-w-3xl mb-8">
      <h2 className="text-2xl font-bold text-green-700 mb-2">
        About the Summit
      </h2>
      <p className="text-gray-700 text-lg mb-3">
        CLIMAFIX is India’s largest climate startup summit. Organized by the
        Energy Consortium - IIT Madras, EAI &amp; TiE - Chennai, with over 400
        climate startups, 150 investors, and 250+ senior corporate
        professionals.
      </p>
      <p className="text-gray-600 text-md">
        The 2025 edition brings together startups, investors, and industry
        stakeholders for four thematic sessions:{" "}
        <b>
          Bio-solutions, Energy Efficiency &amp; AI, Deep Tech, Translational
          Research.
        </b>
      </p>
    </div>

    {/* Program at a Glance */}
    <div className="w-full max-w-5xl mb-10 ">
      <h2 className="text-2xl font-bold text-green-600 mb-5 ">
        Program at a Glance
      </h2>
      <div className="grid md:grid-cols-2 gap-8">
        {agenda.map(({ day, date, core, sessions }) => (
          <div
            key={day}
            className="bg-gray-50 rounded-xl p-6 shadow hover:shadow-2xl hover:scale-105 transition-transform duration-300"
          >
            <h3 className="text-xl font-semibold text-green-800 mb-2">
              {day} ({date})
            </h3>
            <div className="mb-3">
              {core.map((c, i) => (
                <div key={i} className="text-gray-700">
                  {c}
                </div>
              ))}
            </div>
            <ul className="ml-4 list-disc text-gray-600">
              {sessions.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>

    {/* Why Attend */}
    <section className="bg-gray-50 w-full py-12 mb-10 rounded-2xl">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <h3 className="text-4xl font-extrabold text-emerald-700">
            Why Attend CLIMAFIX 2025
          </h3>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {attendData.map((card) => (
            <div
              key={card.title}
              className="bg-white rounded-2xl shadow hover:shadow-2xl hover:-translate-y-1 hover:scale-[1.03] transition-all duration-300 p-8 border flex flex-col"
            >
              <div className="w-full h-36 mb-6 flex items-center justify-center">
                <img
                  src={card.img}
                  alt={card.title}
                  className="h-28 object-contain"
                />
              </div>
              <h4 className="text-2xl font-semibold text-[#0b4b66] mb-4">
                {card.title}
              </h4>
              <ul className="list-disc ml-5 text-gray-600 space-y-2 mb-6 flex-1">
                {card.points.map((p, idx) => (
                  <li key={idx}>{p}</li>
                ))}
              </ul>
              <a
                href={card.cta.href}
                className="mt-auto inline-block bg-emerald-600 hover:bg-emerald-800 text-white font-semibold px-5 py-2 rounded-lg shadow"
              >
                {card.cta.text}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Vital Stats */}
    <section className="bg-white w-full mb-6">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <h3 className="text-5xl font-extrabold text-slate-700">
            Vital Stats
          </h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
          <StatCard icon={<IconCalendar />} title="Event Schedule">
            <ul className="space-y-2">
              <li>
                <span className="font-semibold">Day 1 —</span> 11th Sep 2025,
                9:30 AM–9:00 PM
                <div className="text-sm text-gray-500">
                  (Networking dinner: 7:00–9:00 PM)
                </div>
              </li>
              <li>
                <span className="font-semibold">Day 2 —</span> 12th Sep 2025,
                10:00 AM–5:00 PM
              </li>
            </ul>
          </StatCard>

          <StatCard
            icon={<IconMapPin />}
            title="Venue"
            cta={{
              text: "Open Map",
              href: "https://maps.google.com?q=IIT+Madras+Research+Park",
              target: "_blank",
            }}
          >
            IITM Research Park, 7th floor, D Block, Kanagam Road, Taramani,
            Chennai – 600 113.
            <div className="text-sm text-gray-500 mt-2">
              Note: IITMRP is NOT within IIT Madras campus; use a different
              access road.
            </div>
          </StatCard>

          <StatCard icon={<IconFood />} title="Lunch & Dinner">
            <ul className="space-y-2">
              <li>
                <span className="font-semibold">Day 1 —</span> Lunch: 2:00–2:45
                PM · Dinner: 7:15–9:30 PM
              </li>
              <li>
                <span className="font-semibold">Day 2 —</span> Lunch: 1:45–2:30
                PM
              </li>
            </ul>
          </StatCard>

          <StatCard
            icon={<IconDoc />}
            title="Latest Agenda"
            cta={{ text: "Open PDF", href: agendaPdf, target: "_blank" }}
          >
            Review the detailed agenda PDF.
          </StatCard>

          <StatCard
            icon={<IconList />}
            title="List of Hotels / Support"
            cta={{ text: "Support Link", href: "/support" }}
          >
            Recommended hotels and help contacts for delegates.
          </StatCard>
        </div>
      </div>
    </section>

    {/* Partners */}
    <div className="max-w-4xl w-full mb-8 mt-8">
      <h2 className="text-2xl font-bold text-green-700 mb-4">
        Program Partners
      </h2>
      <div className="flex flex-wrap gap-4">
        {programPartners.map((p, i) => (
          <span
            key={i}
            className="bg-green-100 font-medium text-green-800 px-5 py-2 rounded-xl shadow 
                       hover:bg-green-200 hover:shadow-lg hover:-translate-y-1 hover:scale-105 
                       transition-all duration-300 cursor-default"
          >
            {p}
          </span>
        ))}
      </div>
    </div>

    <div className="max-w-4xl w-full mb-8 mt-4">
      <h2 className="text-2xl font-bold text-blue-700 mb-4">
        Support Partners
      </h2>
      <div className="flex flex-wrap gap-4">
        {supportPartners.map((p, i) => (
          <span
            key={i}
            className="bg-blue-100 font-medium text-blue-800 px-5 py-2 rounded-xl shadow 
                       hover:bg-blue-200 hover:shadow-lg hover:-translate-y-1 hover:scale-105 
                       transition-all duration-300 cursor-default"
          >
            {p}
          </span>
        ))}
      </div>
    </div>

    {/* CTA */}
    <div className="text-center mt-8">
      <a
        href="https://climafix.in/summit/2025/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block bg-green-700 hover:bg-green-900 text-white px-8 py-3 rounded-lg text-lg font-semibold transition"
      >
        Visit CLIMAFIX 2025 Summit Website
      </a>
    </div>
  </section>
);

export default Summit;
