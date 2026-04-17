export type NavSubLink = {
  label: string;
  href: string;
};

export type NavSection = {
  label: string;
  href: string;
  subLinks?: NavSubLink[];
};

export const navLinks: NavSection[] = [
  {
    label: "E-Learning",
    href: "#ai-tutor",
    subLinks: [
      { label: "Manage Lesson Notes", href: "#features" },
      { label: "Read Lesson Notes", href: "#features" },
      { label: "Manage Assignments", href: "#features" },
      { label: "My Assignments", href: "#features" },
      { label: "Grade Assignments", href: "#features" },
      { label: "Games & Activities", href: "#features" },
      { label: "AI Tutor", href: "#ai-tutor" },
    ],
  },
  {
    label: "Student Management",
    href: "#features",
    subLinks: [
      { label: "Student Management", href: "#features" },
      { label: "Parents & Guardians", href: "#features" },
      { label: "Counsellor Live Chat", href: "#features" },
    ],
  },
  {
    label: "HR & Payroll",
    href: "#features",
    subLinks: [
      { label: "Employee Management", href: "#features" },
      { label: "Run Payroll", href: "#features" },
      { label: "Deduction Types", href: "#features" },
      { label: "Post Employee Deductions", href: "#features" },
      { label: "Payroll Summary", href: "#features" },
      { label: "Payroll Broadsheet", href: "#features" },
      { label: "Generate Payslips", href: "#features" },
    ],
  },
  {
    label: "Stock Management",
    href: "#features",
    subLinks: [
      { label: "Stock Summary", href: "#features" },
      { label: "Stock Point of Sale", href: "#features" },
      { label: "Stock Sales History", href: "#features" },
      { label: "Students Stock Records", href: "#features" },
    ],
  },
  {
    label: "Exams & Results",
    href: "#features",
    subLinks: [
      { label: "Exams Settings", href: "#features" },
      { label: "Manage / Process Results", href: "#features" },
      { label: "Student Results", href: "#features" },
      { label: "Print Student Results", href: "#features" },
      { label: "Manage Result PINs", href: "#features" },
    ],
  },
  {
    label: "Accounts & Vouchers",
    href: "#features",
    subLinks: [
      { label: "Payment Voucher", href: "#features" },
      { label: "Payment Voucher List", href: "#features" },
      { label: "Payment Recipients", href: "#features" },
      { label: "Budget Management", href: "#features" },
      { label: "Budget Performance", href: "#features" },
      { label: "Expense Summary", href: "#features" },
      { label: "Payment Methods / Bank", href: "#features" },
      { label: "Expense Accounts", href: "#features" },
      { label: "Set Student Fees", href: "#features" },
      { label: "Receive Fees Payment", href: "#features" },
      { label: "Fee Payment Records", href: "#features" },
      { label: "Fee Type Summary", href: "#features" },
      { label: "Student Fees Ledger", href: "#features" },
      { label: "General Fees Ledger", href: "#features" },
      { label: "Debtors Report", href: "#features" },
    ],
  },
  {
    label: "Live Support",
    href: "#features",
    subLinks: [
      { label: "Chat with Counselor", href: "#features" },
      { label: "Counselor Console", href: "#features" },
    ],
  },
];