"use client";

import React, { useMemo, useState } from "react";
import { Sparkles, ExternalLink, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
// import { projectApi, Project } from "@/api";
import productDataJSON from "@/data/productData";
import { hasValidLeadAccess, ProjectLeadModal } from "@/components/ProjectLeadModal";
import { getFeaturedProjectMeta } from "@/lib/featuredProjectMeta";

type Category = {
  _id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
};

type Project = {
  _id: string;
  category: Category | string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  website?: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
};

function ProjectCardSkeleton() {
  return (
    <div className="h-full min-h-[420px] rounded-2xl sm:rounded-3xl border border-purple-900/40 bg-purple-950/20 p-6 animate-pulse">
      <div className="h-3 w-24 rounded bg-purple-900/50 mb-4" />
      <div className="h-8 w-3/4 rounded bg-purple-900/40 mb-4" />
      <div className="space-y-2 mb-6">
        <div className="h-3 w-full rounded bg-white/5" />
        <div className="h-3 w-5/6 rounded bg-white/5" />
      </div>
      <div className="h-48 rounded-xl bg-purple-900/30" />
    </div>
  );
}

export default function FeaturedProjects() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const projects = useMemo(
    () => (productDataJSON.result.projects as Project[]).slice(0, 6),
    []
  );

  /* API call (commented out — using static data above)
  useEffect(() => {
    const fetchProjects = async () => {
      setIsLoading(true);
      setError("");

      try {
        const response = await projectApi.getAllProjects({
          page: 1,
          limit: 6,
        });

        if (response.success) {
          setProjects(response.result.projects);
        }
      } catch (err: any) {
        setError(err.message || "Failed to fetch projects");
      } finally {
        setIsLoading(false);
      }
    };

    fetchProjects();
  }, []);
  */

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: custom * 0.15,
        duration: 0.6,
        ease: [0.6, -0.05, 0.01, 0.99] as any,
      },
    }),
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 md:px-8 py-10 sm:py-12"
      style={{ backgroundColor: "#0A0012" }}
    >
      <div className="max-w-7xl w-full">
        {/* Header */}
        <div className="text-center mb-8 md:mb-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/20 bg-purple-500/5 backdrop-blur-md mb-8"
          >
            <Sparkles size={16} className="text-purple-400" />
            <span className="text-purple-300 text-xs sm:text-sm font-medium tracking-wide">
              Portfolio
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight tracking-tight text-white"
          >
            Selected Work
          </motion.h2>

          <p className="text-sm sm:text-base md:text-lg text-gray-300 max-w-2xl mx-auto">
            Recent builds across web, mobile, and automation—with the industry,
            services, and outcome at a glance.
          </p>

          {/* Decorative Line with Icon */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center justify-center"
          >
            <div className="w-px h-12 sm:h-16 mt-5 bg-linear-to-b from-purple-500 to-transparent"></div>
            <div className="absolute">
              <div className="w-8 h-8 sm:w-12 mt-5 sm:h-12 rounded-full bg-white p-1 sm:p-2 flex items-center justify-center">
                <img
                  src="/images/logo-1.png"
                  alt="Logo"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Projects Grid - Alternating Layout (Only 6 projects) */}
        {projects.length > 0 && (
          <div className="space-y-6 sm:space-y-8 mt-12 sm:mt-20">
            {/* Row 1: 40% - 60% */}
            {projects.length >= 1 && (
              <div className="flex flex-col lg:flex-row gap-6 sm:gap-8">
                {projects[0] && (
                  <motion.div
                    custom={0}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={cardVariants}
                    className="w-full lg:w-[40%]"
                  >
                    <ProjectCard
                      project={projects[0]}
                      hoveredCard={hoveredCard}
                      setHoveredCard={setHoveredCard}
                    />
                  </motion.div>
                )}
                {projects[1] && (
                  <motion.div
                    custom={1}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={cardVariants}
                    className="w-full lg:w-[60%]"
                  >
                    <ProjectCard
                      project={projects[1]}
                      hoveredCard={hoveredCard}
                      setHoveredCard={setHoveredCard}
                    />
                  </motion.div>
                )}
              </div>
            )}

            {/* Row 2: 60% - 40% */}
            {projects.length >= 3 && (
              <div className="flex flex-col lg:flex-row gap-6 sm:gap-8">
                {projects[2] && (
                  <motion.div
                    custom={2}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={cardVariants}
                    className="w-full lg:w-[60%]"
                  >
                    <ProjectCard
                      project={projects[2]}
                      hoveredCard={hoveredCard}
                      setHoveredCard={setHoveredCard}
                    />
                  </motion.div>
                )}
                {projects[3] && (
                  <motion.div
                    custom={3}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={cardVariants}
                    className="w-full lg:w-[40%]"
                  >
                    <ProjectCard
                      project={projects[3]}
                      hoveredCard={hoveredCard}
                      setHoveredCard={setHoveredCard}
                    />
                  </motion.div>
                )}
              </div>
            )}

            {/* Row 3: 40% - 60% */}
            {projects.length >= 5 && (
              <div className="flex flex-col lg:flex-row gap-6 sm:gap-8">
                {projects[4] && (
                  <motion.div
                    custom={4}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={cardVariants}
                    className="w-full lg:w-[40%]"
                  >
                    <ProjectCard
                      project={projects[4]}
                      hoveredCard={hoveredCard}
                      setHoveredCard={setHoveredCard}
                    />
                  </motion.div>
                )}
                {projects[5] && (
                  <motion.div
                    custom={5}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={cardVariants}
                    className="w-full lg:w-[60%]"
                  >
                    <ProjectCard
                      project={projects[5]}
                      hoveredCard={hoveredCard}
                      setHoveredCard={setHoveredCard}
                    />
                  </motion.div>
                )}
              </div>
            )}
          </div>
        )}

        {projects.length === 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-12" aria-hidden>
            {[0, 1, 2, 3].map((i) => (
              <ProjectCardSkeleton key={i} />
            ))}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-12 mb-6"
        >
          <Link
            href="/work"
            className="group relative inline-flex items-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 rounded-full text-white font-semibold text-sm sm:text-lg border border-purple-500 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
          >
            <span className="relative z-10">View All Projects</span>
            <ArrowRight className="relative z-10 w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-1" />
            <div className="absolute inset-0 bg-linear-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

interface ProjectCardProps {
  project: Project; // Use API Project type instead of local type
  hoveredCard: string | null;
  setHoveredCard: (id: string | null) => void;
}

function ProjectCard({
  project,
  hoveredCard,
  setHoveredCard,
}: ProjectCardProps) {
  const router = useRouter();
  const [openPopup, setOpenPopup] = useState(false);
  const [selectedWebsite, setSelectedWebsite] = useState<string | undefined>(undefined);
  const [imageReady, setImageReady] = useState(false);
  const meta = getFeaturedProjectMeta(project.title);
  const caseStudyHref = `/work#project-${project._id}`;

  const requestLead = (website?: string) => {
    const destination = website || project.website;
    if (hasValidLeadAccess()) {
      if (destination) window.open(destination, "_blank", "noopener,noreferrer");
      return;
    }
    setSelectedWebsite(destination);
    setOpenPopup(true);
  };

  return (
    <div
      className="group relative h-full cursor-pointer"
      onClick={() => router.push(caseStudyHref)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          router.push(caseStudyHref);
        }
      }}
      role="link"
      tabIndex={0}
      onMouseEnter={() => setHoveredCard(project._id)}
      onMouseLeave={() => setHoveredCard(null)}
    >
      <div className="h-full rounded-2xl sm:rounded-3xl border border-purple-900/50 bg-linear-to-br from-purple-950/20 to-transparent overflow-hidden hover:border-purple-600 hover:-translate-y-1 focus-within:ring-2 focus-within:ring-purple-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/20">
        <div className="p-4 sm:p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-2 mb-3 sm:mb-4">
            <span className="px-3 py-1 rounded-full bg-white/5 text-gray-200 text-xs font-semibold">
              {meta.industry}
            </span>
            {meta.services.map((service) => (
              <span
                key={service}
                className="px-3 py-1 rounded-full bg-purple-900/30 text-purple-300 text-xs font-semibold"
              >
                {service}
              </span>
            ))}
          </div>
          <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3 sm:mb-4 group-hover:text-purple-400 transition-colors">
            {project.title}
          </h3>
          <p className="text-purple-200/90 mb-4 text-sm sm:text-base font-medium leading-snug">
            Result: {meta.result}
          </p>
          <p className="text-gray-400 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base line-clamp-2">
            {project.description.split("\r\n")[0]}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-purple-300 group-hover:text-white transition-colors">
              View case study
              <ArrowRight className="h-4 w-4" />
            </span>
            {project.website && (
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  requestLead(project.website);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/40 bg-transparent hover:bg-purple-600/20 text-purple-200 text-xs sm:text-sm font-semibold transition-all duration-300"
              >
                <span>Visit live site</span>
                <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4" />
              </button>
            )}
          </div>
        </div>

        <div className="relative overflow-hidden px-4 sm:px-6 md:px-8 pb-4 sm:pb-6 md:pb-8">
          <div
            className="rounded-xl sm:rounded-2xl overflow-hidden transform transition-transform duration-700 group-hover:scale-105 relative"
            style={{
              boxShadow:
                hoveredCard === project._id
                  ? "0 20px 60px rgba(168, 85, 247, 0.4)"
                  : "0 10px 30px rgba(0, 0, 0, 0.5)",
            }}
          >
            {!imageReady && (
              <div className="absolute inset-0 animate-pulse bg-purple-900/40" aria-hidden />
            )}
            <img
              src={project.image}
              alt={`Screenshot of ${project.title}`}
              loading="lazy"
              onLoad={() => setImageReady(true)}
              className={`w-full h-48 sm:h-56 md:h-64 object-cover transition-all duration-700 group-hover:brightness-110 ${imageReady ? "opacity-100" : "opacity-0"}`}
            />
          </div>
        </div>
      </div>

      <div
        className="absolute inset-0 rounded-2xl sm:rounded-3xl bg-linear-to-br from-purple-500/0 to-purple-500/0 group-hover:from-purple-500/10 group-hover:to-transparent transition-all duration-500 pointer-events-none"
        style={{ zIndex: -1 }}
      ></div>

      <ProjectLeadModal
        open={openPopup}
        onClose={() => setOpenPopup(false)}
        projectTitle={project.title}
        website={selectedWebsite}
      />
    </div>
  );
}
