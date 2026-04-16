import { AlertTriangle, FileX, UserX, ShieldAlert } from "lucide-react";

const pains = [
  {
    icon: FileX,
    title: "Revenue Leakage",
    desc: "Manual fee collection riddled with errors, missing receipts, and unreconciled payments costing you millions.",
  },
  {
    icon: AlertTriangle,
    title: "Paperwork Overload",
    desc: "Teachers buried in registers, spreadsheets, and manual result computation instead of actually teaching.",
  },
  {
    icon: UserX,
    title: "Parents in the Dark",
    desc: "No real-time updates on grades, attendance, or fees — leading to complaints and lost trust.",
  },
  {
    icon: ShieldAlert,
    title: "Result Processing Errors",
    desc: "Incorrect grades, wrong positions, and manual broadsheets that erode your school's credibility.",
  },
];

export default function PainPoints() {
  return (
    <section className="bg-surface py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-heading text-3xl font-bold sm:text-4xl">Sound Familiar?</h2>
          <p className="mt-3 text-muted-foreground">
            These challenges cost Nigerian schools millions every year.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pains.map((p) => (
            <div
              key={p.title}
              className="group rounded-2xl border border-destructive/20 bg-card p-6 transition-all hover:border-destructive/40 hover:shadow-md"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-destructive/10">
                <p.icon className="h-6 w-6 text-destructive" />
              </div>
              <h3 className="font-heading text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
