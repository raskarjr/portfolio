import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resume",
  description: "Resume of Abhijeet Raskar, Senior Product Designer.",
};

export default function ResumePage() {
  return (
    <>
      <PageHeader label="Resume" title="The paper" titleAccent="trail." />

      <section className="mx-auto max-w-4xl px-5 pb-28 md:px-8 md:pb-40">
        <Reveal>
          <a
            href={site.resumePath}
            download="Abhijeet-Raskar-Resume.pdf"
            className="group mb-8 inline-flex items-center gap-3 rounded-full bg-foreground px-7 py-4 text-background transition-colors hover:bg-accent hover:text-white"
          >
            <span className="text-sm font-medium">Download PDF</span>
            <span className="transition-transform duration-300 group-hover:translate-y-0.5">
              ↓
            </span>
          </a>

          <div className="overflow-hidden rounded-2xl border border-line bg-surface">
            <iframe
              src={`${site.resumePath}#toolbar=0&view=FitH`}
              title="Abhijeet Raskar — Resume"
              className="h-[75vh] w-full md:h-[85vh]"
            />
          </div>
          <p className="mt-4 text-center font-mono text-xs text-muted">
            Viewer not loading?{" "}
            <a href={site.resumePath} className="text-accent" download>
              Download the PDF directly.
            </a>
          </p>
        </Reveal>
      </section>
    </>
  );
}
