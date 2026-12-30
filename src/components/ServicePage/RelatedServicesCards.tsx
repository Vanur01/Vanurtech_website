import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { RelatedService } from "@/lib/servicePages";

export function RelatedServicesCards({ items }: { items: RelatedService[] }) {
  return (
    <section className="py-12 sm:py-14 bg-[#f4f0f8] text-[#1a0a24] border-t border-purple-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="eyebrow-label text-purple-800/80 mb-2">Related services</p>
        <h2 className="type-h2 text-[#1a0a24] mb-8">You may also need</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col rounded-2xl border border-purple-200/80 bg-white p-6 shadow-sm hover:border-purple-400 hover:shadow-md transition-all min-h-[160px]"
            >
              <h3 className="text-lg font-bold text-[#1a0a24] group-hover:text-purple-700 transition-colors">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-[#4a3d55] leading-relaxed flex-1">{item.description}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-purple-700">
                Learn more
                <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}