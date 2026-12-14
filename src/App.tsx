import { articles, articlePath } from "./articles";
import { ArticleModal, ArticlePage } from "./components/Articles";
import Layout from "./components/Layout";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Route, Routes, useLocation } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import About from "./pages/About.tsx";
import Projects from "./pages/Projects.tsx";
import Services from "./pages/Services.tsx";
import Blog from "./pages/Blog.tsx";
import Testimonials from "./pages/Testimonials.tsx";
import Contact from "./pages/Contact.tsx";
import NotFound from "./pages/NotFound.tsx";

import { useEffect } from "react";
import { metadata } from "./seo";

const queryClient = new QueryClient();

function PageMetadata() {
  const { pathname } = useLocation();
  useEffect(() => {
    document.head.querySelectorAll("[data-seo]").forEach(element => element.remove());
    document.head.insertAdjacentHTML("beforeend", metadata(pathname));
  }, [pathname]);
  return null;
}

function App() {
  const location = useLocation();
  const post = articles.find(item => articlePath(item) === location.pathname);
  const background = post && location.state?.background;
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <PageMetadata />
        <Routes location={background || location}>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/services" element={<Services />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/contact" element={<Contact />} />
          {articles.map(item => (
            <Route key={item.slug} path={articlePath(item)} element={<Layout><ArticlePage post={item} /></Layout>} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
        {background && post && <ArticleModal post={post} />}
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
