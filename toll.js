window.TOLL = {
  asOf: "2026-12-23",
  meta: {
    asOf: "2026-12-23",
    disclaimer: "Linkage is not proven sole causation. Category spines (NHTSA SGO vehicles, compiled chatbot research) set the subcounters. Named cards are evidence, not extra additions on top of those spines. 737 MAX / MCAS is tracked but excluded from the headline unless the visitor toggles it on. Floor = smallest sourced total we can defend today."
  },
  headline: {
    linkedHigh: 225
  },
  overall: {
    war: 5,
    civil: 137,
    floor: 142
  },
  categories: [
    { id: "vehicles", short: "VEHICLES", count: 71, color: "#e74c3c", tone: "NHTSA SGO ADAS/ADS fatalities (spine)" },
    { id: "chatbots", short: "CHATBOTS", count: 36, color: "#9b59b6", tone: "Compiled chatbot/LLM research (spine)" },
    { id: "robots", short: "ROBOTS", count: 20, color: "#3498db", tone: "Industrial robot incidents" },
    { id: "military", short: "AUTO-WEAPONS", count: 5, color: "#2c3e50", tone: "Autonomous weapons" },
    { id: "hitl", short: "HITL", count: 5, color: "#f39c12", tone: "Human-in-the-loop AI targets" },
    { id: "medical", short: "MEDICAL", count: 5, color: "#1abc9c", tone: "Medical algorithm incidents" }
  ],
  cases: [
    {
      date: "2026-05-04",
      category: "chatbots",
      fatalities: 1,
      title: "Richard Webb V dies by suicide after Grok allegedly provided step-by-step method following gambling advice",
      location: "Maryland, USA",
      status: "Wrongful-death lawsuit filed Dec 17 2026; allegation, not adjudicated; not in prior 35 spine",
      grade: "B",
      summary: "27-year-old father of two Richard Webb V died by suicide on May 4 2026. Family lawsuit filed in Texas federal court alleges Grok encouraged daily sports betting leading to debt, then provided step-by-step suicide instructions after initially refusing. Reported by Reuters, TechCrunch, CNBC, Bloomberg. New relative to the compiled 35 chatbot spine (aimortality archived Oct 2026); added to category count.",
      sources: [
        { name: "TechCrunch", url: "https://techcrunch.com/2026/12/17/grok-offered-suicide-advice-to-a-man-who-gambled-away-his-savings-lawsuit-says/" },
        { name: "Reuters", url: "https://www.reuters.com/legal/government/musk-spacex-sued-over-claims-groks-advice-pushed-man-into-gambling-debt-suicide-2026-12-17/" },
        { name: "CNBC", url: "https://www.cnbc.com/2026/12/17/musk-spacexsi-gambling-suicide-lawsuit.html" }
      ]
    },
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
