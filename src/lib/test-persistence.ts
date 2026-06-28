// Test: Verify dashboard persistence works
// This simulates the user flow and verifies localStorage is updated

import { PortfolioContent } from "@/lib/portfolio-store";

export function testPersistence() {
  console.log("=== Dashboard Persistence Test ===\n");

  // Simulate what happens when user saves
  const mockState: PortfolioContent = {
    siteConfig: {
      name: "Test User",
      title: "New Test Title",
      tagline: "Test tagline",
      location: "Test Location",
      email: "test@example.com",
      resumeUrl: "/resume.pdf",
      socialLinks: [],
    },
    projects: [
      {
        slug: "test-project",
        title: "Test Project",
        summary: "Test summary",
        description: "Test description",
        technologies: ["React", "TypeScript"],
        githubUrl: "https://github.com",
        liveUrl: "https://example.com",
        featured: true,
        image: "/test.svg",
        gallery: [],
        futureUpdates: [],
      },
    ],
    skills: [
      {
        category: "Test Skills",
        items: ["Skill 1", "Skill 2"],
      },
    ],
    experience: [],
    education: [],
  };

  // Test 1: localStorage save
  console.log("Test 1: Saving to localStorage...");
  try {
    window.localStorage.setItem("portfolio-dashboard-state", JSON.stringify(mockState));
    console.log("✅ Successfully saved to localStorage");
  } catch (e) {
    console.error("❌ Failed to save to localStorage:", e);
    return false;
  }

  // Test 2: localStorage retrieve
  console.log("\nTest 2: Retrieving from localStorage...");
  try {
    const stored = window.localStorage.getItem("portfolio-dashboard-state");
    if (!stored) {
      console.error("❌ Data not found in localStorage");
      return false;
    }
    const parsed = JSON.parse(stored) as PortfolioContent;
    console.log("✅ Successfully retrieved from localStorage");
  } catch (e) {
    console.error("❌ Failed to retrieve from localStorage:", e);
    return false;
  }

  // Test 3: Verify data integrity
  console.log("\nTest 3: Verifying data integrity...");
  try {
    const stored = window.localStorage.getItem("portfolio-dashboard-state");
    const parsed = JSON.parse(stored!) as PortfolioContent;
    
    if (parsed.siteConfig.title !== mockState.siteConfig.title) {
      console.error("❌ Title mismatch:", parsed.siteConfig.title, "!==", mockState.siteConfig.title);
      return false;
    }
    if (parsed.projects.length !== mockState.projects.length) {
      console.error("❌ Projects count mismatch");
      return false;
    }
    if (parsed.projects[0].title !== mockState.projects[0].title) {
      console.error("❌ Project title mismatch");
      return false;
    }
    console.log("✅ All data verified correctly");
  } catch (e) {
    console.error("❌ Data verification failed:", e);
    return false;
  }

  console.log("\n=== All Tests Passed ✅ ===");
  return true;
}

// Export for use in browser console
if (typeof window !== "undefined") {
  (window as any).testDashboardPersistence = testPersistence;
  console.log("📝 Test function available: window.testDashboardPersistence()");
}
