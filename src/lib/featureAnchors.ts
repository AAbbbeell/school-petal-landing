export const FEATURE_ANCHORS = {
  adminDashboard: "feature-admin-dashboard",
  studentManagement: "feature-student-management",
  feeFinance: "feature-fee-finance",
  eLearningAi: "feature-e-learning-ai",
  examsResults: "feature-exams-results",
  hrPayroll: "feature-hr-payroll",
  stockPos: "feature-stock-pos",
  parentPortal: "feature-parent-portal",
} as const;

export const toHomeHash = (anchorId: string) => `/#${anchorId}`;