import { Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "School Petal recovered over ₦800,000 in fee leakages in our first term. The dashboard gives me complete visibility into my school's finances.",
    name: "Mrs. Adeyemi Folake",
    role: "School Owner",
    school: "Grace International Academy, Lagos",
  },
  {
    quote:
      "Result processing used to take us 2 weeks. Now it's done in 30 minutes with zero errors. Parents are happier, and my staff actually go home on time.",
    name: "Mr. Chukwuma Eze",
    role: "School Administrator",
    school: "Pinnacle Schools, Abuja",
  },
  {
    quote:
      "I can check my daughter's grades, attendance, and even pay fees right from my phone. No more running to the school for every little thing.",
    name: "Mrs. Ngozi Okoro",
    role: "Parent",
    school: "Sunshine Nursery & Primary, Enugu",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-heading text-3xl font-bold sm:text-4xl">
            Trusted by Schools Across Nigeria
          </h2>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="flex flex-col rounded-2xl border-2 border-petal/20 bg-card p-6 transition-all hover:border-petal/40 hover:shadow-md"
            >
              <div className="mb-4 flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-petal text-petal" />
                ))}
              </div>
              <p className="flex-1 text-sm leading-relaxed text-muted-foreground">"{t.quote}"</p>
              <div className="mt-6 border-t border-border pt-4">
                <p className="font-heading text-sm font-semibold">{t.name}</p>
                <p className="text-xs text-muted-foreground">
                  {t.role} · {t.school}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
123456
