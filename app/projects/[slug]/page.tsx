import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Mail } from "lucide-react";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import SiteNav from "@/components/SiteNav";
import ImageZoom from "@/components/ImageZoom";
import ProjectRail from "@/components/ProjectRail";

const dims: Record<string,[number,number]> = {
  "/images/pantrysync-architecture.png":[1885,2048],
  "/images/microservice-hackathon-architecture.png":[1446,2048],
  "/images/codeinit-user-management-architecture.png":[1325,2048]
};
export function generateStaticParams(){return projects.map(p=>({slug:p.slug}));}
export function generateMetadata({params}:{params:{slug:string}}):Metadata{
 const p=projects.find(x=>x.slug===params.slug); if(!p) return {};
 return {title:p.title,description:p.summary,openGraph:{title:`${p.title} | Angelia Aju Mathai`,description:p.summary,type:"article"}};
}
export default function ProjectPage({params}:{params:{slug:string}}){
 const i=projects.findIndex(x=>x.slug===params.slug); if(i<0) notFound();
 const p=projects[i], prev=projects[i-1], next=projects[i+1], size=p.image?dims[p.image]:undefined;
 return <>
  <SiteNav/>
  <main id="main" className="detail shell">
   <Link href="/#top" className="back-link"><ArrowLeft size={16} aria-hidden/> Back to portfolio</Link>
   <p className="item-meta">{p.category} · {p.date}</p>
   <h1>{p.title}</h1><p className="detail-sub">{p.subtitle}</p>
   <p className="detail-intro">{p.summary}</p>
   {p.highlights && <ul className="stats" aria-label="Reported results">{p.highlights.map(h=><li key={h.value+h.label}><b>{h.value}</b><span>{h.label}</span></li>)}</ul>}
   <ul className="tags detail-tags" aria-label="Topics and stack">{p.tags.map(t=><li key={t}>{t}</li>)}</ul>
   {p.image && size && <ImageZoom src={p.image} alt={`${p.title} system architecture diagram`} width={size[0]} height={size[1]} caption="System architecture · supplied project diagram"/>}
   <div className="detail-layout">
    <aside className="detail-side">
     <p className="side-title">{p.type} project</p>
     {p.links?.map(l=><a className="side-link" href={l.url} target="_blank" rel="noreferrer" key={l.url}><Github size={16} aria-hidden/>{l.label}<ArrowUpRight size={14} aria-hidden/></a>)}
     <a className="side-link" href={`mailto:${profile.email}`}><Mail size={16} aria-hidden/>Discuss this work<ArrowUpRight size={14} aria-hidden/></a>
     <ProjectRail sections={p.sections.map(s=>s[0])}/>
    </aside>
    <article className="detail-body">
     {p.sections.map((s,n)=><section key={s[0]} id={`s-${n}`}><h2>{s[0]}</h2><p>{s[1]}</p></section>)}
     <aside className="source-note">{p.note}</aside>
    </article>
   </div>
   <nav className="pager" aria-label="More projects">
    {prev ? <Link href={`/projects/${prev.slug}`} rel="prev"><span><ArrowLeft size={14} aria-hidden/> Previous</span><b>{prev.title}</b></Link> : <span/>}
    {next ? <Link href={`/projects/${next.slug}`} rel="next" className="pager-next"><span>Next <ArrowRight size={14} aria-hidden/></span><b>{next.title}</b></Link> : <span/>}
   </nav>
  </main>
  <footer className="footer shell"><span>© {new Date().getFullYear()} Angelia Aju Mathai</span><Link href="/#top">Back to top</Link></footer>
 </>
}
