import { serviceLinks } from "@/services";
import { Globe, Layout as LayoutIcon, Server, Smartphone, Plug, Database, ArrowRight } from "lucide-react";
import { SectionHeading, AnimatedCard } from "@/components/ui/animated-elements";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const engagements = [
  {
    title: "White-Label Development",
    description: "I partner with agencies and consultancies to deliver client projects under their brand. I can work within your existing process, collaborate with your team, and provide a documented code handoff.",
  },
  {
    title: "Contract Development",
    description: "I take on scoped projects and ongoing engineering work, from launching a new product to integrating an API or extending an existing application.",
  },
  {
    title: "Full-Time Engineering Roles",
    description: "I’m open to full-time software engineering roles where I can contribute across frontend, backend, and data workflows and support products in production.",
  },
];

const services = [
  {
    icon: Globe,
    id: "saas",
    description: "Build web applications for business workflows such as workforce administration, payroll, and e-commerce, with organization-level permissions where needed.",
    technologies: ["Multi-tenant SaaS", "RBAC", "Angular", "NestJS"],
  },
  {
    icon: LayoutIcon,
    id: "frontend",
    description: "Build responsive dashboards, storefronts, and reusable interfaces that connect to your existing APIs.",
    technologies: ["React", "Next.js", "Angular", "TypeScript", "Tailwind CSS"],
  },
  {
    icon: Server,
    id: "backend",
    description: "Develop REST and GraphQL APIs with authentication and role-based permissions. Extend existing services and integrate them with web and mobile clients.",
    technologies: ["Node.js", "NestJS", "Express.js", "Apollo GraphQL"],
  },
  {
    icon: Database,
    id: "data",
    description: "Design application data models, migrate and validate existing records, and add caching where it improves application performance.",
    technologies: ["PostgreSQL", "Prisma ORM", "MongoDB", "Redis"],
  },
  {
    icon: Smartphone,
    id: "mobile",
    description: "Build and extend mobile features using Ionic and Capacitor, connect apps to backend services, and support iOS and Android releases.",
    technologies: ["Ionic", "Capacitor", "Xcode"],
  },
  {
    icon: Plug,
    id: "integrations",
    description: "Integrate OpenAI and third-party APIs for workflows such as assisted research, business data enrichment, and automated feedback.",
    technologies: ["OpenAI API", "Data Enrichment APIs", "REST API Integration"],
  },
];

const Services = () => {
  return (
    <Layout>
      <section className="pt-28 sm:pt-32 pb-16 sm:pb-24">
        <div className="container mx-auto px-4 sm:px-6">
          <SectionHeading as="h1"
            badge="Services"
            title="Full-Stack Development Services"
            subtitle="I build SaaS products, web apps and mobile apps for businesses and offer white-label development for agencies."
          />

          <div className="mx-auto mb-12 max-w-6xl grid grid-cols-1 gap-5 sm:mb-16 lg:grid-cols-3">
            {engagements.map((engagement, i) => (
              <AnimatedCard key={engagement.title} delay={i * 0.08}>
                <h2 className="mb-2 font-display text-lg font-semibold">{engagement.title}</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">{engagement.description}</p>
              </AnimatedCard>
            ))}
          </div>

          <h2 className="mb-6 text-center font-display text-2xl font-semibold">Development Services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 max-w-6xl mx-auto">
            {services.map((service, i) => (
              <AnimatedCard id={service.id} key={service.id} delay={i * 0.08} className="group scroll-mt-28 target:ring-2 target:ring-primary">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="text-primary" size={24} />
                </div>
                <h3 className="font-display font-semibold text-base sm:text-lg mb-2">{serviceLinks[service.id]}</h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{service.description}</p>
                <div className="flex flex-wrap gap-2">
                  {service.technologies.map((technology) => (
                    <span key={technology} className="text-xs px-2 py-1 rounded-md bg-secondary/10 text-secondary">{technology}</span>
                  ))}
                </div>
              </AnimatedCard>
            ))}
          </div>

          <div className="mt-12 text-center sm:mt-16">
            <Button asChild variant="accent" size="lg" className="w-full sm:w-auto">
              <Link to="/contact">
                Discuss a Project or Role <ArrowRight className="ml-1" size={16} />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
