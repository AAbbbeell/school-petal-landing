import { Settings, UserPlus, LayoutDashboard } from "lucide-react";

const steps = [
  {
    icon: Settings,
    step: "01",
    title: "Set Up Your School",
    desc: "Create your school profile, configure terms, classes, and subjects in minutes.",
  },
  {
    icon: UserPlus,
    step: "02",
    title: "Invite Your Team",
    desc: "Add staff, parents, and students. Everyone gets the access they need automatically.",
  },
  {
    icon: LayoutDashboard,
    step: "03",
    title: "Manage Everything",
    desc: "Fees, results, attendance, HR, inventory — all from one beautiful dashboard.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-heading text-3xl font-bold sm:text-4xl">
            Up and Running in 3 Simple Steps
          </h2>
        </div>
        <div className="mt-14 grid gap-8 sm:grid-cols-3">
          {steps.map((s) => (
            <div key={s.step} className="relative text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-petal/10">
                <s.icon className="h-8 w-8 text-petal" />
              </div>
              <span className="font-heading text-sm font-bold text-petal">{s.step}</span>
              <h3 className="mt-1 font-heading text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
