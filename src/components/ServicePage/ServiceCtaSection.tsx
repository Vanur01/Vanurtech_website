"use client";

import CTASection from "@/components/CTASection";

type Props = {
  headline: string;
  subline: string;
  preselectedService?: string;
};

/** Service-specific closing CTA (UI-90). */
export default function ServiceCtaSection({ headline, subline, preselectedService }: Props) {
  return (
    <CTASection headline={headline} subline={subline} preselectedService={preselectedService} />
  );
}