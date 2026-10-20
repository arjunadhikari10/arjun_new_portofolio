export const education = [
  { year: "2022–2026", title: "Pulchowk Campus, IOE", detail: "Bachelor of Engineering in Civil Engineering — Tribhuvan University • 74.02% (First Division)" },
  { year: "2019–2021", title: "SOS Hermann Gmeiner Higher Secondary School", detail: "National Examination Board (+2) — Pokhara, Nepal • CGPA: 3.78" },
  { year: "2019", title: "Dhawalagiri Boarding School", detail: "Secondary Education Examination (SEE) — Kaski, Nepal • GPA: 3.85" },
];

export const professionalExperience = [
  { title: "Engineer", org: "Central Material Testing Laboratory and Consultancy Services (CMTL)", year: "Jun 2026–Present", description: "Site coordination; standard penetration testing (SPT), shear testing, California bearing ratio (CBR), electrical resistivity tomography (ERT), liquid and plastic limits (LL/PL), and ultrasonic pulse velocity testing.", badge: "Current" },
  { title: "Research Intern", org: "Nepal Academy of Science and Technology (NAST)", year: "Dec 2025–Feb 2026", description: "Investigated landslides along the Kaligandaki Corridor.", badge: "Completed" },
];

export type ResearchStatus = "under-review" | "under-revision" | "preparation" | "ongoing" | "unspecified";
interface Research {
  status: ResearchStatus;
  title: string;
  description: string;
  authors?: string;
  funding?: string;
  supervisor?: string;
  extra?: string;
}

export const researchItems: Research[] = [
  {
    status: "under-review",
    title: "Quantifying Groundwater Recharge and Depletion along an Urban-Peri-Urban Transect in the Kathmandu Valley, Nepal: Evidence from Multi-Season Well Monitoring and Seepage Modeling",
    description: "Multi-season well monitoring and seepage modeling to quantify groundwater recharge and depletion across Kathmandu Valley's urban–peri-urban transect.",
    authors: "Aakriti Thapa, Arjun Adhikari, Prajwal Timsina, Dr. Bhim Kumar Dahal",
    extra: "PLOS Sustainability and Transformation • Under review",
  },
  {
    status: "preparation",
    title: "Integrated Hydro-Mechanical Modeling and Runout Assessment of the Gyapche Landslide, Nepal",
    description: "Integrated hydro-mechanical modeling and runout assessment, building on geotechnical field investigation, geological mapping, GIS-based terrain analysis, and slope stability assessment.",
    authors: "Arjun Adhikari, Aakriti Thapa, Anmol Karki, Ashok Khatri, Dr. Basanta Raj Adhikari",
    supervisor: "Asst. Prof. Dr. Basanta Raj Adhikari",
    extra: "Manuscript preparation • Ongoing",
  },
  {
    status: "under-revision",
    title: "Landslide Susceptibility Mapping along the B.P. Nagar–Kolti Road Corridor, Nepal, Using an AHP–GIS Approach",
    description: "Landslide susceptibility mapping using the Analytical Hierarchy Process (AHP) and GIS along the B.P. Nagar–Kolti road corridor.",
    authors: "Aakriti Thapa, Arjun Adhikari, Arun Paudel, Abhimanyu Singh, Samundra Kandel",
    extra: "Manuscript under revision • Geomandu 2027 (under review)",
  },
  {
    status: "under-revision",
    title: "Potential GLOF Initiation Pathways at Tsho Rolpa Glacial Lake, Nepal: A Scenario-Based Multiphase Modelling Approach Using r.avaflow",
    description: "Four scenarios modelled using multiphase r.avaflow simulations: three impact-generated GLOF scenarios (Loc-A, Loc-B, Loc-C) and one direct moraine-dam failure scenario (Loc-D).",
    authors: "Arjun Adhikari, Aakriti Thapa, Dr. Basanta Raj Adhikari",
    extra: "Manuscript under revision • Geomandu 2027 (under review)",
  },
  {
    status: "preparation",
    title: "Optimum Ground-Anchor Inclination and Comparative Performance of Anchored and Braced Sheet-Pile Excavations in Kathmandu Valley",
    description: "Investigation of optimum ground-anchor inclination and the comparative performance of anchored and braced sheet-pile excavations.",
    authors: "Arjun Adhikari, Aakriti Thapa, Arun Paudel, Dinesh Malviya",
    extra: "Manuscript preparation • Ongoing",
  },
  {
    status: "under-revision",
    title: "Real-Time Adaptive Traffic Signal Control Using YOLO-based Computer Vision for Heterogeneous Urban Traffic",
    description: "YOLO-based computer vision for real-time adaptive signal control in heterogeneous urban traffic.",
    authors: "Arjun Adhikari, Aakriti Thapa, Ashok Neupane, Anurag Sah",
    extra: "Manuscript under revision • InJET-InDev (under review)",
  },
  {
    status: "unspecified",
    title: "Reconstructing the August 2026 Langtang Lirung Ice-Rock Avalanche and Cascading Flash Flood, Nepal: A Multiphase Mass-Flow Simulation from Lendhe Khola to Syabrubesi",
    description: "Multiphase mass-flow simulation reconstructing the ice-rock avalanche and cascading flash flood from Lendhe Khola to Syabrubesi.",
    authors: "Arjun Adhikari, Aakriti Thapa, Arun Paudel, Basanta Raj Adhikari",
  },
  {
    status: "ongoing",
    title: "Twin-tunnel-induced ground movements in the lacustrine soils of Kathmandu Valley: a 3D finite element assessment using a field-validated model",
    description: "3D finite element assessment of twin-tunnel-induced ground movements in Kathmandu Valley's lacustrine soils using a field-validated model.",
    extra: "Ongoing",
  },
  {
    status: "ongoing",
    title: "Determining Allowable Exposure Time for Un-Stabilized Road-cut Slopes in Mountainous Terrain",
    description: "Evaluates time-dependent stability under variable rainfall, soil properties, slope angle, and groundwater conditions; investigates progressive failure and critical allowable exposure time for safer construction and early mitigation.",
    funding: "Nepal Academy of Science and Technology (NAST)",
    extra: "Research Team Member • 2025–Present",
  },
];