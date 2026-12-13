import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Mail } from "lucide-react";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import SiteNav from "@/components/SiteNav";
import ImageZoom from "@/components/ImageZoom";
import ProjectRail from "@/components/ProjectRail";

const researchPdfs: Record<string, { file: string; label: string }> = {
  "shift-algebra": { file: "/ShiftAlgebra.pdf", label: "Shift Algebra research document" },
  "deep-pomcp": { file: "/Deep-POMCP.pdf", label: "Deep-POMCP research document" },
  "ehc-cyclegan": { file: "/Edge-HU%20Conditioned%20CycleGAN.pdf", label: "EHC-CycleGAN research document" },
};

const dims: Record<string,[number,number]> = {
  "/images/pantrysync-architecture.png":[1885,2048],
  "/images/microservice-hackathon-architecture.png":[1446,2048],
  "/images/codeinit-user-management-architecture.png":[1325,2048],
  "/images/shift-algebra-architecture.jpeg":[1170,828],
  "/images/deep-pomcp-architecture.jpeg":[983,1267],
  "/images/ehc-cyclegan-architecture.jpeg":[1170,395],
  "/images/smritim-app-architecture.png":[2048,814],
  "/images/smritim-backend-architecture.png":[2048,1201]
};

function ShiftAlgebraVisual() {
 const stages: {number:string; title:string; subtitle:string; items?:string[]; formula?:string; body?:string; footerTitle:string; footer:string}[] = [
  {
   number:"01", title:"CALIBRATION INPUTS", subtitle:"Observed for each classifier",
   items:["Clean reference","Single transformations","Directed pair outcomes"],
   footerTitle:"FULL-PAIR SETTING", footer:"15 unordered pairs · 30 directed measurements"
  },
  {
   number:"02", title:"PAIR INTERACTION", subtitle:"Isolate what a pair adds beyond single shifts",
   formula:"r(i→j) = M(i∘j) − M(i) − M(j) + M(clean)",
   body:"The residual subtracts each measured single-shift effect from the directed pair, then restores the clean baseline.",
   footerTitle:"DIRECTION RETAINED", footer:"i → j and j → i are measured separately"
  },
  {
   number:"03", title:"COMPOSITION FEATURES", subtitle:"Pair signals + context",
   items:["Directed + symmetrized pair summaries","Independent-retention / envelope baselines","Composition descriptors","Model metadata"],
   footerTitle:"FORECASTING HEADS", footer:"Separate regularized ridge heads · length scaling selected on development data"
  },
  {
   number:"04", title:"BEHAVIOUR FORECASTS", subtitle:"Six coordinates · longer compositions held out",
   items:["Classification margin","Penultimate-feature centroid drift","Expected Calibration Error (ECE)","Mean confidence","Balanced accuracy","Overall accuracy"],
   footerTitle:"FORECASTER BOUNDARY", footer:"Classifier unchanged · calibration measurements required · not zero-shot"
  }
 ];
 const evidence = [
  {
   tone:"teal", label:"SEALED CIFAR-100 CONFIRMATION", headline:"54.2%", caption:"lower macro normalized six-coordinate MAE",
   beforeAfter:"0.554 → 0.254", foot:"Clean / metadata-only g0 baseline · synthetic-corruption compositions",
   details:[
    ["95% hierarchical interval","Improvement: [0.152, 0.538]"],
    ["Controlled model-rank Spearman","0.302 → 0.811"],
    ["Accuracy top-one selection regret","1.560 → 0.382 pp"]
   ],
   note:"Preregistered full-vector confirmation gate passed."
  },
  {
   tone:"blue", label:"STRICT NO-REFIT TRANSFER", headline:"64.3%", caption:"lower macro normalized MAE",
   beforeAfter:"0.912 → 0.326", foot:"Six unseen lightweight CIFAR-100 architecture families",
   details:[
    ["Pipeline status","Frozen: no coefficient, feature, scale, exponent or pair-design refitting"],
    ["Model-ranking Spearman","0.054 → 0.779"],
    ["Top-one accuracy regret","2.872 → 0.307 pp"]
   ],
   note:"All six forecast coordinates improved across every architecture-family mean. 95% interval: [0.381, 0.789]."
  }
 ];
 return <section className="shift-visual" aria-label="Shift Algebra forecasting method and held-out evidence">
  <div className="shift-visual-heading">
   <div>
    <p className="shift-kicker">COMPOSITION-AWARE ROBUSTNESS FORECASTING</p>
    <h2>From calibration measurements to held-out forecasts</h2>
    <p>Can directed-pair measurements forecast behaviour on longer, held-out transformation sequences?</p>
   </div>
   <div className="shift-badge">
    <span>SECOND-STAGE FORECASTER</span>
    <strong>Classifier stays fixed</strong>
    <small>A calibration-driven prediction layer · per-model measurements required</small>
   </div>
  </div>
  <div className="shift-stage-grid">
   {stages.map((stage, index)=><div className={`shift-stage shift-stage-${index+1}`} key={stage.number}>
    <div className="shift-stage-title">
     <span className="shift-stage-number">{stage.number}</span>
     <strong>{stage.title}</strong>
    </div>
    <p className="shift-stage-subtitle">{stage.subtitle}</p>
    {stage.items && <ul className="shift-stage-items">{stage.items.map(item=><li key={item}>{item}</li>)}</ul>}
    {stage.formula && <div className="shift-formula">{stage.formula}</div>}
    {stage.body && <p className="shift-stage-body">{stage.body}</p>}
    {stage.footerTitle && <div className="shift-stage-footer"><span>{stage.footerTitle}</span><p>{stage.footer}</p></div>}
   </div>)}
  </div>
  <div className="shift-evidence-heading">
   <span/>
   <div><strong>HELD-OUT EVIDENCE</strong><p>Pair-aware forecasting improved aggregate error and model selection; the frozen method also transferred across architectures.</p></div>
  </div>
  <div className="shift-evidence-grid">
   {evidence.map(card=><section className={`shift-evidence-card shift-${card.tone}`} key={card.label}>
    <div className="shift-evidence-primary">
     <span className="shift-evidence-label">{card.label}</span>
     <strong className="shift-evidence-number">{card.headline}</strong>
     <p>{card.caption}</p>
     <b className="shift-before-after">{card.beforeAfter}</b>
     <small>{card.foot}</small>
    </div>
    <div className="shift-evidence-detail">
     {card.details.map(([label,value])=><div className="shift-evidence-metric" key={label}><span>{label}</span><strong>{value}</strong></div>)}
     <p className="shift-evidence-note">{card.note}</p>
    </div>
   </section>)}
  </div>
  <div className="shift-visual-footnote">
   <p><strong>OUTPUTS</strong> Margin · penultimate-feature centroid drift · ECE · balanced accuracy · overall accuracy · mean confidence.</p>
   <p><strong>SCOPE</strong> Headline confirmation and transfer results are from synthetic CIFAR-100 experiments using the same transformation system. The study also spans CIFAR-10 and EMNIST; independent-dataset generalization and official CIFAR-C evaluation are not established.</p>
  </div>
  <style>{`
   .shift-visual{margin:42px 0 54px;padding:30px;background:#f3f6f8;border:1px solid #dce3e8;border-radius:4px;color:#263441}
   .shift-visual-heading{display:flex;justify-content:space-between;align-items:flex-start;gap:24px;margin-bottom:26px}
   .shift-kicker,.shift-evidence-label,.shift-stage-footer span,.shift-badge span{font:700 10px/1.4 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.12em;color:#397e7a}
   .shift-visual-heading h2{font:600 clamp(24px,3vw,34px)/1.15 Georgia,serif;margin:8px 0;color:#24313d}
   .shift-visual-heading p{margin:0;color:#566675;font-size:14px;line-height:1.55}
   .shift-badge{flex:0 0 220px;background:#fff;border:1px solid #dce3e8;border-radius:10px;padding:14px}
   .shift-badge strong,.shift-badge small{display:block}
   .shift-badge strong{font:600 16px Georgia,serif;margin:8px 0 4px}
   .shift-badge small{font-size:11px;line-height:1.45;color:#6c7883}
   .shift-stage-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
   .shift-stage{background:#fff;border:1px solid #dce3e8;border-radius:10px;padding:16px;min-width:0;display:flex;flex-direction:column}
   .shift-stage-title{display:flex;align-items:center;gap:9px;min-height:28px}
   .shift-stage-title strong{font:700 11px/1.3 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.07em}
   .shift-stage-number{display:grid;place-items:center;width:23px;height:23px;border-radius:50%;background:#e7f2f0;color:#287c76;font-size:10px;font-weight:700}
   .shift-stage-subtitle{font-size:11px!important;color:#78838d!important;line-height:1.4!important;margin:8px 0 12px!important;min-height:30px}
   .shift-stage-items{list-style:none;padding:0;margin:0;display:grid;gap:7px}
   .shift-stage-items li{position:relative;background:#f2f5f7;border-radius:6px;padding:9px 9px 9px 20px;font-size:11px;line-height:1.35;color:#42515e}
   .shift-stage-items li:before{content:"";position:absolute;left:9px;top:14px;width:5px;height:5px;border-radius:50%;background:#398b83}
   .shift-formula{background:#fff5eb;border:1px solid #f0ddc8;border-radius:7px;padding:17px 10px;text-align:center;font:600 12px/1.6 Georgia,serif;color:#70513d;overflow-wrap:anywhere}
   .shift-stage-body{font-size:11px!important;line-height:1.55!important;color:#586674!important;margin:12px 0!important}
   .shift-stage-footer{margin-top:auto;background:#eef4f6;border-radius:7px;padding:11px;margin-top:14px}
   .shift-stage-footer span{font-size:9px}
   .shift-stage-footer p{font-size:10px!important;line-height:1.45!important;margin:5px 0 0!important;color:#51616d!important}
   .shift-evidence-heading{display:flex;align-items:flex-start;gap:12px;margin:26px 0 12px}
   .shift-evidence-heading>span{width:25px;height:3px;background:#398b83;margin-top:7px;flex:none}
   .shift-evidence-heading strong{font:700 10px ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.12em}
   .shift-evidence-heading p{font-size:12px!important;color:#65717c!important;margin:5px 0 0!important}
   .shift-evidence-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
   .shift-evidence-card{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:16px;background:#fff;border:1px solid #dce3e8;border-radius:10px;padding:17px;border-left:6px solid #29958c}
   .shift-blue{border-left-color:#4b759d}
   .shift-evidence-primary{display:flex;flex-direction:column;align-items:flex-start}
   .shift-evidence-label{font-size:9px;background:#eaf3f4;padding:6px 8px;border-radius:4px}
   .shift-blue .shift-evidence-label{background:#edf1f7;color:#4b759d}
   .shift-evidence-number{font:500 clamp(38px,4vw,54px)/1 Georgia,serif;margin:18px 0 5px;color:#253444}
   .shift-evidence-primary p{font-size:11px!important;line-height:1.4!important;margin:0 0 10px!important;color:#596875!important}
   .shift-before-after{font:500 19px Georgia,serif;color:#33414e}
   .shift-evidence-primary small{font-size:10px;line-height:1.45;color:#7a858e;margin-top:8px}
   .shift-evidence-detail{border-left:1px solid #e2e7eb;padding-left:15px;display:flex;flex-direction:column;gap:12px}
   .shift-evidence-metric span{display:block;font:700 9px ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.08em;color:#7a858e;text-transform:uppercase;margin-bottom:4px}
   .shift-evidence-metric strong{font:500 16px Georgia,serif;color:#33414e;line-height:1.35}
   .shift-evidence-note{margin:auto 0 0!important;padding:9px;background:#eff5f5;border-radius:5px;font-size:10px!important;line-height:1.45!important;color:#52616c!important}
   .shift-visual-footnote{border-top:1px solid #dce3e8;margin-top:17px;padding-top:11px}
   .shift-visual-footnote p{font-size:10px!important;line-height:1.5!important;color:#75818b!important;margin:4px 0!important}
   .shift-visual-footnote strong{font:700 9px ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.08em;color:#53616d}
   @media(max-width:900px){.shift-stage-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.shift-evidence-grid{grid-template-columns:1fr}}
   @media(max-width:560px){.shift-visual{padding:17px;margin:28px 0 38px}.shift-visual-heading{display:block}.shift-badge{margin-top:15px}.shift-stage-grid{grid-template-columns:1fr}.shift-stage-subtitle{min-height:0}.shift-evidence-card{grid-template-columns:1fr}.shift-evidence-detail{border-left:0;border-top:1px solid #e2e7eb;padding:12px 0 0}}
  `}</style>
 </section>;
}

