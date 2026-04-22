"use client";

import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  GraduationCap,
  Wallet,
  BookOpen,
  BarChart3,
  Briefcase,
  ShoppingCart,
  Users,
} from "lucide-react";
import { FEATURE_ANCHORS } from "@/lib/featureAnchors";

const features = [
  {
    icon: LayoutDashboard,
    anchorId: FEATURE_ANCHORS.adminDashboard,
    label: "Admin Dashboard",
    title: "Real-Time Institutional Intelligence",
    desc: "Bird's-eye view of every metric that matters — enrollment, revenue, attendance, and staff performance on one elegant screen.",
    bullets: ["Live analytics widgets", "Custom report builder", "Role-based access control"],
  },
  {
    icon: GraduationCap,
    anchorId: FEATURE_ANCHORS.studentManagement,
    label: "Student Management",
    title: "360-Degree Learner Profiles",
    desc: "From admission to graduation, every student's academic journey in one comprehensive profile.",
    bullets: ["Admission workflow", "Class & section management", "Behavioural tracking"],
  },
  {
    icon: Wallet,
    anchorId: FEATURE_ANCHORS.feeFinance,
    label: "Fee & Finance",
    title: "Automated Revenue Cycle",
    desc: "Collect fees via bank transfer, card, or USSD. Auto-reconcile, track debtors, and generate financial reports.",
    bullets: ["Multi-channel payments", "Debtors report & reminders", "Budgeting & vouchers"],
  },
  {
    icon: BookOpen,
    anchorId: FEATURE_ANCHORS.eLearningAi,
    label: "E-Learning & AI",
    title: "Borderless Learning",
    desc: "Upload lessons, assign homework, and let our AI tutor give each student personalised support.",
    bullets: ["CBT exams", "Video lessons", "AI-powered adaptive tutor"],
  },
  {
    icon: BarChart3,
    anchorId: FEATURE_ANCHORS.examsResults,
    label: "Exams & Results",
    title: "Zero-Error Processing",
    desc: "Configure grading, compute results automatically, and let parents buy scratch-card PINs to view.",
    bullets: ["Broadsheet generation", "PIN-based result checking", "WAEC/NECO grade mapping"],
  },
  {
    icon: Briefcase,
    anchorId: FEATURE_ANCHORS.hrPayroll,
    label: "HR & Payroll",
    title: "Labour Act Compliant",
    desc: "Manage staff records, generate payslips, compute PAYE and pension deductions automatically.",
    bullets: ["Leave management", "Payslip generation", "Tax & pension compliance"],
  },
  {
    icon: ShoppingCart,
    anchorId: FEATURE_ANCHORS.stockPos,
    label: "Stock & POS",
    title: "School Commerce Simplified",
    desc: "Run your canteen, bookstore, and uniform shop with integrated POS and biometric payments.",
    bullets: ["Inventory tracking", "Biometric wallet", "Sales analytics"],
  },
  {
    icon: Users,
    anchorId: FEATURE_ANCHORS.parentPortal,
    label: "Parent Portal",
    title: "Mobile-First, Real-Time",
    desc: "Parents see grades, attendance, fees, and announcements instantly on their phones.",
    bullets: ["Push notifications", "Fee payment from app", "Direct messaging to teachers"],
  },
];

export default function Features() {
  const [active, setActive] = useState(0);
  const current = features[active];

  useEffect(() => {
    const syncTabFromHash = () => {
      const hash = window.location.hash.replace("#", "");
      const index = features.findIndex((feature) => feature.anchorId === hash);

      if (index >= 0) {
        setActive(index);

        // Always align viewport to the section start for better context.
        const featureSection = document.getElementById("features");
        featureSection?.scrollIntoView({ block: "start" });
      }
    };

    syncTabFromHash();
    window.addEventListener("hashchange", syncTabFromHash);

    return () => window.removeEventListener("hashchange", syncTabFromHash);
  }, []);

  return (
    <section id="features" className="scroll-mt-5 bg-surface py-20">
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-heading text-3xl font-bold sm:text-4xl">
            Everything Your School Needs, Nothing It Doesn't
          </h2>
          <p className="mt-3 text-muted-foreground">
            Eight powerful modules. One seamless platform.
          </p>
        </div>

        {/* Tabs */}
        <div className="mt-12 flex flex-wrap justify-center gap-2">
          {features.map((f, i) => (
            <button
              key={f.label}
              id={f.anchorId}
              onClick={() => setActive(i)}
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all ${
                i === active
                  ? "bg-navy text-navy-foreground shadow-md"
                  : "bg-card text-muted-foreground hover:bg-muted"
              }`}
            >
              <f.icon className="h-4 w-4" />
              <span className="hidden sm:inline">{f.label}</span>
            </button>
          ))}
        </div>

        {/* Active feature detail */}
        <div className="mt-10 rounded-3xl border border-border bg-card p-8 shadow-sm sm:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-petal/10">
                <current.icon className="h-7 w-7 text-petal" />
              </div>
              <h3 className="font-heading text-2xl font-bold">{current.title}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">{current.desc}</p>
              <ul className="mt-6 space-y-3">
                {current.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-3 text-sm text-foreground">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-petal/10 text-xs text-petal">
                      ✓
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex items-center justify-center rounded-2xl bg-surface p-8">
              <current.icon className="h-32 w-32 text-petal/20" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
