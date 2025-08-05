  "use client";

  import { motion } from "framer-motion";

  export default function Skills() {
    const skills = [
      { imgSrc: "image/ai.png", alt: "HTML", value: 97 },
      { imgSrc: "/image/cut.png", alt: "CSS", value: 95 },
      { imgSrc: "/image/ae.png", alt: "CSS", value: 95 },
      { imgSrc: "/image/pr.gif", alt: "JavaScript", value: 80 },
      { imgSrc: "/image/cr.png", alt: "React", value: 80 },
      { imgSrc: "/image/ps.png", alt: "NodeJS", value: 85 },
    ];

    return (
      <section id="skills" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl font-bold text-center mb-12"
          >
            My Skills
          </motion.h2>

          <div className="flex justify-center items-end gap-6">
            {skills.map((skill, index) => (
              <div key={index} className="flex flex-col items-center w-16">
                {/* Gray container */}
                <div className="bg-gray-200 w-6 h-48 rounded flex items-end overflow-hidden">
                  {/* Animated bar */}
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: `${skill.value}%` }}
                    transition={{ duration: 1 }}
                    className="bg-black w-full"
                  ></motion.div>
                </div>

                {/* Skill Image */}
                <img
                  src={skill.imgSrc}
                  alt={skill.alt}
                  className="mt-2 w-8 h-8 object-contain"
                />

                {/* Value */}
                <p className="text-xs text-gray-600">{skill.value}%</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
