import { SectionHeading } from "@/components/section-heading";
import { BarChart3, BrainCircuit, Cloud, Code2, Database, Workflow } from "lucide-react";

const items = [
  { icon: <BarChart3 />, title: "Business intelligence", desc: "Transform business data into clear, decision-ready insight." },
  { icon: <Database />, title: "Data engineering", desc: "Build dependable data foundations, pipelines and platforms." },
  { icon: <BrainCircuit />, title: "Applied AI & intelligence", desc: "Explore practical AI applications that support people and operations." },
  { icon: <Cloud />, title: "Cloud & architecture", desc: "Design secure, scalable foundations for modern digital systems." },
  { icon: <Code2 />, title: "Software engineering", desc: "Create digital products, applications and systems around real needs." },
  { icon: <Workflow />, title: "Automation & integration", desc: "Connect workflows and systems to reduce friction and improve visibility." }
];

export default function Capabilities() {
  return <><section className="page-hero"><span className="eyebrow">THE GROUP / CAPABILITIES</span><h1>Technology with<br/><em>a job to do.</em></h1><p>Our capabilities bring together the disciplines needed to design, build and evolve intelligent digital systems.</p></section><section className="section-pad capabilities-page"><SectionHeading eyebrow="OUR CAPABILITY AREAS" title="From foundations to intelligence." copy="Capabilities are delivered through the relevant Group company and shaped around each opportunity."/><div className="capability-grid">{items.map((item, i) => <article key={item.title}><div className="capability-icon">{item.icon}</div><span>0{i + 1} / CAPABILITY</span><h3>{item.title}</h3><p>{item.desc}</p></article>)}</div></section><section className="statement-section"><span className="eyebrow">A SYSTEMS-LED MINDSET</span><h2>Start with the problem.<br/><em>Engineer the answer.</em></h2><p>We believe the best solutions begin with understanding the people, processes and outcomes involved.</p></section></>;
}