export function generateStaticParams(){return projects.map(p=>({slug:p.slug}));}
export function generateMetadata({params}:{params:{slug:string}}):Metadata{
 const p=projects.find(x=>x.slug===params.slug); if(!p) return {};
 return {title:p.title,description:p.summary,openGraph:{title:`${p.title} | Angelia Aju Mathai`,description:p.summary,type:"article"}};
}
export default function ProjectPage({params}:{params:{slug:string}}){
 const i=projects.findIndex(x=>x.slug===params.slug); if(i<0) notFound();
 const p=projects[i], prev=projects[i-1], next=projects[i+1], size=p.image?dims[p.image]:undefined;
 const isShiftAlgebra = p.slug === "shift-algebra";
 const researchPdf = researchPdfs[p.slug];
 const shiftCoveredSections = new Set([
  "Six behavioural coordinates",
  "Pairwise interaction residual",
  "Calibration design and features",
  "Sealed CIFAR-100 confirmation",
  "Model-selection consequences",
  "Transfer without refitting",
  "Architecture-transfer model selection"
 ]);
 const visibleSections = isShiftAlgebra
  ? p.sections.filter(s => !shiftCoveredSections.has(s[0]))
  : p.sections;
 return <>
  <SiteNav/>
  <main id="main" className="detail shell">
   <Link href="/#top" className="back-link"><ArrowLeft size={16} aria-hidden/> Back to portfolio</Link>
   <p className="item-meta">{p.category} · {p.date}</p>
   <h1>{p.title}</h1><p className="detail-sub">{p.subtitle}</p>
   <p className="detail-intro">{p.summary}</p>
   {!isShiftAlgebra && p.highlights && <ul className="stats" aria-label="Reported results">{p.highlights.map(h=><li key={h.value+h.label}><b>{h.value}</b><span>{h.label}</span></li>)}</ul>}
   <ul className="tags detail-tags" aria-label="Topics and stack">{p.tags.map(t=><li key={t}>{t}</li>)}</ul>
   {isShiftAlgebra && <ShiftAlgebraVisual/>}
   {!isShiftAlgebra && p.image && size && <ImageZoom src={p.image} alt={`${p.title} system architecture diagram`} width={size[0]} height={size[1]} caption="System architecture · supplied project diagram"/>}
   {!isShiftAlgebra && p.architectureImage && <ImageZoom
    src={p.architectureImage}
    alt={p.architectureImageAlt ?? `${p.title} architecture diagram`}
    width={dims[p.architectureImage]?.[0] ?? 1200}
    height={dims[p.architectureImage]?.[1] ?? 800}
    caption={`Research architecture · ${p.title}`}
   />}
   {!isShiftAlgebra && p.architectureImages?.map(diagram => <ImageZoom
    key={diagram.src}
    src={diagram.src}
    alt={diagram.alt}
    width={diagram.width}
    height={diagram.height}
    caption={diagram.caption}
   />)}
   <div className="detail-layout">
    <aside className="detail-side">
     <p className="side-title">{p.type} project</p>
     {p.links?.map(l=><a className="side-link" href={l.url} target="_blank" rel="noreferrer" key={l.url}><Github size={16} aria-hidden/>{l.label}<ArrowUpRight size={14} aria-hidden/></a>)}
     <a className="side-link" href={`mailto:${profile.email}`}><Mail size={16} aria-hidden/>Discuss this work<ArrowUpRight size={14} aria-hidden/></a>
     <ProjectRail sections={visibleSections.map(s=>s[0])}/>
    </aside>
    <article className="detail-body">
     {visibleSections.map((s,n)=><section key={s[0]} id={`s-${n}`}><h2>{s[0]}</h2><p>{s[1]}</p></section>)}
     <aside className="source-note">{p.note}</aside>
    </article>
   </div>
   {researchPdf && <section className="research-pdf" aria-labelledby="research-pdf-title">
    <div className="research-pdf-heading">
     <div>
      <p className="research-pdf-kicker">PRIMARY SOURCE · FULL DOCUMENT</p>
      <h2 id="research-pdf-title">Read the Full Research</h2>
      <p>Explore the complete research document in your browser, without leaving this project page.</p>
     </div>
     <div className="research-pdf-actions">
      <a href={researchPdf.file} target="_blank" rel="noopener noreferrer">Open in new tab <ArrowUpRight size={14} aria-hidden/></a>
      <a href={researchPdf.file} download>Download PDF <ArrowRight size={14} aria-hidden/></a>
     </div>
    </div>
    <div className="research-pdf-frame">
     <iframe src={`${researchPdf.file}#toolbar=1&navpanes=0&view=FitH`}
      title={researchPdf.label} className="research-pdf-iframe" loading="lazy"/>
    </div>
    <p className="research-pdf-fallback">If the document does not display in your browser, <a href={researchPdf.file} target="_blank" rel="noopener noreferrer">open the PDF directly</a>.</p>
    <style>{`
     .research-pdf{margin:58px 0 34px;padding-top:34px;border-top:1px solid var(--line,#e5e7eb)}
     .research-pdf-heading{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;margin-bottom:20px}
     .research-pdf-kicker{font:700 10px/1.4 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.13em;color:var(--accent,#398b83);margin:0 0 9px}
     .research-pdf-heading h2{font:600 clamp(26px,3vw,36px)/1.15 Georgia,serif;margin:0 0 9px}
     .research-pdf-heading p:not(.research-pdf-kicker){font-size:14px;line-height:1.6;color:var(--muted,#68737d);margin:0;max-width:600px}
     .research-pdf-actions{display:flex;flex-wrap:wrap;gap:9px;flex:none}
     .research-pdf-actions a{display:inline-flex;align-items:center;gap:8px;padding:10px 13px;border:1px solid var(--line,#dce2e7);border-radius:7px;font-size:12px;text-decoration:none}
     .research-pdf-actions a:hover{border-color:currentColor}
     .research-pdf-frame{width:100%;height:min(85vh,1000px);min-height:620px;overflow:hidden;border:1px solid var(--line,#dce2e7);border-radius:8px;background:#f4f5f6}
     .research-pdf-iframe{display:block;width:100%;height:100%;border:0;background:#fff}
     .research-pdf-fallback{font-size:12px;color:var(--muted,#68737d);margin:10px 0 0}
     .research-pdf-fallback a{text-decoration:underline;text-underline-offset:3px}
     @media(max-width:700px){.research-pdf{margin-top:42px}.research-pdf-heading{display:block}.research-pdf-actions{margin-top:16px}.research-pdf-frame{height:75vh;min-height:480px}}
    `}</style>
   </section>}
   <nav className="pager" aria-label="More projects">
    {prev ? <Link href={`/projects/${prev.slug}`} rel="prev"><span><ArrowLeft size={14} aria-hidden/> Previous</span><b>{prev.title}</b></Link> : <span/>}
    {next ? <Link href={`/projects/${next.slug}`} rel="next" className="pager-next"><span>Next <ArrowRight size={14} aria-hidden/></span><b>{next.title}</b></Link> : <span/>}
   </nav>
  </main>
  <footer className="footer shell"><span>© {new Date().getFullYear()} Angelia Aju Mathai</span><Link href="/#top">Back to top</Link></footer>
 </>
}
