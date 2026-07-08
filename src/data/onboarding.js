const onboardingRecords = [
  {
    id: 1,
    name: "Deepa Rai",
    position: "Content Strategist",
    department: "Marketing",
    startDate: "2026-06-15",
    stage: "Training in Progress",
    progress: 60,
  },
  {
    id: 2,
    name: "Sagar Dhakal",
    position: "Logistics Coordinator",
    department: "Operations",
    startDate: "2026-06-22",
    stage: "Orientation Scheduled",
    progress: 30,
  },
  {
    id: 3,
    name: "Utsav Bhandari",
    position: "Social Media Manager",
    department: "Marketing",
    startDate: "2026-07-01",
    stage: "Documents Pending",
    progress: 10,
  },
  {
    id: 4,
    name: "Nisha Karki",
    position: "Recruitment Specialist",
    department: "Human Resources",
    startDate: "2026-07-10",
    stage: "Documents Pending",
    progress: 5,
  },
  {
    id: 5,
    name: "Anjali Gurung",
    position: "HR Generalist",
    department: "Human Resources",
    startDate: "2026-06-08",
    stage: "Completed",
    progress: 100,
  },
];

export const onboardingStages = [
  "Documents Pending",
  "Orientation Scheduled",
  "Training in Progress",
  "Completed",
];

export const checklistItems = [
  { id: 1, label: "Submit ID proof and work authorization", done: false },
  { id: 2, label: "Complete bank details for payroll", done: false },
  { id: 3, label: "Sign offer letter and policies", done: false },
  { id: 4, label: "IT setup — laptop and email access", done: false },
  { id: 5, label: "Schedule orientation session", done: false },
  { id: 6, label: "Assign onboarding buddy", done: false },
];

export default onboardingRecords;
