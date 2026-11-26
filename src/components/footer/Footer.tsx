"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Download } from "lucide-react";
import { HighlighterSweep } from "../HighlighterSweep";
import { useReducedMotion } from "../providers/ReducedMotionProvider";
import type { ComponentType, SVGProps } from "react";

function GitHubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width={16} height={16} fill="currentColor" {...props}>
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width={16} height={16} fill="currentColor" {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

type IconComponent = ComponentType<{ size?: number }> | ComponentType<SVGProps<SVGSVGElement>>;

const socialLinks: { label: string; href: string; icon: IconComponent; ariaLabel: string; download?: string }[] = [
  {
    label: "Email",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=vijaykovvali3@gmail.com",
    icon: Mail,
    ariaLabel: "Send email to Vijay Kovvali",
  },
  {
    label: "GitHub",
    href: "https://github.com/KovvaliVijay",
    icon: GitHubIcon,
    ariaLabel: "Visit Vijay Kovvali's GitHub profile",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/vijay-kovvali",
    icon: LinkedInIcon,
    ariaLabel: "Visit Vijay Kovvali's LinkedIn profile",
  },
  {
    label: "Phone",
    href: "tel:+916304801463",
    icon: Phone,
    ariaLabel: "Call Vijay Kovvali",
  },
  {
    label: "Download CV",
    href: "https://drive.google.com/uc?export=download&id=17_Aia13FsSe95_hYb2dHG8tgG2fUWp-L",
    icon: Download,
    ariaLabel: "Download Vijay Kovvali CV",
  },
];

export function Footer() {
  const reducedMotion = useReducedMotion();

  return (
    <footer id="contact" className="section-padding border-t border-ink-3">
      <div className="mx-auto max-w-6xl px-6">
        {/* Large CTA heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{
            duration: reducedMotion ? 0 : 0.7,
            ease: [0.22, 1, 0.36, 1] as const,
          }}
          className="mb-12"
        >
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-paper leading-tight mb-4">
            Let&apos;s build something{" "}
            <HighlighterSweep trigger="onHover">together.</HighlighterSweep>
          </h2>
          <p className="text-paper-dim text-base md:text-lg max-w-xl">
            Got a project in mind, an idea worth exploring, or just want to
            connect? I&apos;m always open to conversations about
            document-intelligence, UI/UX, and real-time systems.
          </p>
        </motion.div>

        {/* Contact buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reducedMotion ? 0 : 0.5,
            delay: reducedMotion ? 0 : 0.2,
            ease: [0.22, 1, 0.36, 1] as const,
          }}
          className="flex flex-wrap gap-4 mb-16"
        >
          {socialLinks.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.label}
                href={link.href}
                target={
                  link.download || link.href.startsWith("mailto:") || link.href.startsWith("tel:")
                    ? undefined
                    : "_blank"
                }
                rel={
                  link.download || link.href.startsWith("mailto:") || link.href.startsWith("tel:")
                    ? undefined
                    : "noopener noreferrer"
                }
                download={link.download}
                data-cursor="highlight"
                data-magnetic
                className="inline-flex items-center gap-2.5 border border-ink-3 text-paper-dim px-6 py-3 rounded-sm font-body text-sm hover:border-mark hover:text-mark transition-colors duration-300"
                aria-label={link.ariaLabel}
              >
                <Icon size={16} />
                {link.label}
              </a>
            );
          })}
        </motion.div>

        {/* Bottom bar */}
        <div className="border-t border-ink-3 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-muted">
            © {new Date().getFullYear()} Vijay Kovvali
          </p>
          <p className="font-mono text-xs text-muted">
            Designed & built with intention.
          </p>
        </div>
      </div>
    </footer>
  );
}
