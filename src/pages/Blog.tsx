import { ArticleCards } from "@/components/Articles";
import { SectionHeading } from "@/components/ui/animated-elements";
import Layout from "@/components/Layout";

export default function Blog() {
  return (
    <Layout>
      <section className="pt-32 pb-16 sm:pb-24">
        <div className="container mx-auto px-4 sm:px-6">
          <SectionHeading as="h1" badge="Blog" title="Software Engineering Blog"
            subtitle="Practical guides to building SaaS products with React, Angular, Node.js, PostgreSQL and AI." />
          <ArticleCards />
          <p className="mt-10 text-center text-sm">
            Also on Medium · <a className="text-primary hover:underline" href="https://medium.com/@muhammad.rizwan.razzaq56/building-scalable-apis-with-node-js-in-2026-b74669ce92c0">Building Scalable APIs with Node.js in 2026</a>
          </p>
        </div>
      </section>
    </Layout>
  );
}
