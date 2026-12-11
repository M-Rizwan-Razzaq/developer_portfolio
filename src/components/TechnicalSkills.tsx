import { AnimatedCard } from "@/components/ui/animated-elements";

const techStack = [
  {
    category: "Frontend",
    items: [
      "Angular", "React.js", "Next.js", "TypeScript", "JavaScript", "HTML5",
      "CSS3", "Tailwind CSS", "Bootstrap", "PrimeNG", "Responsive Web Design",
    ],
  },
  {
    category: "Backend & APIs",
    items: [
      "Node.js", "NestJS", "Express.js", "REST APIs", "Apollo GraphQL",
      "Authentication", "Authorization", "Role-Based Access Control (RBAC)",
    ],
  },
  {
    category: "Databases & Data",
    items: ["MongoDB", "PostgreSQL", "Redis", "Supabase", "Prisma ORM", "Mongoose", "MongoDB Atlas"],
  },
  {
    category: "Mobile",
    items: ["Ionic", "Capacitor", "iOS (Xcode)"],
  },
  {
    category: "AI & Integrations",
    items: ["OpenAI API", "Third-Party Enrichment APIs", "REST API Integration"],
  },
  {
    category: "Tools & Deployment",
    items: [
      "Git", "GitHub", "GitLab", "Docker", "Postman", "VS Code",
      "Vercel", "Render", "Heroku", "Cloudinary", "Cloudflare",
    ],
  },
];

const TechnicalSkills = () => (
  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
    {techStack.map((cat, i) => (
      <AnimatedCard key={cat.category} delay={i * 0.08} className="h-full">
        <h3 className="mb-4 font-display text-base font-semibold text-primary">{cat.category}</h3>
        <div className="flex flex-wrap gap-2">
          {cat.items.map((item) => (
            <span
              key={item}
              className="rounded-xl border border-border/50 bg-surface-hover px-3 py-2 text-xs font-medium text-foreground"
            >
              {item}
            </span>
          ))}
        </div>
      </AnimatedCard>
    ))}
  </div>
);

export default TechnicalSkills;
