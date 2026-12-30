"use client";

import React, { Suspense } from "react";
import HeroContact from "@/components/Contact/HeroContact";
import FormContact from "@/components/Contact/FormContact";

const ContactClient = () => {
  return (
    <div className="bg-[#0A0012]">
      <HeroContact />
      <Suspense
        fallback={
          <div className="min-h-[50vh] bg-[#0A0012]" aria-label="Loading contact form" />
        }
      >
        <FormContact />
      </Suspense>
    </div>
  );
};

export default ContactClient;