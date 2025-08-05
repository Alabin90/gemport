"use client";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";

const skills = [
  { imgSrc: "/image/ai.png", alt: "Adobe Illustrator", value: 97 },
  { imgSrc: "/image/cut.png", alt: "Video Cutting", value: 95 },
  { imgSrc: "/image/ae.png", alt: "Adobe After Effects", value: 90 },
  { imgSrc: "/image/pr.gif", alt: "Adobe Premiere Pro", value: 85 },
  { imgSrc: "/image/cr.png", alt: "CorelDRAW", value: 88 },
  { imgSrc: "/image/ps.png", alt: "Adobe Photoshop", value: 92 },
];

export default function Hero() {
  return (
    <section
      className="relative h-screen bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: "url(/image/banner.jpg)" }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black opacity-60 z-0" />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center text-white z-10"
      >
        <img
          src="/image/pin.jpg"
          alt="Profile"
          className="rounded-full w-48 h-48 object-cover mx-auto border-4 border-white"
        />

        <div className="relative z-10 backdrop-blur-md p-6 mt-4">
          <h1 className="text-5xl font-bold font-poppins">Olayinka - Herbert</h1>
          <p className="text-xl mt-2 font-poppins">Graphic Designer</p>
          <p className="text-2xl mt-4 font-poppins">
            {/* I&apos;m into */}
            {" "}
            <span className="font-semibold">
              <Typewriter
                words={[
                  "Content Creating",
                  "Logo Designer",
                  "Content Writer",
                ]}
                loop={true}
                cursor
                cursorStyle="|"
                typeSpeed={100}
                deleteSpeed={50}
                delaySpeed={1000}
              />
            </span>
          </p>

          {/* Skills Images with Bounce */}
          <div className="flex flex-wrap justify-center gap-6 mt-8">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                animate={{ y: [0, -10, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 1.5 + index * 0.1,
                  ease: "easeInOut",
                }}
              >
                <img
                  src={skill.imgSrc}
                  alt={skill.alt}
                  className="w-12 h-12 object-contain rounded-full border border-white/20 shadow-lg"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
