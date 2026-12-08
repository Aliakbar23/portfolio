import { useEffect } from "react";
import { MotionConfig, motion } from "motion/react";
import Footer from "./components/Footer";
import LiveStats from "./components/LiveStats";
import Navbar from "./components/Navbar";
import ApkPage from "./pages/ApkPage";
import HomePage from "./pages/HomePage";
import KuliahPage from "./pages/KuliahPage";
import SkillsPage from "./pages/SkillsPage";
import SourceCodePage from "./pages/SourceCodePage";
import portfolioData from "./portfolio.json";
import { navigate, useRoute, type RouteId } from "./router";
import type { PortfolioData } from "./types";

const PAGE_TITLES: Record<RouteId, string> = {
  home: "Aliakbar (MAARB) · Portofolio Informatika",
  kuliah: "Kuliah · Aliakbar (MAARB)",
  "source-code": "Source Code · Aliakbar (MAARB)",
  skill: "Skill Library · Aliakbar (MAARB)",
  apk: "APK & Apps · Aliakbar (MAARB)",
};

export default function App() {
  const route = useRoute();
  const { profile, semesters } = portfolioData as PortfolioData;
  const tiktokUrl = profile.tiktokUrl ?? "https://www.tiktok.com/@maarb_p";

  useEffect(() => {
    document.title = PAGE_TITLES[route];
  }, [route]);

  return (
    <MotionConfig reducedMotion="user">
      <div
        id="top"
        className="relative min-h-screen overflow-x-clip bg-[#080A12] text-ink"
      >
        <div
          aria-hidden="true"
          className="studio-grid-bg pointer-events-none fixed inset-0 z-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0"
          style={{
            background:
              "radial-gradient(560px circle at 12% 8%, rgba(198, 242, 78, 0.075), transparent 70%), radial-gradient(520px circle at 88% 18%, rgba(255, 122, 198, 0.065), transparent 70%), radial-gradient(480px circle at 50% 92%, rgba(34, 211, 238, 0.05), transparent 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="studio-grain pointer-events-none fixed inset-0 z-40"
        />

        <Navbar
          profileName={profile.name}
          githubUrl={profile.github}
          tiktokUrl={tiktokUrl}
          activeRoute={route}
          onNavigate={navigate}
        />

        <motion.main
          key={route}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="relative z-10"
        >
          {route === "home" && (
            <HomePage
              profile={profile}
              semesters={semesters}
              onNavigate={navigate}
            />
          )}
          {route === "kuliah" && (
            <KuliahPage semesters={semesters} />
          )}
          {route === "source-code" && <SourceCodePage tiktokUrl={tiktokUrl} />}
          {route === "skill" && <SkillsPage />}
          {route === "apk" && <ApkPage tiktokUrl={tiktokUrl} />}
        </motion.main>

        <Footer profile={profile} onNavigate={navigate} />
        <LiveStats />
      </div>
    </MotionConfig>
  );
}
