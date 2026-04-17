import { Button } from "@/components/ui/button";
import { Check, Star } from "lucide-react";

const plans = [
  {
    name: "Basic",
    price: "₦1,000",
    unit: "/student/term",
    desc: "Perfect for small schools getting started with digital management.",
    features: [
      "Student registration",
      "Parent registration",
      "Result processing",
      "Result checker",
      "Transcript processing",
    ],
    highlighted: false,
  },
  {
    name: "Standard",
    price: "₦2,000",
    unit: "/student/term",
    desc: "The most popular choice for growing schools that want it all.",
    features: [
      "Everything in Basic",
      "Financial accounts",
      "Stock and IGR management",
      "Fees processing",
      "Expense management",
      "Employee management",
      "Employee payroll",
      "Budgeting",
      "Student and staff attendance Time tracking",
      "Transaction receipts",
      "Timetable processing",
    ],
    highlighted: true,
  },
  {
    name: "Premium",
    price: "₦5,000",
    unit: "/student/term",
    desc: "For ambitious schools that want AI, advanced finance, and dedicated support.",
    features: [
      "Everything in Standard",
      "E-learning",
      "E-Library",
      "CBT Internal",
      "CBT External",
      "Virtual classroom",
      "Challenge exams",
      "Parent portal",
      "Student portal",
      "Alumni portal",
      "Curriculum management",
      "Classwork reporting",
    ],
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-surface py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-heading text-3xl font-bold sm:text-4xl">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-3 text-muted-foreground">
            No hidden fees. No credit card required. Start free today.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-3xl border p-8 transition-all ${
                plan.highlighted
                  ? "border-petal bg-card shadow-xl scale-[1.02]"
                  : "border-border bg-card hover:shadow-md"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center gap-1 rounded-full bg-petal px-4 py-1 text-xs font-semibold text-petal-foreground">
                  <Star className="h-3 w-3" /> Most Popular
                </div>
              )}
              <h3 className="font-heading text-xl font-bold">{plan.name}</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-heading text-4xl font-extrabold">{plan.price}</span>
                <span className="text-sm text-muted-foreground">{plan.unit}</span>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{plan.desc}</p>
              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-petal" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button
                  variant={plan.highlighted ? "petal" : "petalOutline"}
                  className="w-full py-6 text-base"
                >
                  Start Free Trial
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
