"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      title: "LOGO DESIGN",
      images: ["/image/pin.jpg", "/image/banner.jpg", ],
      text: "Logo creation and brand identity",
    },
    {
      title: "FLYER DESIGN",
      images: ["/image/pin.jpg", "/image/pin.jpg"],
      text: "Flyer layout and marketing visuals",
    },
    {
      title: "VIDEOGRAPHY",
      images: ["/image/pin.jpg", "/image/pin.jpg", "/image/pin.jpg", "/image/pin.jpg"],
      text: "Event and promo videos",
    },
    {
      title: "CONTENT WRITING",
      images: ["/image/pin.jpg", "/image/pin.jpg"],
      text: "Creative writing and blog content",
    },
    // Add more projects with multiple images
  ];

  return (
    <section
      id="portfolio"
      className="relative min-h-screen overflow-hidden py-20 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white"
    >
      {/* Background Blur Circles */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-4">Portfolio</h2>
        <p className="text-xl text-center mb-12">
          Here are some of my projects — feel free to check them out.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="relative flex items-center space-x-4 p-4 rounded-xl border border-purple-500/20 bg-white/5 backdrop-blur-sm shadow-md cursor-pointer transition-transform hover:scale-105"
              onClick={() => setSelectedProject(project)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              {/* First Image as Thumbnail */}
              <div className="relative w-24 h-24 rounded-lg overflow-hidden border border-white/10">
                <Image
                  src={project.images[0]}
                  alt={project.title}
                  width={96}
                  height={96}
                  className="rounded-lg object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Description */}
              <div>
                <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                <p className="text-sm text-gray-300">{project.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal Popup */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="relative bg-gray-900 p-6 rounded-lg shadow-lg max-w-4xl w-full max-h-[80vh] overflow-y-auto"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.4 }}
              transition={{ duration: 0.2 }}
            >
              <h3 className="text-xl font-bold mb-4">{selectedProject.title}</h3>
              <p className="text-sm text-gray-400 mb-4">{selectedProject.text}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {selectedProject.images.map((imgSrc, idx) => (
                  <div key={idx} className="relative w-full h-48 overflow-hidden rounded-lg">
                    <Image
                      src={imgSrc}
                      alt={`${selectedProject.title} ${idx + 1}`}
                      layout="fill"
                      objectFit="cover"
                      className="rounded-lg"
                    />
                  </div>
                ))}
              </div>

              <button
                className="absolute top-2 right-2 bg-red-600 text-white px-3 py-1 rounded-lg text-sm"
                onClick={() => setSelectedProject(null)}
              >
                X
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
