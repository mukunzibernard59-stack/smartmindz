// Build-time prerender for GitHub Pages.
// For every public route, emits dist/<route>/index.html with:
//  - route-specific <title>, meta description, canonical, og/twitter tags
//  - real static text inside #root (replaced by React on hydration) so
//    crawlers see genuine content without executing JavaScript.
// Run with: bunx tsx scripts/prerender-routes.mts

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const BASE = "https://smartmindz.site";
const root = process.cwd();
const distDir = resolve(root, "dist");
const indexPath = resolve(distDir, "index.html");

if (!existsSync(indexPath)) {
  throw new Error("dist/index.html not found — run vite build first.");
}

const shell = readFileSync(indexPath, "utf8");

interface RouteMeta {
  path: string; // "" for home
  title: string;
  description: string;
  body: string; // static HTML placed inside #root
  noindex?: boolean;
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// ---- Load blog posts (source of truth) ----
const { posts: blogPosts } = await import("../src/data/blogPosts.ts");
const { isPublicArticle } = await import("../src/lib/publicContent.ts");
const { guideExamples } = await import("../src/data/guideExamples.ts");

const mdToHtml = (md: string): string =>
  md
    .split(/\n{2,}/)
    .map((block) => {
      const t = block.trim();
      if (!t) return "";
      if (t.startsWith("## ")) return `<h2>${esc(t.slice(3))}</h2>`;
      if (t.startsWith("### ")) return `<h3>${esc(t.slice(4))}</h3>`;
      if (t.startsWith("- "))
        return `<ul>${t.split("\n").map((l) => `<li>${esc(l.replace(/^- /, ""))}</li>`).join("")}</ul>`;
      if (/^\d+\. /.test(t))
        return `<ol>${t.split("\n").map((l) => `<li>${esc(l.replace(/^\d+\. /, ""))}</li>`).join("")}</ol>`;
      return `<p>${esc(t)}</p>`;
    })
    .join("\n");

const routes: RouteMeta[] = [
  {
    path: "",
    title: "SmartMind — Free Learning App for Rwandan Students",
    description:
      "SmartMind is a free learning app for Rwandan TVET students: study tools, a TVET library, translator, writer and more. No signup needed.",
    body: `<h1>SmartMind — Free Learning App for Rwandan Students</h1>
<h2>What SmartMindz is for</h2>
<p>SmartMindz is a free study companion for Rwandan students — especially learners in TVET (Technical and Vocational Education and Training) schools and secondary school. It puts course notes, study guides and practice tools in one place, on the phone you already have, so you can revise anywhere without paying for textbooks or data-heavy websites.</p>
<p>The app is independent: it is not run by the Rwanda TVET Board or any school. Library materials are based on published TVET curricula and remain the property of their original authors.</p>
<h2>What you can study today</h2>
<p>The library currently covers Software Development (ICT &amp; Multimedia) — including PHP programming, databases, version control and Vue.js — plus six study guides and a growing blog. More subjects and sectors are being added over time.</p>
<ul>
<li><a href="/library">TVET Library</a> — course notes and documents organised by sector, course, level and module</li>
<li><a href="/guides">Study Guides</a> — subject overviews with revision questions and explained answers</li>
<li><a href="/translate">Translator</a> — English, French, Kinyarwanda and Swahili, with voice input and read-aloud</li>
<li><a href="/youtube-tutor">YouTube Tutor</a> — search a topic and watch educational videos inside the app</li>
<li><a href="/ai-writer">Writer</a> — draft letters, essays and documents, then edit them in your own words</li>
<li><a href="/blog">Blog</a> — study tips, career guidance and learning strategies for Rwandan students</li>
</ul>
<h2>How to study with SmartMindz</h2>
<ol>
<li>Read the note — open the Library and read the lesson for your module; notes are short and focused.</li>
<li>Check the study guide — each guide summarises the key ideas and ends with practice questions.</li>
<li>Test yourself — ask the learning assistant to quiz you on the topic you just read.</li>
<li>Revise the weak points — go back to the note for anything you missed, then test again a day later.</li>
</ol>`,
  },
  {
    path: "about",
    title: "About SmartMind — Free Learning App for Rwanda",
    description:
      "SmartMind is a free learning app built by Bernard Mukunzi for Rwandan TVET students. Learn who runs it, who it serves, and how to reach us.",
    body: `<h1>About SmartMind</h1>
<p>SmartMind is a free learning app for Rwandan students, especially those in TVET (Technical and Vocational Education and Training) schools. It was founded by Bernard Mukunzi to make quality study materials and learning tools available to every student with a phone.</p>
<p>The app includes a TVET library, study guides, a translator, writing tools, and practice quizzes. SmartMind is supported by advertising so it can stay free for students.</p>
<p>Contact: mukunzibernard59@gmail.com</p>`,
  },
  {
    path: "faq",
    title: "FAQ — SmartMind Help and Answers",
    description:
      "Answers to common questions about SmartMind: accounts, the TVET library, study tools, languages, and how the free app works.",
    body: `<h1>Frequently Asked Questions</h1>
<p>Find answers about SmartMind accounts, the TVET library, study tools, supported languages (English, French, Kinyarwanda, Swahili), and how the free app is funded.</p>`,
  },
  {
    path: "how-to",
    title: "How-To Guides — Get the Most from SmartMind",
    description:
      "Step-by-step guides for SmartMind: using the TVET library, translating text, writing letters, generating quizzes, and studying effectively.",
    body: `<h1>How-To Guides</h1>
<p>Step-by-step guides for using SmartMind: browsing the TVET library, translating between languages, writing letters and documents, generating practice quizzes, and building effective study habits.</p>`,
  },
  {
    path: "contact",
    title: "Contact SmartMind",
    description:
      "Contact the SmartMind team. Email mukunzibernard59@gmail.com for support, feedback, content requests, or privacy questions.",
    body: `<h1>Contact SmartMind</h1>
<p>Email us at mukunzibernard59@gmail.com for support, feedback, content requests, copyright matters, or privacy questions. We aim to reply within a few days.</p>`,
  },
  {
    path: "blog",
    title: "Blog — Study Tips for Rwandan TVET Students",
    description:
      "Original study tips, career guides, and learning strategies for Rwandan TVET students, written by the SmartMind team.",
    body: `<h1>SmartMind Blog</h1>
<p>Original study tips, career guides, and learning strategies written for Rwandan TVET students.</p>
<ul>${blogPosts
      .filter(isPublicArticle)
      .map((p: any) => `<li><a href="/blog/${p.slug}">${esc(p.title)}</a> — ${esc(p.description)}</li>`)
      .join("")}</ul>`,
  },
  {
    path: "privacy",
    title: "Privacy Policy — SmartMind",
    description:
      "How SmartMind collects and uses data, including cookies, Google AdSense and DoubleClick, analytics, and your opt-out choices.",
    body: `<h1>Privacy Policy</h1>
<p>This policy explains what data SmartMind collects, how cookies and advertising (including Google AdSense and DoubleClick) work on this site, and how you can opt out.</p>`,
  },
  {
    path: "terms",
    title: "Terms of Service — SmartMind",
    description:
      "The terms that govern use of SmartMind: acceptable use, accounts, content, and limitations.",
    body: `<h1>Terms of Service</h1>
<p>These terms govern your use of SmartMind, including acceptable use, accounts, content ownership, and limitations of liability.</p>`,
  },
  {
    path: "copyright",
    title: "Copyright & Content Policy — SmartMind",
    description:
      "SmartMind's copyright and content policy: ownership of original content, curriculum sources, and how to request a takedown.",
    body: `<h1>Copyright & Content Policy</h1>
<p>How SmartMind handles content ownership, public curriculum sources, third-party copyright, and takedown requests.</p>`,
  },
  {
    path: "library",
    title: "TVET Library — Free Course Notes | SmartMind",
    description:
      "Browse free TVET course notes, modules, and study materials from Rwanda's RTB curriculum, organised by course, level, and module.",
    body: `<h1>TVET Library</h1>
<p>Browse free TVET course notes and study materials organised by course, level, and module, based on Rwanda's RTB curriculum. Open any module to read notes, view PDFs, and download materials to your device.</p>`,
  },
  {
    path: "learn",
    noindex: true,
    title: "Learn — Study Tools and Practice | SmartMind",
    description:
      "SmartMind's learning workspace: practice quizzes, a study assistant, and tools to help Rwandan students learn faster.",
    body: `<h1>Learn with SmartMind</h1>
<p>Your learning workspace: practice quizzes, a study assistant, and tools that help you understand your subjects and prepare for exams.</p>`,
  },
  {
    path: "translate",
    title: "Translator — English, French, Kinyarwanda, Swahili",
    description:
      "Free translator with voice input and read-aloud for English, French, Kinyarwanda, and Swahili. Type or speak to translate.",
    body: `<h1>Translator</h1>
<p>Translate text or speech between English, French, Kinyarwanda, and Swahili. Speak into your microphone, get the translation as text, and have it read aloud in the target language.</p>`,
  },
  {
    path: "youtube-tutor",
    title: "Learning Hub — Educational Videos | SmartMind",
    description:
      "Search and watch educational videos inside SmartMind. Find lessons on any topic and learn at your own pace.",
    body: `<h1>Learning Hub</h1>
<p>Search any topic and watch educational videos without leaving SmartMind. Find lessons, tutorials, and explanations to support your studies.</p>`,
  },
  {
    path: "ai-writer",
    noindex: true,
    title: "Writer — Letters and Documents | SmartMind",
    description:
      "Draft letters, CVs, and documents with SmartMind's writing tool. Export your work as PDF, DOCX, or TXT.",
    body: `<h1>Writer</h1>
<p>Draft letters, CVs, and documents, then export them as PDF, DOCX, or TXT. Includes templates like the friendly letter format taught in school.</p>`,
  },
  {
    path: "ai-homework-helper",
    noindex: true,
    title: "Homework Helper — SmartMind",
    description:
      "Get step-by-step help understanding homework questions. Learn the method, not just the answer.",
    body: `<h1>Homework Helper</h1>
<p>Get step-by-step help understanding your homework. SmartMind explains the method so you learn how to solve similar problems yourself.</p>`,
  },
  {
    path: "disclaimer",
    title: "Disclaimer — SmartMind",
    description:
      "SmartMind's disclaimer: educational information provided in good faith, limits of AI-generated answers, external links, advertising, and no professional advice.",
    body: `<h1>Disclaimer</h1>
<p>SmartMind provides educational content in good faith for students in Rwanda and East Africa. Always confirm exam dates, registration steps, and official results with your school, the Rwanda TVET Board (RTB), or NESA. AI-generated answers can be wrong — verify them against official course materials before using them. Nothing on this site is legal, medical, financial, or career advice. SmartMind is supported by advertising, including Google AdSense.</p>`,
  },
  {
    path: "dev",
    noindex: true,
    title: "Dev Mode — Learn to Code | SmartMind",
    description:
      "Practice coding inside SmartMind's Dev Mode: a beginner-friendly coding workspace with a code assistant, exercises, and progress ranks.",
    body: `<h1>Dev Mode</h1>
<p>A beginner-friendly coding workspace inside SmartMind. Write and run code, get help from the code assistant, complete exercises, and earn experience points and ranks as you improve.</p>`,
  },
  {
    path: "ai-detector",
    noindex: true,
    title: "Writing Checker — SmartMind",
    description:
      "Check whether a piece of writing shows signs of being AI-generated, and get tips to make it more natural and original.",
    body: `<h1>Writing Checker</h1>
<p>Paste a piece of writing to check whether it shows signs of being AI-generated, and get practical tips to make your work more natural and original. Results are indicative, not proof — always use your own judgment.</p>`,
  },
  {
    path: "generate-image",
    noindex: true,
    title: "Design Studio — Image Creator | SmartMind",
    description:
      "Create images from text descriptions with SmartMind's Design Studio. Choose a style, generate, and download your image.",
    body: `<h1>Design Studio</h1>
<p>Create images from text descriptions. Describe what you need, choose a style, generate the image, and download it for your projects and presentations.</p>`,
  },
  {
    path: "build-app-prompt",
    noindex: true,
    title: "App Idea Prompts — SmartMind",
    description:
      "Turn your app idea into a clear, structured prompt you can use with AI app builders. A practical exercise for ICT students.",
    body: `<h1>App Idea Prompts</h1>
<p>Turn your app idea into a clear, structured prompt you can use with AI app builders. A practical exercise for ICT and software development students learning to specify software.</p>`,
  },
];

// Blog post routes (published only) with real article text.
for (const post of blogPosts as any[]) {
  if (!isPublicArticle(post)) continue;
  routes.push({
    path: `blog/${post.slug}`,
    title: `${post.title} — SmartMind Blog`,
    description: post.description,
    body: `<article>
<h1>${esc(post.title)}</h1>
<p><em>By ${esc(post.author || "Bernard Mukunzi")} — SmartMind</em></p>
${mdToHtml(post.content)}
</article>`,
  });
}

// Study guides (if the data file exists).
try {
  const guides = await import("../src/data/studyGuides.ts");
  const list = (guides.studyGuides || guides.default || []) as any[];
  if (list.length) {
    routes.push({
      path: "guides",
      title: "Study Guides — TVET Subjects | SmartMind",
      description:
        "Free study guides for TVET subjects: key topics, module summaries, and practice questions with explained answers.",
      body: `<h1>Study Guides</h1>
<p>Free study guides for TVET subjects: key topics, module summaries, and practice questions with explained answers.</p>
<ul>${list.map((g) => `<li><a href="/guides/${g.slug}">${esc(g.title || g.subject)}</a></li>`).join("")}</ul>`,
    });
    for (const g of list) {
      const example = guideExamples[g.slug];
      const exampleHtml = example ? `<h2>Worked classroom example</h2><p><strong>Objective:</strong> ${esc(example.objective)}</p><p>${esc(example.task)}</p><ol>${example.steps.map((step) => `<li>${esc(step)}</li>`).join("")}</ol><p><strong>Check your reasoning:</strong> ${esc(example.check)}</p>` : "";
      const introText = Array.isArray(g.intro) ? g.intro.join(" ") : String(g.intro || "");
      const introHtml = (Array.isArray(g.intro) ? g.intro : [g.intro].filter(Boolean))
        .map((p: string) => `<p>${esc(p)}</p>`)
        .join("\n");
      const sections = (g.keyTopics || [])
        .map((t: any) => `<h2>${esc(t.title || t.name || "")}</h2><p>${esc(t.explanation || t.summary || "")}</p>`)
        .join("\n");
      const modules = (g.moduleSummaries || [])
        .map((m: any) => `<h3>${esc(m.title || "")}</h3><p>${esc(m.summary || "")}</p>`)
        .join("\n");
      const questions = (g.practiceQuestions || [])
        .map(
          (q: any, i: number) =>
            `<h3>Practice question ${i + 1}</h3><p><strong>${esc(q.question || "")}</strong></p><p>${esc(q.answer || "")}</p><p><em>${esc(q.explanation || "")}</em></p>`
        )
        .join("\n");
      routes.push({
        path: `guides/${g.slug}`,
        title: `${g.subject} Study Guide | SmartMind`,
        description: g.description || introText.replace(/\s+/g, " ").slice(0, 158),
        body: `<article>
<h1>${esc(g.title || g.subject)}</h1>
${introHtml}
${sections}
${modules ? `<h2>Modules</h2>\n${modules}` : ""}
${exampleHtml}
${questions ? `<h2>Practice questions</h2>\n${questions}` : ""}
</article>`,
      });
    }
  }
} catch (e) {
  console.warn("Study guides import failed, skipping guide routes:", (e as Error)?.message);
}

// ---- Stamp each route's HTML ----
const headFor = (r: RouteMeta) => {
  const url = `${BASE}/${r.path}`;
  const robots = `<meta data-rh="true" name="robots" content="${r.noindex ? "noindex,follow" : "index,follow"}" />`;
  return `<title>${esc(r.title)}</title>
    <meta data-rh="true" name="description" content="${esc(r.description)}" />
    <link data-rh="true" rel="canonical" href="${url}" />
    ${robots}
    <meta data-rh="true" property="og:title" content="${esc(r.title)}" />
    <meta data-rh="true" property="og:description" content="${esc(r.description)}" />
    <meta data-rh="true" property="og:type" content="${r.path.startsWith("blog/") || r.path.startsWith("guides/") ? "article" : "website"}" />
    <meta data-rh="true" property="og:url" content="${url}" />
    <meta data-rh="true" name="twitter:card" content="summary" />
    <meta data-rh="true" name="twitter:title" content="${esc(r.title)}" />
    <meta data-rh="true" name="twitter:description" content="${esc(r.description)}" />`;
};

const stamp = (r: RouteMeta): string => {
  // Replace the shell's head title/description block with route-specific tags.
  let html = shell.replace(/<title>[\s\S]*?<\/title>/, "");
  html = html.replace(/<meta[^>]*name="description"[^>]*>/, "");
  html = html.replace(/<link[^>]*rel="canonical"[^>]*>/, "");
  html = html.replace(/<meta[^>]*name="robots"[^>]*>/g, "");
  html = html.replace(/<meta data-rh="true" property="og:[^"]*"[^>]*>/g, "");
  html = html.replace(/<meta data-rh="true" name="twitter:[^"]*"[^>]*>/g, "");
  html = html.replace(/<\/title>/, `</title>`); // no-op safeguard
  html = html.replace(/(<meta name="viewport"[^>]*>)/, `$1\n    ${headFor(r)}`);
  // Leave startup to React: no splash or hidden crawler-only copy.
  // Visitors without JavaScript can still read the fallback content.
  html = html.replace(
    /<div id="root"><\/div>/,
    `<div id="root"><noscript><main>${r.body}</main></noscript></div>`
  );
  return html;
};

let count = 0;
for (const r of routes) {
  const target = r.path === "" ? resolve(distDir, "index.html") : resolve(distDir, r.path, "index.html");
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, stamp(r));
  count++;
}

