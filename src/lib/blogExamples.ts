export type BlogExample = {
  category: string;
  title: string;
  excerpt: string;
  slug: string;
  href: string;
  image: string;
  alt: string;
  author: string;
  date: string;
  readTime: string;
  content: string;
};

export const blogExamples: BlogExample[] = [
  {
    category: "Case Study",
    title: "How One School Reduced Administrative Work by 40%",
    excerpt:
      "A practical breakdown of workflows that were digitized and how the school gained back time for teaching and leadership.",
    slug: "reduced-administrative-work",
    href: "/blogs/reduced-administrative-work",
    image: "/hero-dashboard.png",
    alt: "School dashboard metrics",
    author: "School Petal",
    date: "April 15, 2026",
    readTime: "6 min read",
    content:
      "This case study explores how Greenfield Academy digitized their administrative workflows using School Petal, resulting in a 40% reduction in manual admin work.\n\nBefore implementing School Petal, the school faced significant challenges with scattered information across multiple systems. Teachers maintained separate grade books, attendance was tracked on paper, and parent communication happened through email threads that were hard to follow.\n\nKey improvements included:\n\n- Unified dashboard for all staff members\n- Real-time attendance tracking integrated with parent notifications\n- Centralized grade management with automatic parent reports\n- Streamlined class announcements and assignments\n\nThe results were compelling. Administrative staff reported saving approximately 12 hours per week on routine tasks, allowing them to focus on strategic initiatives. Teachers spent less time on manual data entry and more time on instruction. Parents appreciated receiving timely, accurate updates about their children's progress.\n\nThe implementation took just 10 days, and staff adoption was seamless due to the intuitive interface. This success story demonstrates how the right tools can transform school operations.",
  },
  {
    category: "Announcement",
    title: "Term 3 Product Updates for Teachers and Parents",
    excerpt:
      "Everything new this term: smarter attendance tracking, improved result publishing, and cleaner parent communication tools.",
    slug: "term-3-product-updates",
    href: "/blogs/term-3-product-updates",
    image: "/ai-tutor-chat.png",
    alt: "AI tutor chat interface",
    author: "School Petal",
    date: "April 10, 2026",
    readTime: "4 min read",
    content:
      "We're excited to announce major improvements rolling out this term! These updates are based on direct feedback from our school partners and focus on three key areas.\n\nAttendance Tracking:\nOur new predictive attendance system flags patterns that might indicate student struggles. Automated parent notifications ensure families stay informed without creating extra work for admin staff. Schools can now generate attendance reports in seconds.\n\nResult Publishing:\nTeachers now have a dedicated interface for entering grades with built-in validation. Results publish instantly to parent portals with customizable privacy controls. Historical data is automatically archived, keeping your active data clean.\n\nParent Communication:\nWe've redesigned the parent messaging hub for better organization. Teachers can message individuals or groups, with automatic read receipts. Discussion threads stay organized by subject, and important updates are highlighted.\n\nAdditional improvements include:\n- Mobile app enhancements for teachers on the go\n- Better calendar synchronization\n- Improved search across all modules\n- New accessibility features\n\nThese updates are available now to all active subscribers. Visit your settings to explore the new features.",
  },
  {
    category: "Guide",
    title: "How to Launch School Petal in 7 Days",
    excerpt:
      "A simple onboarding blueprint from setup to staff training, so schools can go live quickly with minimal disruption.",
    slug: "launch-school-petal-7-days",
    href: "/blogs/launch-school-petal-7-days",
    image: "/hero-dashboard.png",
    alt: "Onboarding checklist and dashboard",
    author: "School Petal",
    date: "April 5, 2026",
    readTime: "8 min read",
    content:
      "Deploying a new school management system can feel overwhelming, but with the right plan, you can have School Petal live in just one week. Here's our proven 7-day launch strategy.\n\nDay 1-2: Setup & Administration\nStart with your core admin team. Set up your school profile, import your class list and staff directory. Our import tools handle CSV files, so if you have data in Excel, you're ready to go. Spend time exploring the dashboard and familiarizing yourselves with the interface.\n\nDay 3: Teacher Onboarding\nHost a focused training session for all teachers. Walk through class rosters, gradebook entry, and parent communication. Share best practices for common tasks. Provide everyone with login credentials and encourage them to explore for 30 minutes.\n\nDay 4: Parent Portal Launch\nActivate parent accounts and send login credentials with a friendly welcome guide. Consider holding an optional info session for tech-savvy parents who want to learn more. Monitor initial login attempts and provide quick support.\n\nDay 5: Soft Launch\nAllow a few classes to start using the system for real work. Collect feedback and address any issues. This gives you time to fix problems before full rollout.\n\nDay 6: Full Rollout\nEveryone goes live! Ensure your support team is available for questions. Most issues are quickly resolved with a quick call or chat.\n\nDay 7: Optimize\nReview the first week of data. Adjust permissions, refine processes, and celebrate your successful launch!\n\nKey success factors:\n- Dedicate someone as the School Petal champion\n- Over-communicate during launch week\n- Have support contacts readily available\n- Start with your most enthusiastic staff members",
  },
];
