import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, Github, Mail, FileText, Linkedin, Award, MapPin } from "lucide-react";
import { profile, interests, optional, cvPath } from "@/data/profile";
import { projects } from "@/data/projects";
import SiteNav from "@/components/SiteNav";
import Reveal from "@/components/Reveal";

const research = projects.filter(p => p.type === "Research");
const engineering = projects.filter(p => p.type === "Engineering");
const experience = [
 {company:"Oracle India",role:"Software Engineering Intern",when:"May – July 2026 · OCI File Storage Services · Bengaluru",body:"Built a modular Java/Python fault-injection framework for distributed-storage resilience testing across network, NFS/SMB high-availability and Istio service-mesh scenarios. Automated planning, execution, evidence capture, validation and recovery; the résumé reports an 80% reduction in manual effort and 10+ engineering hours saved per campaign. Deployed on Oracle Kubernetes Engine and adopted for ongoing resilience testing.",chips:[{value:"80%",label:"less manual effort (résumé-reported)"},{value:"10+ h",label:"saved per campaign (résumé-reported)"}]},
 {company:"Oracle",role:"Software Engineering Intern",when:"Oracle NoSQL Database · dates to confirm",body:"Worked on a Query Workbench IntelliJ plugin. Public-facing details are intentionally limited to the verified project context.",chips:[]},
 {company:"Quest Global",role:"Intern",when:"Digital Health Platform · dates to confirm",body:"Internship experience within a digital health platform. Further responsibilities are not expanded beyond the details currently available.",chips:[]}
];
const awards = [
 "EY Scholarship 2025 — Top 50 All-India Finalist",
 "IEEE MYOSA 2.0 / FLEPS 2025 — selected for Singapore programme",
 "Texas Instruments BYTE 2025 — selected participant",
 "Code.INIT() Hackathon, NIT Calicut — Second Runner-up; team lead",
 "JEE Advanced — top 1.8% · JEE Main — 98.7 percentile · KEAM — AIR 211",
 "300+ LeetCode problems · 50-Day Consistency badge"
];
const hasCv = fs.existsSync(path.join(process.cwd(), "public", cvPath));

