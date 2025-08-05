"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-100">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-3xl font-bold text-center mb-12"
        >
          About Me
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left Column */}
          <motion.div
            whileHover={{ scale: 1.03, y: -5 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transform transition duration-300"
          >
            <div className="flex justify-center mb-6">
              <img
                src="/image/pin.jpg"
                className="rounded-full w-40 h-40 object-cover"
                alt="Profile"
              />
            </div>
            <p className="text-center text-lg font-medium">
              A talented and passionate Designer with expertise in flyer and logo design.
              Dedicated to delivering high-quality, professional designs that SPEAKS VOLUME 🔮👨🏾‍💻💯
            </p>
            <ul className="mt-6 space-y-2 text-sm text-gray-700">
              <li><strong>Birthday:</strong> 03 March 2005</li>
              <li><strong>Email:</strong> Herbertolayinka02@gmail.com</li>
              <li><strong>Freelance:</strong> Available</li>
            </ul>
          </motion.div>

          {/* Right Column */}
          <motion.div
            whileHover={{ scale: 1.03, y: -5 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transform transition duration-300"
          >
            <div className="space-y-4 text-sm text-gray-800">
              <div>
                <h3 className="font-bold text-lg mb-2">Experience</h3>
                <ul className="space-y-1">
                  <li>2021-2022 (Ass. Lead Designer) – Fresh Media</li>
                  <li>2021-2022 (Lead Designer) – Remote Jossy Success Print</li>
                  <li>2022-2023 (Lead Designer) – Great Company Multimedia, Abuja</li>
                  <li>2024 (Creative Director) – De West Wind Logistics, Lagos</li>
                  <li>2024 (Tech Team) – Victory Life Bible Church</li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-lg mt-6 mb-2">Education & Creative Training</h3>
                <ul className="space-y-1">
                  <li>2017-2022 – B.Sc (Guidance & Counseling), Ekiti State University</li>
                  <li>2015-2018 – Graphics Design Apprentice, Noble Creativity</li>
                  <li>2019-2020 – Team Leader, Fresh Media Academy</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
