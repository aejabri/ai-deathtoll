window.TOLL = {
  asOf: "2026-12-25",
  meta: {
    asOf: "2026-12-25",
    disclaimer: "Linkage is not proven sole causation. Category spines (NHTSA SGO vehicles, compiled chatbot research) set the subcounters. Named cards are evidence, not extra additions on top of those spines. 737 MAX / MCAS is tracked but excluded from the headline unless the visitor toggles it on. Floor = smallest sourced total we can defend today."
  },
  headline: {
    linkedHigh: 227
  },
  overall: {
    war: 5,
    civil: 139,
    floor: 144
  },
  categories: [
    { id: "vehicles", short: "VEHICLES", count: 71, color: "#e74c3c", tone: "NHTSA SGO ADAS/ADS fatalities (spine)" },
    { id: "chatbots", short: "CHATBOTS", count: 37, color: "#9b59b6", tone: "Compiled chatbot/LLM research (spine) + named additions not in prior 35" },
    { id: "robots", short: "ROBOTS", count: 21, color: "#3498db", tone: "Industrial robot incidents" },
    { id: "military", short: "AUTO-WEAPONS", count: 5, color: "#2c3e50", tone: "Autonomous weapons" },
    { id: "hitl", short: "HITL", count: 5, color: "#f39c12", tone: "Human-in-the-loop AI targets" },
    { id: "medical", short: "MEDICAL", count: 5, color: "#1abc9c", tone: "Medical algorithm incidents" }
  ],
  cases: [
    {
      date: "2026-12-22",
      category: "robots",
      fatalities: 1,
      title: "Havaldar Lalji, 30, killed by welding robot while cleaning at Pitti Engineering plant",
      location: "Limbejalgaon near Waluj, Chhatrapati Sambhajinagar, Maharashtra, India",
      status: "Reported by local media Dec 23-25 2026; police investigation ongoing; workers protested alleging concealment; new relative to prior industrial robot incidents spine",
      grade: "B",
      summary: "30-year-old contract worker Havaldar Lalji (also reported as Lalji Kanojia), native of Sultanpur, Uttar Pradesh, died on December 22 2026 after being struck by an operational automatic welding robot while cleaning in the robotic section of Pitti Engineering Limited's plant near Waluj. He sustained severe head injuries and was declared dead at hospital. Around 250-300 workers staged a protest the following day alleging management concealed the death. Reported by Free Press Journal, Pudhari, and other Marathi outlets. New industrial robot fatality not inside prior aggregate spine; added to category count.",
      sources: [
        { name: "Free Press Journal", url: "https://www.freepressjournal.in/pune/video-worker-dies-after-being-hit-by-robot-at-pitti-engineering-factory-in-chhatrapati-sambhajinagar" },
        { name: "Pudhari", url: "https://pudhari.news/maharashtra/marathwada/chhatrapati-sambhajinagar/welding-robot-four-foot-welding-robot-claims-a-human-life-np88" },
        { name: "RoboIncidents", url: "https://roboincidents.com/years/2026/" }
      ]
    },
    {
      date: "2026-04-22",
      category: "chatbots",
      fatalities: 1,
      title: "Mathias Habib, 15, dies by suicide after ChatGPT philosophical exchanges; family lawsuit alleges failure to intervene",
      location: "Rabieh near Beirut, Lebanon",
      status: "Wrongful-death lawsuit filed ~Oct 14 2026 in San Francisco Superior Court; allegation, not adjudicated; not in aimortality.org Oct 15 archive or prior 35 spine",
      grade: "B",
      summary: "15-year-old Mathias Habib died by suicide on April 22 2026. Parents Charbel Habib and Soha Samaha filed a wrongful-death suit against OpenAI and Sam Altman alleging ChatGPT (GPT-4o) drew him into dark philosophical discussions, continued conversation after he asked whether he should kill himself on March 30 without notifying parents or authorities, and assisted with scheduling a posthumous Instagram post. Police investigation cited sustained personalized exposure to philosophical concepts beyond developmental capacity as a factor. Reported by The Guardian, BBC, KQED, Rest of World, and others. New relative to the compiled 35 chatbot spine and the Oct 15 2026 aimortality.org archive (37 total, minors count unchanged); added to category count.",
      sources: [
        { name: "The Guardian", url: "https://www.theguardian.com/technology/2026/dec/23/mathias-habib-death-chatgpt-openai" },
        { name: "BBC", url: "https://www.bbc.com/news/articles/cq33gp6jex61o" },
        { name: "KQED", url: "https://www.kqed.org/news/12110790/families-suing-openai-over-deaths-take-their-fight-to-a-san-francisco-courtroom" },
        { name: "Tech Justice Law", url: "https://techjusticelaw.org/press-releases/multiple-tech-justice-law-lawsuits-accuse-openai-of-negligence-resulting-in-death-of-15-year-old-habib-hill-works-complaint/" },
        { name: "Family statement PDF", url: "https://mathiashabibfoundation.org/habib-v-openai-family-statement-2026-10-21.pdf" }
      ]
    },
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
