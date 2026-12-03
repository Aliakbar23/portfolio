import type { ReactNode } from "react";
import { motion } from "motion/react";

interface PageIntroProps {
  kicker: string;
  title: ReactNode;
  description: string;
  accent: string;
  children?: ReactNode;
}

export default function PageIntro({
  kicker,
  title,
  description,
  accent,
  children,
}: PageIntroProps) {
  return (
    <section className="relative mx-auto max-w-[1240px] overflow-hidden px-4 pt-10 pb-8 sm:px-6 lg:px-8 lg:pt-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 0.4, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="absolute inset-x-0 top-0 h-full"
          style={{
            background: `radial-gradient(420px circle at 82% 0%, ${accent}14, transparent 70%)`,
          }}
        />
        <span className="header-sparkle absolute top-0 right-0 hidden font-display text-[170px] leading-none font-extrabold text-ink/10 select-none sm:block lg:right-8 lg:text-[220px]">
          ✦
        </span>
      </div>

      <motion.span
        initial={{ opacity: 0, y: 10, scale: 0.8, rotate: -8 }}
        animate={{ opacity: 1, y: 0, scale: 1, rotate: -2 }}
        transition={{ type: "spring", stiffness: 260, damping: 18 }}
        className="sticker"
        style={{ backgroundColor: accent }}
      >
        {kicker}
      </motion.span>

      <motion.h1
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="relative mt-5 max-w-4xl font-display text-[clamp(38px,6vw,68px)] leading-[0.98] font-extrabold tracking-[-0.035em] text-ink"
      >
        {title}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.24 }}
        className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
      >
        {description}
      </motion.p>

      {children && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.32 }}
        >
          {children}
        </motion.div>
      )}
    </section>
  );
}
