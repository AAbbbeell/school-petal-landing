export type NavSubLink = {
  label: string;
  href: string;
};

export type NavSection = {
  label: string;
  href: string;
  subLinks?: NavSubLink[];
};

import { FEATURE_ANCHORS, toHomeHash } from "@/lib/featureAnchors";

export const navLinks: NavSection[] = [
  {
    label: "E-Learning",
    href: toHomeHash(FEATURE_ANCHORS.eLearningAi),
    subLinks: [
      { label: "Manage Lesson Notes", href: toHomeHash(FEATURE_ANCHORS.eLearningAi) },
      { label: "Read Lesson Notes", href: toHomeHash(FEATURE_ANCHORS.eLearningAi) },
      { label: "Manage Assignments", href: toHomeHash(FEATURE_ANCHORS.eLearningAi) },
      { label: "My Assignments", href: toHomeHash(FEATURE_ANCHORS.eLearningAi) },
      { label: "Grade Assignments", href: toHomeHash(FEATURE_ANCHORS.eLearningAi) },
      { label: "Games & Activities", href: toHomeHash(FEATURE_ANCHORS.eLearningAi) },
      { label: "AI Tutor", href: "/#ai-tutor" },
    ],
  },
  {
    label: "Student Management",
    href: toHomeHash(FEATURE_ANCHORS.studentManagement),
    subLinks: [
      { label: "Student Management", href: toHomeHash(FEATURE_ANCHORS.studentManagement) },
      { label: "Parents & Guardians", href: toHomeHash(FEATURE_ANCHORS.parentPortal) },
      { label: "Counsellor Live Chat", href: "/#contact" },
    ],
  },
  {
    label: "HR & Payroll",
    href: toHomeHash(FEATURE_ANCHORS.hrPayroll),
    subLinks: [
      { label: "Employee Management", href: toHomeHash(FEATURE_ANCHORS.hrPayroll) },
      { label: "Run Payroll", href: toHomeHash(FEATURE_ANCHORS.hrPayroll) },
      { label: "Deduction Types", href: toHomeHash(FEATURE_ANCHORS.hrPayroll) },
      { label: "Post Employee Deductions", href: toHomeHash(FEATURE_ANCHORS.hrPayroll) },
      { label: "Payroll Summary", href: toHomeHash(FEATURE_ANCHORS.hrPayroll) },
      { label: "Payroll Broadsheet", href: toHomeHash(FEATURE_ANCHORS.hrPayroll) },
      { label: "Generate Payslips", href: toHomeHash(FEATURE_ANCHORS.hrPayroll) },
    ],
  },
  {
    label: "Stock Management",
    href: toHomeHash(FEATURE_ANCHORS.stockPos),
    subLinks: [
      { label: "Stock Summary", href: toHomeHash(FEATURE_ANCHORS.stockPos) },
      { label: "Stock Point of Sale", href: toHomeHash(FEATURE_ANCHORS.stockPos) },
      { label: "Stock Sales History", href: toHomeHash(FEATURE_ANCHORS.stockPos) },
      { label: "Students Stock Records", href: toHomeHash(FEATURE_ANCHORS.stockPos) },
    ],
  },
  {
    label: "Exams & Results",
    href: toHomeHash(FEATURE_ANCHORS.examsResults),
    subLinks: [
      { label: "Exams Settings", href: toHomeHash(FEATURE_ANCHORS.examsResults) },
      { label: "Manage / Process Results", href: toHomeHash(FEATURE_ANCHORS.examsResults) },
      { label: "Student Results", href: toHomeHash(FEATURE_ANCHORS.examsResults) },
      { label: "Print Student Results", href: toHomeHash(FEATURE_ANCHORS.examsResults) },
      { label: "Manage Result PINs", href: toHomeHash(FEATURE_ANCHORS.examsResults) },
    ],
  },
  {
    label: "Accounts & Vouchers",
    href: toHomeHash(FEATURE_ANCHORS.feeFinance),
    subLinks: [
      { label: "Payment Voucher", href: toHomeHash(FEATURE_ANCHORS.feeFinance) },
      { label: "Payment Voucher List", href: toHomeHash(FEATURE_ANCHORS.feeFinance) },
      { label: "Payment Recipients", href: toHomeHash(FEATURE_ANCHORS.feeFinance) },
      { label: "Budget Management", href: toHomeHash(FEATURE_ANCHORS.feeFinance) },
      { label: "Budget Performance", href: toHomeHash(FEATURE_ANCHORS.feeFinance) },
      { label: "Expense Summary", href: toHomeHash(FEATURE_ANCHORS.feeFinance) },
      { label: "Payment Methods / Bank", href: toHomeHash(FEATURE_ANCHORS.feeFinance) },
      { label: "Expense Accounts", href: toHomeHash(FEATURE_ANCHORS.feeFinance) },
      { label: "Set Student Fees", href: toHomeHash(FEATURE_ANCHORS.feeFinance) },
      { label: "Receive Fees Payment", href: toHomeHash(FEATURE_ANCHORS.feeFinance) },
      { label: "Fee Payment Records", href: toHomeHash(FEATURE_ANCHORS.feeFinance) },
      { label: "Fee Type Summary", href: toHomeHash(FEATURE_ANCHORS.feeFinance) },
      { label: "Student Fees Ledger", href: toHomeHash(FEATURE_ANCHORS.feeFinance) },
      { label: "General Fees Ledger", href: toHomeHash(FEATURE_ANCHORS.feeFinance) },
      { label: "Debtors Report", href: toHomeHash(FEATURE_ANCHORS.feeFinance) },
    ],
  },
  {
    label: "Live Support",
    href: "/#contact",
    subLinks: [
      { label: "Chat with Counselor", href: "/#contact" },
      { label: "Counselor Console", href: "/#contact" },
    ],
  },
];