// Mock data for GEM Sigma Coach — Fatima Group / fertilizer manufacturing demo

export type Phase = "Define" | "Measure" | "Analyze" | "Improve" | "Control"
export type PhaseStatus = "Not Started" | "In Progress" | "Ready for Review" | "Approved"
export type Belt = "Yellow Belt" | "Green Belt" | "Black Belt"

export const PHASES: Phase[] = ["Define", "Measure", "Analyze", "Improve", "Control"]

export const brand = {
  name: "GEM Sigma Coach",
  product: "Lean Machine",
  tagline: "AI-guided Lean Six Sigma learning, project coaching and certification readiness",
  client: "Fatima Group",
  sector: "Fertilizer Manufacturing",
}

export const currentParticipant = {
  name: "Ayesha Khan",
  initials: "AK",
  role: "Process Engineer",
  belt: "Green Belt" as Belt,
  department: "Quality Assurance",
  site: "Sadiqabad Plant",
  certReadiness: 78,
  examReadiness: 71,
  coach: "Bilal Ahmed",
  project: {
    id: "LM-204",
    title: "Reduce Lab Testing Turnaround Time",
    currentPhase: "Analyze" as Phase,
    expectedImpact: "PKR 14.2M / yr",
    baseline: "Avg 9.5 hrs per batch",
    target: "Avg 4.0 hrs per batch",
  },
}

export const dmaicProgress: { phase: Phase; status: PhaseStatus; progress: number }[] = [
  { phase: "Define", status: "Approved", progress: 100 },
  { phase: "Measure", status: "Approved", progress: 100 },
  { phase: "Analyze", status: "In Progress", progress: 55 },
  { phase: "Improve", status: "Not Started", progress: 0 },
  { phase: "Control", status: "Not Started", progress: 0 },
]

export const pendingTasks = [
  { id: 1, title: "Complete Fishbone (Ishikawa) diagram", phase: "Analyze", due: "Today", priority: "high" },
  { id: 2, title: "Upload hypothesis test results", phase: "Analyze", due: "Tomorrow", priority: "high" },
  { id: 3, title: "Review measurement system analysis with coach", phase: "Measure", due: "In 2 days", priority: "med" },
  { id: 4, title: "Draft root cause summary", phase: "Analyze", due: "In 3 days", priority: "med" },
]

export const upcomingTollgate = {
  phase: "Analyze" as Phase,
  date: "Thu, 18 Jun",
  time: "10:30 AM",
  reviewer: "Bilal Ahmed (Master Black Belt)",
  readiness: 64,
}

export const examTopics = [
  { topic: "DMAIC Roadmap", mastery: 88 },
  { topic: "Lean Tools", mastery: 74 },
  { topic: "Data Collection", mastery: 69 },
  { topic: "Root Cause Analysis", mastery: 58 },
  { topic: "Control Plans", mastery: 52 },
]

export const practiceQuizzes = [
  { id: 1, title: "DMAIC Fundamentals", questions: 20, best: 92, status: "Mastered" },
  { id: 2, title: "Measure Phase & MSA", questions: 15, best: 78, status: "In Progress" },
  { id: 3, title: "Hypothesis Testing", questions: 18, best: 64, status: "Needs Work" },
  { id: 4, title: "Control Plans & SPC", questions: 16, best: 0, status: "Not Started" },
]

export const suggestedPrompts = [
  "Help me write a measurable problem statement",
  "Which tool should I use in the Analyze phase?",
  "Review my project charter",
  "Prepare me for my Green Belt exam",
  "Explain SIPOC using a fertilizer plant example",
]

export const chatSeed: { role: "coach" | "user"; text: string }[] = [
  {
    role: "coach",
    text: "Hi Ayesha — you're in the Analyze phase of the Lab Testing Turnaround project. I can help you select the right tools, review evidence, or prep for your Green Belt exam. What would you like to work on?",
  },
  {
    role: "user",
    text: "Which tool should I use to find the root cause of the testing delays?",
  },
  {
    role: "coach",
    text: "For your Analyze phase, start with a Fishbone (Ishikawa) diagram across the 6M categories (Man, Machine, Method, Material, Measurement, Mother Nature). For the lab turnaround, focus on Method (sample queueing, calibration waits) and Machine (spectrometer downtime). Then validate the top causes with a Pareto chart and a 2-sample t-test on shift-level data. Want me to draft the cause categories for a fertilizer QA lab?",
  },
]

