"use client";

import React, { createContext, useContext, ReactNode } from "react";
import {
  education as initialEducation,
  experience as initialExperience,
  projects as initialProjects,
  skills as initialSkills,
  siteConfig as initialSiteConfig,
} from "@/data/portfolio";

export type PortfolioContent = {
  siteConfig: typeof initialSiteConfig;
  projects: typeof initialProjects;
  skills: typeof initialSkills;
  experience: typeof initialExperience;
  education: typeof initialEducation;
};

const STORAGE_KEY = "portfolio-dashboard-state";

const PortfolioContext = createContext<PortfolioContent>({
  siteConfig: initialSiteConfig,
  projects: initialProjects,
  skills: initialSkills,
  experience: initialExperience,
  education: initialEducation,
});

const PortfolioSetContext = createContext<(content: PortfolioContent) => void>(() => {});

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = React.useState<PortfolioContent>(() => {
    if (typeof window === "undefined") {
      return {
        siteConfig: initialSiteConfig,
        projects: initialProjects,
        skills: initialSkills,
        experience: initialExperience,
        education: initialEducation,
      };
    }

    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as PortfolioContent;
        return {
          siteConfig: parsed.siteConfig ?? initialSiteConfig,
          projects: parsed.projects ?? initialProjects,
          skills: parsed.skills ?? initialSkills,
          experience: parsed.experience ?? initialExperience,
          education: parsed.education ?? initialEducation,
        };
      }
    } catch (e) {
      if (typeof window !== "undefined") {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    }

    return {
      siteConfig: initialSiteConfig,
      projects: initialProjects,
      skills: initialSkills,
      experience: initialExperience,
      education: initialEducation,
    };
  });

  const handleSetContent = (newContent: PortfolioContent) => {
    setContent(newContent);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(newContent));
    }
  };

  return (
    <PortfolioContext.Provider value={content}>
      <PortfolioSetContext.Provider value={handleSetContent}>
        {children}
      </PortfolioSetContext.Provider>
    </PortfolioContext.Provider>
  );
}

export function usePortfolioContent(): PortfolioContent {
  return useContext(PortfolioContext);
}

export function useSetPortfolioContent() {
  return useContext(PortfolioSetContext);
}
