import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { oldSiteHtml } from "@/lib/old-site-html";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sandesh Joshi | Portfolio" },
      { name: "description", content: "Sandesh Joshi - Class 9 student, beginner web developer and Python learner." },
      { property: "og:title", content: "Sandesh Joshi | Portfolio" },
      { property: "og:description", content: "Class 9 student, beginner web developer and Python learner." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "stylesheet", href: "/old/style.css" }],
  }),
  component: Index,
});

function Index() {
  useEffect(() => {
    const s = document.createElement("script");
    s.src = "/old/script.js";
    document.body.appendChild(s);
    return () => s.remove();
  }, []);
  return <div dangerouslySetInnerHTML={{ __html: oldSiteHtml }} />;
}
