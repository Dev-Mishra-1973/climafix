import React, { useMemo } from "react";
import { motion } from "framer-motion";

const embed = (id) =>
  `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1&playsinline=1`;

const extractIdsFromText = (text) => {
  const chunks = text
    .replace(/,/g, " ")
    .split(/https?:\/\//g)
    .filter(Boolean)
    .map((s) => "https://" + s.trim());

  const patterns = [
    /[?&]v=([a-zA-Z0-9_-]{11})/i,
    /youtu\.be\/([a-zA-Z0-9_-]{11})/i,
  ];

  const out = [];
  for (const u of chunks) {
    for (const re of patterns) {
      const m = u.match(re);
      if (m && m[1]) {
        out.push(m[1]);
        break;
      }
    }
  }
  return Array.from(new Set(out));
};

const titlesById = {
  iqugGsKDye8:
    "How do you retain good talent that wishes to move on? | Rahul Tholath Mathew",
  zik0j24DIjM:
    "Low Carbon Materials Online Panel Discussion | CLIMAFIX Summit 2023 Insights",
  uVBQdnOC1Ck:
    "Low Carbon Mobility Online Panel Discussion | CLIMAFIX Summit 2023 Insights",
  ag7PG9CfCQA:
    "Water Sustainability Online Panel Discussion | CLIMAFIX Summit 2023 Insights",
  zB1vIAC7lW0:
    "Energy Efficiency Online Panel Discussion | CLIMAFIX Summit 2023 Insights",
  ARWNEMlvwsY: "Culture in Action at a Startup | Rahul Tholath Mathew",
};

const urls =
  "https://www.youtube.com/watch?v=iqugGsKDye8&t=1s https://www.youtube.com/watch?v=zik0j24DIjM https://www.youtube.com/watch?v=uVBQdnOC1Ck http://youtube.com/watch?v=ag7PG9CfCQA https://www.youtube.com/watch?v=zB1vIAC7lW0 https://www.youtube.com/watch?v=ARWNEMlvwsY";

const VideoCard = ({ id, index }) => {
  const title = titlesById[id] || id;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group bg-white rounded-3xl shadow-md hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:-translate-y-2 overflow-hidden"
    >
      <div className="relative aspect-video w-full bg-black rounded-t-3xl overflow-hidden">
        <iframe
          className="absolute inset-0 w-full h-full rounded-t-3xl z-10"
          src={embed(id)}
          title={title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
      </div>
      <div className="px-5 py-4">
        <h3 className="text-lg md:text-xl font-semibold text-gray-800 group-hover:text-emerald-700 transition-colors duration-300">
          {title}
        </h3>
      </div>
    </motion.div>
  );
};

const Videos = () => {
  const ids = useMemo(() => extractIdsFromText(urls), []);

  return (
    <section
      id="videos"
      className="relative bg-gradient-to-b from-white via-gray-50 to-gray-100 py-20 px-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto text-center">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-3">
            🎥 CLIMAFIX Video Library
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Explore expert talks, panel discussions, and innovation stories from
            the CLIMAFIX Summit.
          </p>
          <div className="w-20 h-1 bg-emerald-600 mx-auto mt-5 rounded-full"></div>
        </motion.div>

        {/* Grid of Videos */}
        {ids.length === 0 ? (
          <div className="text-gray-600">
            No valid YouTube links found. Please check the URLs.
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {ids.map((id, index) => (
              <VideoCard key={id} id={id} index={index} />
            ))}
          </div>
        )}

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <a
            href="https://www.youtube.com/@climafix8542"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-lg px-8 py-3 rounded-full shadow-lg transition-transform hover:-translate-y-1"
          >
            Watch More on YouTube
          </a>
        </motion.div>
      </div>

      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-10 left-10 w-48 h-48 bg-emerald-200/30 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-10 right-10 w-60 h-60 bg-green-300/30 rounded-full blur-3xl -z-10"></div>
    </section>
  );
};

export default Videos;
