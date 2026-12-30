"use client";

import React from 'react';
import dynamic from 'next/dynamic';
import { HeroSection } from '@/components/Home/HeroSection';

const sectionFallback = (minH: string) => () => <div className={`section-defer ${minH}`} aria-hidden />;

const TrustedBrands = dynamic(() => import('@/components/Home/TrustedBrands'), {
  ssr: false,
  loading: sectionFallback('min-h-[320px]'),
});

const ImpactStats = dynamic(() => import('@/components/Home/ImpactStats'), {
  ssr: false,
  loading: sectionFallback('min-h-[280px]'),
});
const ServicesSection = dynamic(() => import('@/components/Home/ServicesSection'), {
  ssr: false,
  loading: sectionFallback('min-h-[720px]'),
});
const WorkflowSection = dynamic(() => import('@/components/Home/WorkflowSection'), {
  ssr: false,
  loading: sectionFallback('min-h-[420px]'),
});
const TestimonialsSection = dynamic(() => import('@/components/Home/TestimonialsSection'), {
  ssr: false,
  loading: sectionFallback('min-h-[360px]'),
});
const WhyChooseUs = dynamic(() => import('@/components/Home/WhyChooseUs'), {
  ssr: false,
  loading: sectionFallback('min-h-[400px]'),
});
const FeaturedProjects = dynamic(() => import('@/components/Home/FeaturedProjects'), {
  ssr: false,
  loading: sectionFallback('min-h-[480px]'),
});
const IndustrySolutions = dynamic(() => import('@/components/Home/IndustrySolutions'), {
  ssr: false,
  loading: sectionFallback('min-h-[520px]'),
});
const CTASection = dynamic(() => import('@/components/CTASection'), {
  ssr: false,
  loading: sectionFallback('min-h-[360px]'),
});
const CTAModal = dynamic(
  () => import('@/components/CTAModal').then((m) => m.CTAModal),
  { ssr: false },
);

const PageContent = React.memo(({ onConsultClick }: { onConsultClick: () => void }) => {
  return (
    <>
      <HeroSection onConsultClick={onConsultClick} />
      <TrustedBrands />
      <ImpactStats onConsultClick={onConsultClick} />
      <ServicesSection onConsultClick={onConsultClick} />
      <IndustrySolutions />
      <FeaturedProjects />
      <WorkflowSection />
      <TestimonialsSection />
      <WhyChooseUs onConsultClick={onConsultClick} />
      <CTASection />
    </>
  );
});
PageContent.displayName = 'PageContent';

const HomeClient = () => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  const handleConsultClick = React.useCallback(() => {
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = React.useCallback(() => {
    setIsModalOpen(false);
  }, []);

  return (
    <>
      <div className="bg-[#0B0011]">
        <PageContent onConsultClick={handleConsultClick} />
        {isModalOpen ? <CTAModal isOpen={isModalOpen} onClose={handleCloseModal} /> : null}
      </div>
    </>
  );
};

export default HomeClient;