// SPA fallback for unknown routes + custom domain.
writeFileSync(resolve(distDir, "404.html"), stamp({
  path: "404.html",
  title: "Page not found — SmartMind",
  description: "This SmartMind page could not be found. Browse the library, study guides or contact the team.",
  noindex: true,
  body: '<h1>Page not found</h1><p>The requested page does not exist or has moved.</p><p><a href="/">Home</a> · <a href="/library">TVET Library</a> · <a href="/guides">Study Guides</a> · <a href="/contact">Contact</a></p>',
}));
writeFileSync(resolve(distDir, "CNAME"), "smartmindz.site");

// Generate sitemap.xml from the same route list so it can never drift
// from the real content (blog posts and guides are read from source).
const NOINDEX_PATTERNS = [/^admin/, /^quiz$/, /^chat$/];
const priorityFor = (p: string) =>
  p === "" ? "1.0" : p === "blog" || p === "guides" ? "0.9" : p.includes("/") ? "0.7" : "0.8";
const freqFor = (p: string) =>
  p === "" || p === "blog" || p === "guides" ? "weekly" : ["privacy", "terms", "copyright"].includes(p) ? "yearly" : "monthly";

const sitemapUrls = routes
  .filter((r) => !r.noindex && !NOINDEX_PATTERNS.some((rx) => rx.test(r.path)))
  .map(
    (r) =>
      `  <url><loc>${BASE}/${r.path}</loc><changefreq>${freqFor(r.path)}</changefreq><priority>${priorityFor(r.path)}</priority></url>`
  );

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls.join("\n")}
</urlset>
`;
writeFileSync(resolve(distDir, "sitemap.xml"), sitemap);
// Keep the source copy in sync so the dev preview serves the same file.
writeFileSync(resolve(root, "public", "sitemap.xml"), sitemap);

console.log(`Prerendered ${count} routes with real content; wrote sitemap.xml (${sitemapUrls.length} URLs), 404.html and CNAME.`);
