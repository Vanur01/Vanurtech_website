import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { AboutFeaturePhoto } from "./AboutImageGallery";

import { ABOUT_STORY_IMAGE } from "@/lib/aboutImages";

export default function OurBeginning() {
  return (
    <div className="py-14 sm:py-20 md:py-28 flex items-center justify-center px-4 md:px-8 relative overflow-hidden" style={{ backgroundColor: '#0A0012' }}>
      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-purple-600/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl w-full relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-20">
          {/* Story Image */}
          <AboutFeaturePhoto
            src={ABOUT_STORY_IMAGE}
            alt="Vanurtech team members smiling together in the office"
            objectPosition="center"
            className="w-full max-w-xl shrink-0 lg:max-w-md xl:max-w-lg"
          />

          {/* Content */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/20 bg-purple-500/5 backdrop-blur-md mb-8"
            >
              <Sparkles size={16} className="text-purple-400" />
              <span className="text-purple-300 text-xs sm:text-sm font-medium tracking-wide">
                Our Story
              </span>
            </motion.div>

            <div className="space-y-8">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight tracking-tight"
              >
                Started Small in Bhubaneswar
                <br />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 via-pink-500 to-purple-600">
                  Now Serving Businesses Across India.
                </span>
              </motion.h2>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="space-y-6 text-gray-400 text-lg md:text-xl leading-relaxed font-light max-w-3xl mx-auto lg:mx-0"
              >
                <p>
                  Vanurtech started in 2015 when our founders noticed the same problem repeating itself — small and mid-sized Indian businesses were paying for software that didn&apos;t fit their operations and getting stuck with tools built for someone else&apos;s workflow.
                </p>
                <p>
                  We began by building websites and simple CRM tools for local businesses in Bhubaneswar, Odisha. Word spread. Clients came back with bigger problems — disconnected teams, manual follow-up nightmares, billing systems that didn&apos;t talk to each other. We solved those too.
                </p>
                <p>
                  Ten years later, we&apos;ve delivered <span className="text-white font-medium">300+ projects</span> for businesses in real estate, healthcare, solar energy, education, travel, and manufacturing — across Delhi, Bhubaneswar, and cities in between. The problems change. Our approach doesn&apos;t: understand the business first, then build.
                </p>
              </motion.div>

              {/* Decorative line */}
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: '100px' }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.8 }}
                className="h-1 bg-linear-to-r from-purple-500 to-transparent rounded-full hidden lg:block"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