export default function Home(){
 return <>
  <SiteNav home/>
  <main id="main">
   <section className="hero shell" id="top">
    <div className="hero-copy">
     <p className="kicker">Electronics &amp; Communication Engineering · NIT Calicut</p>
     <h1>Angelia Aju Mathai</h1>
     <p className="hero-role">AI/ML research · Software engineering</p>
     <p className="hero-intro">{profile.intro}</p>
     <div className="hero-actions">
      <a className="btn btn-primary" href="#research">Read the research <ArrowRight size={16} aria-hidden/></a>
      {hasCv && <a className="btn btn-ghost" href={cvPath} download><FileText size={16} aria-hidden/> Download CV</a>}
      <a className="btn btn-ghost" href="#contact"><Mail size={16} aria-hidden/> Contact</a>
     </div>
     <ul className="hero-links">
      <li><a href={profile.github} target="_blank" rel="noreferrer"><Github size={16} aria-hidden/> GitHub</a></li>
      {profile.linkedin && <li><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} aria-hidden/> LinkedIn</a></li>}
      <li><span><MapPin size={16} aria-hidden/> Kozhikode, India</span></li>
     </ul>
    </div>
    <aside className="glance" aria-label="At a glance">
     <h2 className="side-title">At a glance</h2>
     <dl>
      <div><dt>Degree</dt><dd>B.Tech, Electronics and Communication Engineering</dd></div>
      <div><dt>Institution</dt><dd>{profile.institution}</dd></div>
      <div><dt>CGPA (major)</dt><dd className="num">{profile.cgpa}</dd></div>
      <div><dt>AI &amp; ML minor</dt><dd className="num">{profile.minor}</dd></div>
      <div><dt>Graduating</dt><dd>{profile.graduation}</dd></div>
      <div><dt>Applying for</dt><dd>MS in Computer Science; MS in Computer Science with AI</dd></div>
     </dl>
    </aside>
   </section>

   <section className="interests" aria-label="Research interests">
    <div className="shell interests-inner">
     <h2 className="side-title">Research interests</h2>
     <ul>{interests.map(i => <li key={i}>{i}</li>)}</ul>
    </div>
   </section>

   <section className="section shell" id="profile"><Reveal>
    <div className="profile-layout"><h2>Engineering foundations. Research-led curiosity.</h2><div className="profile-copy"><p>I am pursuing a B.Tech in Electronics and Communication Engineering at the National Institute of Technology Calicut, alongside a minor in Artificial Intelligence and Machine Learning.</p><p>My work spans partially observable decision-making, multi-agent planning, model behaviour under composed transformations, generative models for medical imaging, IoT and distributed software systems.</p><p>I enjoy moving between theory and implementation: formulating a problem, understanding the assumptions behind a method, and building systems that make the idea testable.</p><blockquote>“I am interested in systems that must reason under uncertainty — and in the mathematics and engineering that make them work.”</blockquote></div></div>
   </Reveal></section>

   <section className="section band-alt" id="research"><div className="shell"><Reveal>
    <div className="section-head"><h2>Questions before solutions.</h2><p>Current and recent work in intelligent decision-making, model behaviour and medical imaging.</p></div>
    <ul className="research-list">{research.map(p=><li key={p.slug}><Link href={`/projects/${p.slug}`} className="research-item">
     <div className="item-main"><p className="item-meta">{p.category} · {p.date}</p><h3>{p.title}</h3><p className="item-sub">{p.subtitle}</p><p>{p.summary}</p>
      {p.highlights && <ul className="stats" aria-label="Reported results">{p.highlights.map(h=><li key={h.value+h.label}><b>{h.value}</b><span>{h.label}</span></li>)}</ul>}
      <ul className="tags" aria-label="Topics">{p.tags.slice(0,6).map(t=><li key={t}>{t}</li>)}</ul></div>
     <span className="item-go" aria-hidden><ArrowUpRight size={22}/></span><span className="sr-only">Read case study: {p.title}</span></Link></li>)}</ul>
   </Reveal></div></section>

   <section className="section shell" id="work"><Reveal>
    <div className="section-head"><h2>Systems made to be useful.</h2><p>Selected projects spanning connected devices, cloud services, developer tooling and retrieval systems.</p></div>
    <ul className="work-grid">{engineering.map(p=><li key={p.slug}><Link href={`/projects/${p.slug}`} className="work-card">
     <p className="item-meta">{p.category} · {p.date}</p><h3>{p.title}</h3><p>{p.summary}</p>
     <ul className="tags" aria-label="Stack">{p.tags.slice(0,6).map(t=><li key={t}>{t}</li>)}</ul>
     <span className="card-go">Read case study <ArrowRight size={16} aria-hidden/></span></Link></li>)}</ul>
   </Reveal></section>

   <section className="section band" id="experience"><div className="shell"><Reveal>
    <div className="section-head"><h2>Learning in production contexts.</h2><p>Building and testing software in engineering teams.</p></div>
    <div className="experience-list">{experience.map((e,i)=><article className="experience-row" key={e.company+i}><p className="experience-when">{e.when}</p><div><p className="experience-company">{e.company}</p><h3>{e.role}</h3><p>{e.body}</p>{e.chips.length>0 && <ul className="stats" aria-label="Reported results">{e.chips.map(c=><li key={c.value}><b>{c.value}</b><span>{c.label}</span></li>)}</ul>}</div></article>)}</div>
   </Reveal></div></section>

   <section className="section shell" id="education"><Reveal>
    <div className="section-head"><h2>Education and recognition.</h2><p>Academic preparation, interdisciplinary study and selected recognition.</p></div>
    <div className="education-layout"><div className="education-main"><p className="item-meta">2023 – August 2027</p><h3>National Institute of Technology Calicut</h3><p>B.Tech in Electronics and Communication Engineering</p><div className="education-scores"><div><span>Major CGPA</span><b>9.49 / 10</b></div><div><span>AI &amp; ML minor</span><b>9.75 / 10</b></div></div></div><div className="coursework"><h3 className="side-title">Relevant coursework</h3><ul>{["Data Structures & Algorithms","Probability & Statistics","Linear Algebra","Operating Systems","Computer Networks","Database Management Systems","Machine Learning","Optimization"].map(c=><li key={c}>{c}</li>)}</ul></div></div>
    <ul className="awards-list">{awards.map(a=><li key={a}><Award size={18} aria-hidden/><p>{a}</p></li>)}</ul>
   </Reveal></section>

   {optional.publications.show && <section className="section shell" id="publications"><div className="section-head"><h2>Publications.</h2></div>{optional.publications.items.length===0 ? <p className="muted">Add entries in data/profile.ts.</p> : <ul className="awards-list">{optional.publications.items.map(x=><li key={x.title}><FileText size={18} aria-hidden/><p>{x.url?<a href={x.url}>{x.title}</a>:x.title}<br/><span className="muted">{x.venue}, {x.year}</span></p></li>)}</ul>}</section>}

   <section className="contact-section" id="contact"><div className="shell contact-layout"><div><h2>Good work begins with a conversation.</h2><p>For research conversations, graduate study, collaboration or engineering opportunities, feel free to reach out.</p></div>
    <ul className="contact-details">
     <li><a href={`mailto:${profile.email}`}><Mail size={18} aria-hidden/><span>{profile.email}</span><ArrowUpRight size={16} aria-hidden/></a></li>
     <li><a href={profile.github} target="_blank" rel="noreferrer"><Github size={18} aria-hidden/><span>github.com/Angeliaaju</span><ArrowUpRight size={16} aria-hidden/></a></li>
     {profile.linkedin && <li><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} aria-hidden/><span>LinkedIn</span><ArrowUpRight size={16} aria-hidden/></a></li>}
     {hasCv && <li><a href={cvPath} download><FileText size={18} aria-hidden/><span>Curriculum vitae (PDF)</span><ArrowUpRight size={16} aria-hidden/></a></li>}
     {optional.statement.show && optional.statement.url && <li><a href={optional.statement.url}><FileText size={18} aria-hidden/><span>Statement of purpose</span><ArrowUpRight size={16} aria-hidden/></a></li>}
    </ul></div>
    {optional.recommenders.show && optional.recommenders.items.length>0 && <div className="shell recommenders"><h3 className="side-title">Recommenders</h3><ul>{optional.recommenders.items.map(r=><li key={r.name}>{r.name}, {r.role}</li>)}</ul></div>}
   </section>
  </main>
  <footer className="footer shell"><span>© {new Date().getFullYear()} Angelia Aju Mathai</span><a href="#top">Back to top</a></footer>
 </>
}
