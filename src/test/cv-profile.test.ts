import { describe, expect, it } from "vitest";
import { education, professionalExperience, researchItems } from "../lib/cv-profile";

describe("CV facts", () => {
  it("uses the CV's bachelor's degree dates", () => {
    expect(education[0].year).toBe("2022–2026");
  });
  it("uses the current CMTL employment dates", () => {
    expect(professionalExperience.find(item => item.org.includes("CMTL"))?.year).toBe("Oct 2026–Present");
  });
  it("uses the completed NAST internship dates", () => {
    expect(professionalExperience.find(item => item.title === "Research Intern")?.year).toBe("Dec 2025–Feb 2026");
  });
  it("keeps the groundwater manuscript under review rather than published", () => {
    expect(researchItems.find(item => item.title.startsWith("Quantifying Groundwater"))?.status).toBe("under-review");
  });
  it("shows the Gyapche manuscript as under review", () => {
    expect(researchItems.find(item => item.title.includes("Gyapche"))?.status).toBe("under-review");
  });
  it("does not claim the avalanche manuscript is submitted", () => {
    expect(researchItems.find(item => item.title.includes("Bhotekoshi"))?.status).toBe("completed");
  });
});