export const aiContext = {
  phase: "Analyze" as Phase,
  recommendedTools: ["Fishbone Diagram", "Pareto Chart", "Hypothesis Testing (2-sample t)", "Process Map"],
  missingEvidence: ["Hypothesis test output", "Root cause summary", "Validated Pareto chart"],
  nextBestAction: "Complete the Fishbone diagram and validate the top 2 causes before your tollgate on Thu, 18 Jun.",
}

export const phaseDetails: Record<
  Phase,
  {
    objective: string
    checklist: { label: string; done: boolean }[]
    templates: string[]
    status: PhaseStatus
    coachComment: string
  }
> = {
  Define: {
    objective: "Define the problem, scope, goal and business case for the improvement project.",
    checklist: [
      { label: "Project charter approved", done: true },
      { label: "SIPOC completed", done: true },
      { label: "Voice of Customer captured", done: true },
      { label: "Stakeholder map finalised", done: true },
    ],
    templates: ["Project Charter", "SIPOC Diagram", "Stakeholder Analysis"],
    status: "Approved",
    coachComment: "Strong charter. Business case is well quantified — approved to proceed.",
  },
  Measure: {
    objective: "Quantify the current process performance and establish a reliable baseline.",
    checklist: [
      { label: "Data collection plan created", done: true },
      { label: "Measurement system analysis (MSA)", done: true },
      { label: "Baseline metric established", done: true },
      { label: "Process capability calculated", done: true },
    ],
    templates: ["Data Collection Plan", "MSA Worksheet", "Process Capability Report"],
    status: "Approved",
    coachComment: "Baseline of 9.5 hrs is well documented. Good MSA — Gage R&R under 10%.",
  },
  Analyze: {
    objective: "Identify and validate the root causes of the performance gap.",
    checklist: [
      { label: "Process map / value stream", done: true },
      { label: "Fishbone diagram", done: false },
      { label: "Pareto analysis", done: true },
      { label: "Hypothesis testing", done: false },
      { label: "Root cause validation", done: false },
    ],
    templates: ["Fishbone Diagram", "Pareto Chart", "Hypothesis Test Log"],
    status: "In Progress",
    coachComment: "Pareto looks good. Please complete the Fishbone and validate the top 2 causes statistically.",
  },
  Improve: {
    objective: "Develop, pilot and implement solutions that address the validated root causes.",
    checklist: [
      { label: "Solution brainstorming", done: false },
      { label: "Solution selection matrix", done: false },
      { label: "Pilot plan", done: false },
      { label: "FMEA on proposed solution", done: false },
    ],
    templates: ["Solution Selection Matrix", "Pilot Plan", "FMEA"],
    status: "Not Started",
    coachComment: "Awaiting Analyze phase completion.",
  },
  Control: {
    objective: "Sustain the gains with controls, monitoring and standardised processes.",
    checklist: [
      { label: "Control plan", done: false },
      { label: "SPC charts established", done: false },
      { label: "Standard operating procedure updated", done: false },
      { label: "Handover to process owner", done: false },
    ],
    templates: ["Control Plan", "SPC Chart", "Updated SOP"],
    status: "Not Started",
    coachComment: "Awaiting Improve phase completion.",
  },
}

