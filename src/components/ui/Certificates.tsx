"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import Link from "next/link";

type Certificate = {
  title: string;
  issuer: string;
  date: string;
  detail: string;
  verify?: string;
};

const certificates: Certificate[] = [
  {
    title: "Introduction to Agents",
    issuer: "Mercor",
    date: "5 December 2026",
    detail:
      "Certificate of Recognition for AI agent evaluation — rigor, calibration and clarity. Certificate no. MRC-2026-R6SABUYK.",
    verify: "https://work.mercor.com/learn/verify/MRC-2026-R6SABUYK",
  },
  {
    title: "The Complete Data Structures and Algorithms Course in Python",
    issuer: "Udemy",
    date: "25 November 2026",
    detail: "46.5 hours of DSA in Python — data structures, algorithms and problem solving.",
    verify: "https://ude.my/UC-45523a3b-9173-4ee6-b85c-844eda01b4f0",
  },
  {
    title: "Python 101 for Data Science (PY0101EN)",
    issuer: "IBM SkillsBuild",
    date: "13 April 2026",
    detail: "Python foundations for data science, issued through IBM SkillsBuild.",
    verify:
      "https://courses.skillsbuild.skillsnetwork.site/certificates/548f44ef4bda477baf1b1f7566361f52",
  },
  {
    title: "Ignite India 5.0 — Certified Practice Venture",
    issuer: "Wadhwani Foundation",
    date: "23 January 2026",
    detail: "Certified Practice Venture under the Wadhwani Ignite India 5.0 programme.",
  },
  {
    title: "Ignite India 5.0 — Content Completion",
    issuer: "Wadhwani Foundation",
    date: "17 December 2025",
    detail: "Completed 42 hours of Ignite India 5.0 entrepreneurship content.",
  },
];

export default function Certificates() {
  return (
    <section id="certificates" className="py-24 px-6 border-t border-border/50">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold font-display text-foreground mb-4">Certificates</h2>
          <div className="h-1 w-12 bg-primary mx-auto rounded-full" />
          <p className="text-foreground/70 max-w-2xl mx-auto mt-6">
            Courses and programmes I have completed, with verification links
            where the issuer provides them.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((certificate, index) => (
            <motion.article
              key={certificate.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
              className="bg-surface/50 border border-border p-6 rounded-2xl hover:border-primary/50 transition-colors flex flex-col"
            >
              <div className="mb-6 p-3 bg-background inline-block rounded-xl self-start">
                <Award className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold font-display text-foreground mb-2">
                {certificate.title}
              </h3>
              <p className="text-sm text-secondary font-medium mb-3">
                {certificate.issuer} · {certificate.date}
              </p>
              <p className="text-foreground/70 leading-relaxed flex-1">
                {certificate.detail}
              </p>

              {certificate.verify && (
                <div className="pt-6">
                  <Link
                    href={certificate.verify}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-transparent hover:bg-surface border border-border text-foreground px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Verify certificate
                  </Link>
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
