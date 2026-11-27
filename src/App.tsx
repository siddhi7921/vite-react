import React from "react";

const projects = [
  {
    name: "IndicDocAI",
    repo: "https://github.com/siddhi7921/indic-doc-layout-ocr",
    live: "https://indicdocai.netlify.app/",
    description: "AI-assisted Indic document layout and OCR project for extracting structure from regional-language documents.",
    tags: "Document AI · OCR · Layout analysis",
  },
  {
    name: "QueryForge",
    repo: "https://github.com/siddhi7921/queryforge-text2sql",
    live: "https://crafted-by-siddhinath-chakraborty.vercel.app/",
    description: "Text-to-SQL project that helps turn natural-language questions into useful database queries.",
    tags: "AI · Text-to-SQL · Developer tools",
  },
  {
    name: "MedCare Pro",
    repo: "https://github.com/siddhi7921/medcare-telemedicine-portal",
    live: "https://medcare-telemedicine-portal-lime.vercel.app/",
    description: "Browser-first smart clinic and telemedicine demo with patient and doctor workflows, AI-assisted triage, appointment management, and digital prescriptions.",
    tags: "Healthcare · React · TypeScript",
  },
];

function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 antialiased">
      <header className="bg-white shadow">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-white font-semibold">SN</div>
            <div><h1 className="text-lg font-bold">Siddhinath Chakraborty</h1><p className="text-xs text-gray-500">B.Tech CSE (AI &amp; ML) • RCCIIT Kolkata</p></div>
          </div>
          <nav className="space-x-4 text-sm"><a href="#about" className="hover:underline">About</a><a href="#projects" className="hover:underline">Projects</a><a href="#contact" className="hover:underline">Contact</a></nav>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-6 py-12">
        <section className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight">Hi, I’m Siddhinath — building smart things with code.</h2>
            <p className="mt-4 text-lg text-gray-700">I’m a B.Tech student at RCCIIT Kolkata studying Computer Science with a focus on AI &amp; ML. I enjoy building useful AI and web development projects.</p>
            <div className="mt-6 flex flex-wrap gap-3"><a href="#projects" className="inline-block px-5 py-3 bg-indigo-600 text-white rounded-lg shadow hover:opacity-95">Explore my projects</a><a href="#contact" className="inline-block px-5 py-3 border border-gray-300 rounded-lg">Get in touch</a></div>
            <div className="mt-6 text-sm text-gray-600 space-y-1"><p>Phone: <a href="tel:+917586089492" className="hover:underline">+91 75860 89492</a></p><p>Email: <a href="mailto:siddhinathchakraborty@gmail.com" className="hover:underline">siddhinathchakraborty@gmail.com</a></p><p>GitHub: <a href="https://github.com/siddhi7921" className="hover:underline">github.com/siddhi7921</a></p></div>
          </div>
          <div className="flex items-center justify-center"><div className="w-64 h-64 rounded-2xl bg-gradient-to-br from-pink-100 to-indigo-100 flex items-center justify-center shadow-lg"><div className="text-center p-4"><div className="w-28 h-28 rounded-full bg-white flex items-center justify-center text-2xl font-bold">SN</div><p className="mt-3 text-sm text-gray-600">Siddhinath Chakraborty</p></div></div></div>
        </section>
        <section id="about" className="mt-16 bg-white rounded-2xl p-6 shadow-sm"><h3 className="text-2xl font-semibold">About Me</h3><p className="mt-3 text-gray-700">I’m a B.Tech CSE (AI &amp; ML) student at RCCIIT Kolkata, interested in building thoughtful software across AI, document understanding, healthcare, and web development.</p><div className="mt-4 grid sm:grid-cols-2 gap-4"><div><h4 className="font-semibold">Skills</h4><ul className="mt-2 text-sm text-gray-600 list-disc list-inside"><li>Java, C, Python</li><li>React, TypeScript, Tailwind CSS</li><li>AI/ML fundamentals</li></ul></div><div><h4 className="font-semibold">Interests</h4><ul className="mt-2 text-sm text-gray-600 list-disc list-inside"><li>AI applications and document intelligence</li><li>Web development</li><li>Chess and visual content creation</li></ul></div></div></section>
        <section id="projects" className="mt-10"><h3 className="text-2xl font-semibold">Featured Projects</h3><p className="text-sm text-gray-600 mt-2">Explore the live demos and source repositories for my recent work.</p><div className="mt-4 grid gap-4 md:grid-cols-3">{projects.map(project => <article key={project.name} className="flex flex-col rounded-xl bg-white p-5 shadow-sm"><div className="text-xs font-bold uppercase tracking-wide text-indigo-600">{project.tags}</div><h4 className="mt-2 text-lg font-semibold">{project.name}</h4><p className="mt-2 flex-1 text-sm leading-6 text-gray-600">{project.description}</p><div className="mt-5 flex flex-wrap gap-3 text-sm font-semibold"><a className="text-indigo-700 hover:underline" href={project.live} target="_blank" rel="noreferrer">Live demo ↗</a><a className="text-gray-700 hover:underline" href={project.repo} target="_blank" rel="noreferrer">GitHub ↗</a></div></article>)}</div><p className="mt-4 text-sm text-gray-600">A concise project summary for resumes is available in <a className="font-semibold text-indigo-700 underline" href="/projects-resume.md">Projects Resume Addendum</a>.</p></section>
        <section id="contact" className="mt-10 bg-white rounded-2xl p-6 shadow-sm"><h3 className="text-2xl font-semibold">Contact</h3><p className="text-sm text-gray-600 mt-2">For collaboration and project inquiries, send me an email.</p><a className="mt-4 inline-block rounded-lg bg-indigo-600 px-4 py-3 text-white hover:opacity-95" href="mailto:siddhinathchakraborty@gmail.com">siddhinathchakraborty@gmail.com</a></section>
      </main>
      <footer className="mt-12 py-6 bg-white border-t"><div className="max-w-5xl mx-auto px-6 text-center text-sm text-gray-500">© {new Date().getFullYear()} Siddhinath Chakraborty — Built with ❤️</div></footer>
    </div>
  );
}

export default App;
