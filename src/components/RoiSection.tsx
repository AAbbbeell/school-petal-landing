"use client";

import { useEffect, useRef, useState } from "react";
import { TrendingUp } from "lucide-react";

const stats = [
  { value: 150000, label: "Saved on paper costs", prefix: "₦", suffix: "/yr" },
  { value: 800000, label: "Recovered from fee errors", prefix: "₦", suffix: "/yr" },
  { value: 600000, label: "Earned from Result PINs", prefix: "₦", suffix: "/yr" },
  { value: 1550000, label: "Total annual value", prefix: "₦", suffix: "+", highlight: true },
];

function useCountUp(end: number, shouldAnimate: boolean) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!shouldAnimate) return;
    let start = 0;
    const duration = 1500;
    const step = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      setVal(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [end, shouldAnimate]);
  return val;
}

function StatCard({ stat, visible }: { stat: (typeof stats)[0]; visible: boolean }) {
  const count = useCountUp(stat.value, visible);
  return (
    <div
      className={`rounded-2xl border p-6 text-center transition-all ${
        stat.highlight ? "border-petal bg-petal/5 shadow-lg" : "border-border bg-card"
      }`}
    >
      <p
        className={`font-heading text-3xl font-extrabold ${stat.highlight ? "text-petal" : "text-foreground"}`}
      >
        {stat.prefix}
        {count.toLocaleString()}
        {stat.suffix}
      </p>
      <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
    </div>
  );
}

export default function RoiSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold: 0.3 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="bg-background py-20" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-petal/10">
            <TrendingUp className="h-6 w-6 text-petal" />
          </div>
          <h2 className="font-heading text-3xl font-bold sm:text-4xl">
            School Petal Pays for Itself
          </h2>
          <p className="mt-3 text-muted-foreground">
            Based on a typical 300-student private school in Nigeria.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <StatCard key={s.label} stat={s} visible={visible} />
          ))}
        </div>
      </div>
    </section>
  );
}
123456