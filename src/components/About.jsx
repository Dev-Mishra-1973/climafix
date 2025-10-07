import React from "react";
import aboutImg from "../assets/aboutimg.jpeg";
const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-white py-14 px-6"
    >
      {/* Left side: framed image */}
      <div className="relative mb-10 md:mb-0 md:mr-12">
        {/* Blue frame behind */}
        <div className="absolute left-8 top-8 w-[92%] h-[92%] bg-[#32c5f4] rounded-2xl -z-10"></div>
        {/* Image card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden w-[370px] h-[370px] flex items-center justify-center">
          <img
            src={aboutImg}
            alt="About CLIMAFIX"
            className="object-cover w-full h-full"
          />
        </div>
      </div>
      {/* Right side: text content */}
      <div className="max-w-xl md:pl-8">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          About CLIMAFIX
        </h2>
        <div className="w-16 h-1 bg-gray-200 mb-8 rounded"></div>
        <p className="text-lg text-gray-600 mb-6">
          CLIMAFIX is a division of{" "}
          <span className="font-bold text-blue-700 ">
            <a target="_blank" href="https://www.eai.in/">
              EAI (Energy Alternatives India)
            </a>
          </span>{" "}
          focussed on climate innovations and climate tech startups.
        </p>
        <p className="text-lg text-gray-600 mb-6">
          As India’s leading climate innovation intelligence provider, we
          proudly serve as a catalyst, empowering the nation’s vibrant startup
          and innovator communities to fast track their innovations and connect
          with the market.
        </p>
        <p className="text-lg text-gray-600 mb-6">
          CLIMAFIX also organizes the{" "}
          <a
            href="https://www.climafix.in/summit/"
            className="font-semibold text-blue-600 "
            target="_blank"
            rel="noopener noreferrer"
          >
            CLIMAFIX summit
          </a>
          , which plays a crucial role in supporting India’s climate tech
          ecosystem, providing a space for the introduction of startups,
          discussions on climate innovation, and offerings for the climate
          innovation ecosystem. The summit brings together key stakeholders,
          including startups, investors, and industry leaders to explore and
          advance solutions that contribute to decarbonization and environmental
          sustainability.
        </p>
        <p className="text-lg text-gray-600">
          Join us in driving the future of climate technology.
        </p>
      </div>
    </section>
  );
};

export default About;
