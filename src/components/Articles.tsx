import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { articles, articlePath, type Article } from "@/articles";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { AnimatedCard } from "@/components/ui/animated-elements";
import { serviceLinks } from "@/services";
import { breadcrumbs } from "@/seo";

export function Breadcrumbs() {
  const { pathname } = useLocation();
  const items = breadcrumbs(pathname);
  if (items.length < 2) return null;
  return (
    <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
      <ol className="flex items-center gap-2">
        {items.map(({ path, name }, i) => (
          <li key={path} className="flex min-w-0 items-center gap-2 last:flex-1">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i === items.length - 1 ? <span className="truncate" aria-current="page">{name}</span>
              : <Link className="hover:text-primary" to={path}>{name}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function ArticleCards({ preview = false }) {
  const background = useLocation();
  return (
    <div className={preview ? "grid gap-6 sm:grid-cols-2 max-w-4xl mx-auto" : "grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto"}>
      {articles.slice(0, preview ? 2 : articles.length).map((post, i) => (
        <Link key={post.slug} to={articlePath(post)} state={{ background }} aria-haspopup="dialog" id={post.slug}>
          <AnimatedCard delay={i * 0.06} className="flex h-full flex-col">
            <span className="text-xs text-primary">{post.tag} · Dec 15, 2026</span>
            <h2 className="font-display font-semibold mt-3 text-lg">{post.title}</h2>
            <p className="text-sm text-muted-foreground mt-3 mb-5 leading-relaxed">{post.excerpt}</p>
            <span className="mt-auto flex items-center gap-2 text-sm text-primary">Read article <ArrowRight size={15} /></span>
          </AnimatedCard>
        </Link>
      ))}
    </div>
  );
}

function ArticleBody({ post }: { post: Article }) {
  const next = articles[(articles.indexOf(post) + 1) % articles.length];
  return (
    <div className="space-y-6 leading-7">
      <p className="text-sm text-muted-foreground">By <Link to="/about" className="underline">Muhammad Rizwan</Link> · <time dateTime="2026-12-15">December 15, 2026</time></p>
      <p className="text-lg leading-8">{post.intro}</p>
      {post.sections.map(([heading, first, second, code]) => (
        <section key={heading} className="space-y-4">
          <h2 className="font-display text-xl font-semibold">{heading}</h2>
          <p>{first}</p>
          {code && <pre className="overflow-x-auto rounded-lg bg-muted p-4 text-sm leading-6"><code>{code}</code></pre>}
          <p>{second}</p>
        </section>
      ))}
      <aside className="flex flex-col gap-3 border-t pt-5 text-sm text-primary [&_a:hover]:underline">
        <a href={post.source} target="_blank" rel="noreferrer">{post.reference} ↗</a>
        <Link to={"/services#" + post.service}>Explore {serviceLinks[post.service]}</Link>
        <Link to="/projects">View my software projects</Link>
        <Link to={articlePath(next)}>Read next · {next.title}</Link>
      </aside>
    </div>
  );
}

const heading = "font-display text-2xl sm:text-4xl font-bold leading-tight";

export function ArticlePage({ post }: { post: Article }) {
  return (
    <article className="max-w-3xl mx-auto px-5 pt-36 pb-20">
      <h1 className={heading}>{post.title}</h1>
      <ArticleBody post={post} />
    </article>
  );
}

export function ArticleModal({ post }: { post: Article }) {
  const navigate = useNavigate();
  return (
    <Dialog open onOpenChange={open => { if (!open) navigate(-1); }}>
      <DialogContent aria-describedby={undefined} className="block max-w-3xl w-[95vw] rounded-xl p-0 overflow-hidden">
        <div className="border-b py-5 pl-6 pr-12"><Breadcrumbs /></div>
        <article className="max-h-[75dvh] overflow-y-auto overscroll-contain px-6 py-7 sm:px-10" tabIndex={0}>
          <DialogTitle className={heading}>{post.title}</DialogTitle>
          <ArticleBody post={post} />
        </article>
      </DialogContent>
    </Dialog>
  );
}
