window.TOLL = {
  asOf: "2026-12-16",
  meta: {
    asOf: "2026-12-16",
    disclaimer: "Linkage is not proven sole causation. Category spines (NHTSA SGO vehicles, compiled chatbot research) set the subcounters. Named cards are evidence, not extra additions on top of those spines. 737 MAX / MCAS is tracked but excluded from the headline unless the visitor toggles it on. Floor = smallest sourced total we can defend today."
  },
  headline: {
    linkedHigh: 225
  },
  overall: {
    war: 5,
    civil: 136,
    floor: 141
  },
  categories: [
    { id: "vehicles", short: "VEHICLES", count: 71, color: "#e74c3c", tone: "NHTSA SGO ADAS/ADS fatalities (spine)" },
    { id: "chatbots", short: "CHATBOTS", count: 35, color: "#9b59b6", tone: "Compiled chatbot/LLM research (spine)" },
    { id: "robots", short: "ROBOTS", count: 20, color: "#3498db", tone: "Industrial robot incidents" },
    { id: "military", short: "AUTO-WEAPONS", count: 5, color: "#2c3e50", tone: "Autonomous weapons" },
    { id: "hitl", short: "HITL", count: 5, color: "#f39c12", tone: "Human-in-the-loop AI targets" },
    { id: "medical", short: "MEDICAL", count: 5, color: "#1abc9c", tone: "Medical algorithm incidents" }
  ],
  cases: [
    {
      date: "2026-10-31",
      category: "vehicles",
      fatalities: 1,
      title: "Tesla Model Y on Autopilot/FSD crosses into oncoming traffic, kills 12-year-old passenger",
      location: "De Leon Springs, Florida, USA",
      status: "NHTSA SGO reported; part of 71 spine",
      grade: "B",
      summary: "A 2024 Tesla Model Y traveling west on State Road 40 crossed into the path of an oncoming pickup truck on Halloween 2026, killing a 12-year-old boy riding as a passenger. Tesla's report to NHTSA under Standing General Order 2021-01 lists engagement status as Verified Engaged (Autopilot or Full Self-Driving). This incident is already included in the NHTSA SGO vehicles spine of 71; named here as evidence only.",
      sources: [
        { name: "Electrek", url: "https://electrek.co/2026/12/15/tesla-autopilot-fsd-crash-killed-12-year-old-de-leon-springs/" },
        { name: "NHTSA SGO", url: "https://www.nhtsa.gov/laws-regulations/standing-general-order-crash-reporting" }
      ]
    },
    {
      date: "2026-10",
      category: "vehicles",
      fatalities: 1,
      title: "Tesla Model Y lane departure into fixed object at 71 mph, Autopilot/FSD verified engaged",
      location: "Nokomis, Florida, USA",
      status: "NHTSA SGO reported; part of 71 spine",
      grade: "B",
      summary: "A 2026 Tesla Model Y departed its lane and struck a fixed object at a reported 71 mph in Nokomis, Florida, in October 2026. Tesla reported the system as Verified Engaged with EDR and video available. Included in the latest NHTSA release that brings the cumulative SGO fatality total to 71. Named as evidence; not added to category count.",
      sources: [
        { name: "Electrek", url: "https://electrek.co/2026/12/15/tesla-autopilot-fsd-crash-killed-12-year-old-de-leon-springs/" },
        { name: "AutoPilotWatch", url: "https://www.autopilotwatch.com/fatalities" }
      ]
    }
  ]
};