export const charterData = {
  title: "Reduce Lab Testing Turnaround Time",
  businessProblem:
    "The QA lab at the Sadiqabad plant is taking too long to release batch test results, delaying product dispatch and tying up working capital in held inventory.",
  problemStatement:
    "Between Jan and Apr 2026, average lab testing turnaround time for urea batches was 9.5 hours against a target of 4.0 hours, causing an average of 11 delayed dispatches per week.",
  goalStatement: "Reduce average lab testing turnaround time from 9.5 hours to 4.0 hours by 30 Sep 2026.",
  scope: "Urea batch testing process — from sample receipt at the QA lab to result release in the LIMS. Excludes sampling at the production floor.",
  processOwner: "Hina Raza, QA Lab Manager",
  projectSponsor: "Imran Sheikh, Plant Director",
  expectedBenefit: "PKR 14.2M / year from reduced held inventory and avoided dispatch delays.",
  baselineMetric: "9.5 hours average turnaround",
  targetMetric: "4.0 hours average turnaround",
}

export const charterAiSuggestions = [
  {
    field: "Problem Statement",
    severity: "good" as const,
    text: "Strong — includes timeframe, magnitude, baseline and business consequence. Specific and measurable.",
  },
  {
    field: "Goal Statement",
    severity: "warn" as const,
    text: "Consider adding the % improvement (58% reduction) to strengthen the SMART framing.",
  },
  {
    field: "Scope",
    severity: "good" as const,
    text: "Clear in/out boundaries. Good use of process start and end points.",
  },
  {
    field: "Expected Benefit",
    severity: "warn" as const,
    text: "Quantified well. Recommend splitting hard savings vs soft (working-capital) savings for the sponsor.",
  },
]

export const tollgateChecklist = {
  phase: "Analyze" as Phase,
  aiScore: 64,
  coachStatus: "Pending Review" as const,
  items: [
    { label: "Process map / value stream completed", done: true },
    { label: "Pareto analysis with top causes identified", done: true },
    { label: "Fishbone diagram across 6M", done: false },
    { label: "Hypothesis testing on top 2 causes", done: false },
    { label: "Root cause validation documented", done: false },
    { label: "Updated project storyboard", done: true },
  ],
}

// Coach dashboard data
export const coach = {
  name: "Bilal Ahmed",
  initials: "BA",
  title: "Master Black Belt",
  participants: 14,
  submissionsWaiting: 5,
  atRisk: 3,
  certReady: 4,
}

export const coachPhaseDistribution = [
  { phase: "Define", count: 3 },
  { phase: "Measure", count: 4 },
  { phase: "Analyze", count: 3 },
  { phase: "Improve", count: 2 },
  { phase: "Control", count: 2 },
]

export const aiFlaggedIssues = [
  { id: 1, project: "Reduce Bagging Line Downtime", issue: "Goal statement not measurable", severity: "high" },
  { id: 2, project: "Improve Procurement Cycle Time", issue: "Baseline data older than 90 days", severity: "med" },
  { id: 3, project: "Reduce Steam Loss", issue: "MSA missing for key metric", severity: "high" },
]

