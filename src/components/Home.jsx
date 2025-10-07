import React from "react";

// Stakeholder images
import bgImage from "../assets/bgImage.png";
import stakeholdersImage from "../assets/stakeholders.png";
import stakeholdersImage2 from "../assets/stakeholders2.png";
import stakeholdersImage3 from "../assets/stakeholders3.png";
import stakeholdersImage4 from "../assets/stakeholders4.png";
import stakeholdersImage5 from "../assets/stakeholders5.png";

import reportsImg from "../assets/intelligence1.png";
import updatesImg from "../assets/intelligence2.png";
import consultingImg from "../assets/intelligence3.png";

const Home = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col items-center bg-white py-2"
    >
      {/* Top banner image */}
      <img
        src={bgImage}
        alt="Background"
        className="w-full max-h-[500px] object-contain rounded-xl shadow-lg mb-12"
      />

      {/* Stakeholder section */}
      <div className="text-center text-4xl font-bold text-green-700 mb-12 tracking-tight">
        Stake Holders We Assist
      </div>
      <div className="flex flex-wrap gap-10 justify-center items-center w-full max-w-6xl mb-20">
        <div className="flex flex-col items-center gap-5 p-6 bg-white shadow-lg rounded-xl border hover:-translate-y-2 hover:shadow-2xl hover:bg-green-50 transition-all duration-300 group w-48">
          <img
            src={stakeholdersImage}
            alt="Startups"
            className="h-24 w-24 object-contain transition-transform duration-300 group-hover:scale-110"
          />
          <p className="font-medium text-lg text-gray-800">Startups</p>
        </div>
        <div className="flex flex-col items-center gap-5 p-6 bg-white shadow-lg rounded-xl border hover:-translate-y-2 hover:shadow-2xl hover:bg-green-50 transition-all duration-300 group w-48">
          <img
            src={stakeholdersImage2}
            alt="Investors"
            className="h-24 w-24 object-contain transition-transform duration-300 group-hover:scale-110"
          />
          <p className="font-medium text-lg text-gray-800">Investors</p>
        </div>
        <div className="flex flex-col items-center gap-5 p-6 bg-white shadow-lg rounded-xl border hover:-translate-y-2 hover:shadow-2xl hover:bg-green-50 transition-all duration-300 group w-48">
          <img
            src={stakeholdersImage3}
            alt="Industry"
            className="h-24 w-24 object-contain transition-transform duration-300 group-hover:scale-110"
          />
          <p className="font-medium text-lg text-gray-800">Industry</p>
        </div>
        <div className="flex flex-col items-center gap-5 p-6 bg-white shadow-lg rounded-xl border hover:-translate-y-2 hover:shadow-2xl hover:bg-green-50 transition-all duration-300 group w-48">
          <img
            src={stakeholdersImage4}
            alt="Government"
            className="h-24 w-24 object-contain transition-transform duration-300 group-hover:scale-110"
          />
          <p className="font-medium text-lg text-gray-800">Government</p>
        </div>
        <div className="flex flex-col items-center gap-5 p-6 bg-white shadow-lg rounded-xl border hover:-translate-y-2 hover:shadow-2xl hover:bg-green-50 transition-all duration-300 group w-48">
          <img
            src={stakeholdersImage5}
            alt="Researchers"
            className="h-24 w-24 object-contain transition-transform duration-300 group-hover:scale-110"
          />
          <p className="font-medium text-lg text-gray-800">Researchers</p>
        </div>
      </div>

      {/* Types of Intelligence Section */}
      <div className="w-full max-w-7xl mx-auto mt-12">
        <div className="text-center text-4xl font-bold text-gray-700 mb-14 tracking-tight">
          Types of Intelligence
        </div>
        <div className="flex flex-col md:flex-row gap-8 justify-center items-stretch">
          {/* Reports */}
          <div className="bg-gray-100 rounded-2xl flex-1 min-w-[320px] p-10 flex flex-col items-center shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
            <img
              src={reportsImg}
              alt="Reports"
              className="h-20 mb-8 transition-transform duration-300 group-hover:scale-110"
            />
            <div className="text-2xl font-medium text-gray-600 mb-3 group-hover:text-green-700 transition">
              Reports
            </div>
            <div className="text-gray-500 text-lg text-center">
              Focused reports around climate innovation for specific sectors
            </div>
          </div>
          {/* Updates */}
          <div className="bg-gray-100 rounded-2xl flex-1 min-w-[320px] p-10 flex flex-col items-center shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
            <img
              src={updatesImg}
              alt="Updates"
              className="h-20 mb-8 transition-transform duration-300 group-hover:scale-110"
            />
            <div className="text-2xl font-medium text-gray-600 mb-3 group-hover:text-green-700 transition">
              Updates
            </div>
            <div className="text-gray-500 text-lg text-center">
              Curated climate innovation from across the world &amp; across
              climate sectors
            </div>
          </div>
          {/* Consulting */}
          <div className="bg-gray-100 rounded-2xl flex-1 min-w-[320px] p-10 flex flex-col items-center shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
            <img
              src={consultingImg}
              alt="Consulting"
              className="h-20 mb-8 transition-transform duration-300 group-hover:scale-110"
            />
            <div className="text-2xl font-medium text-gray-600 mb-3 group-hover:text-green-700 transition">
              Consulting
            </div>
            <div className="text-gray-500 text-lg text-center">
              Customized research &amp; consulting for specific stakeholders
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