export const projects = [
  {
    id: "LM-204",
    name: "Reduce Lab Testing Turnaround Time",
    department: "Quality Assurance",
    belt: "Green Belt" as Belt,
    lead: "Ayesha Khan",
    phase: "Analyze" as Phase,
    status: "In Progress" as PhaseStatus,
    impact: "PKR 14.2M",
    coach: "Bilal Ahmed",
    lastActivity: "2 hrs ago",
    nextAction: "Complete Fishbone diagram",
    risk: "on-track",
  },
  {
    id: "LM-198",
    name: "Reduce Bagging Line Downtime",
    department: "Production",
    belt: "Green Belt" as Belt,
    lead: "Usman Tariq",
    phase: "Measure" as Phase,
    status: "Ready for Review" as PhaseStatus,
    impact: "PKR 22.8M",
    coach: "Bilal Ahmed",
    lastActivity: "5 hrs ago",
    nextAction: "Coach to review Measure tollgate",
    risk: "at-risk",
  },
  {
    id: "LM-187",
    name: "Improve Procurement Cycle Time",
    department: "Supply Chain",
    belt: "Black Belt" as Belt,
    lead: "Sana Malik",
    phase: "Improve" as Phase,
    status: "In Progress" as PhaseStatus,
    impact: "PKR 31.5M",
    coach: "Bilal Ahmed",
    lastActivity: "1 day ago",
    nextAction: "Run solution pilot",
    risk: "on-track",
  },
  {
    id: "LM-176",
    name: "Reduce Steam Loss",
    department: "Utilities",
    belt: "Black Belt" as Belt,
    lead: "Kamran Iqbal",
    phase: "Analyze" as Phase,
    status: "In Progress" as PhaseStatus,
    impact: "PKR 41.0M",
    coach: "Nadia Farooq",
    lastActivity: "3 hrs ago",
    nextAction: "Validate root causes",
    risk: "at-risk",
  },
  {
    id: "LM-165",
    name: "Improve Inventory Accuracy",
    department: "Warehouse",
    belt: "Yellow Belt" as Belt,
    lead: "Fahad Riaz",
    phase: "Control" as Phase,
    status: "Ready for Review" as PhaseStatus,
    impact: "PKR 9.6M",
    coach: "Nadia Farooq",
    lastActivity: "6 hrs ago",
    nextAction: "Finalise control plan",
    risk: "on-track",
  },
  {
    id: "LM-152",
    name: "Reduce Maintenance Work Order Backlog",
    department: "Maintenance",
    belt: "Green Belt" as Belt,
    lead: "Zara Sheikh",
    phase: "Define" as Phase,
    status: "In Progress" as PhaseStatus,
    impact: "PKR 12.3M",
    coach: "Bilal Ahmed",
    lastActivity: "1 day ago",
    nextAction: "Finalise project charter",
    risk: "on-track",
  },
]

export const reviewProject = {
  id: "LM-198",
  name: "Reduce Bagging Line Downtime",
  team: "Production — Line 3",
  lead: "Usman Tariq",
  belt: "Green Belt" as Belt,
  phase: "Measure" as Phase,
  summary:
    "Bagging Line 3 experiences frequent unplanned stoppages, reducing output and OEE. The team has established a baseline and is submitting the Measure phase for tollgate review.",
  evidence: [
    { name: "Data Collection Plan.xlsx", type: "Template", status: "Submitted" },
    { name: "MSA Worksheet.xlsx", type: "Template", status: "Submitted" },
    { name: "Baseline Downtime Pareto.png", type: "Evidence", status: "Submitted" },
    { name: "Process Capability Report.pdf", type: "Template", status: "Submitted" },
  ],
  aiReview: {
    score: 82,
    strengths: ["Clear baseline (18% downtime)", "Gage R&R within tolerance", "Good data sufficiency (4 weeks)"],
    concerns: ["Goal statement not fully measurable", "No stratification by shift"],
  },
}

// Management dashboard
export const managementStats = {
  totalParticipants: 86,
  activeProjects: 23,
  completedProjects: 17,
  certPipeline: 19,
  estimatedImpact: "PKR 184M",
  ytdRealised: "PKR 96M",
}

export const certPipeline = [
  { belt: "Yellow Belt", inProgress: 12, ready: 6, certified: 24 },
  { belt: "Green Belt", inProgress: 18, ready: 9, certified: 15 },
  { belt: "Black Belt", inProgress: 5, ready: 4, certified: 6 },
]

export const projectsByDept = [
  { dept: "Production", count: 7, impact: 58 },
  { dept: "Quality", count: 5, impact: 34 },
  { dept: "Supply Chain", count: 4, impact: 41 },
  { dept: "Utilities", count: 3, impact: 38 },
  { dept: "Maintenance", count: 4, impact: 13 },
]

export const impactTrend = [
  { month: "Jan", impact: 12 },
  { month: "Feb", impact: 24 },
  { month: "Mar", impact: 38 },
  { month: "Apr", impact: 55 },
  { month: "May", impact: 74 },
  { month: "Jun", impact: 96 },
]

export const phasePortfolio = [
  { phase: "Define", count: 5 },
  { phase: "Measure", count: 6 },
  { phase: "Analyze", count: 5 },
  { phase: "Improve", count: 4 },
  { phase: "Control", count: 3 },
]
