import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Boxes, BrainCircuit, Code2, Cpu, Database, Orbit, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

const ventures = [
  { name: "InnoCode Technologies", tag: "Enterprise technology", desc: "Turning complex business challenges into intelligent, connected systems through data, software and cloud engineering.", code: "01", tone: "violet", href: "/companies#innocode", icon: <Code2 /> },
  { name: "AuraNode", tag: "Autonomous retail intelligence", desc: "Making retail operations more intelligent with AI-powered inventory visibility, demand insight and connected workflows.", code: "02", tone: "green", href: "/companies#auranode", icon: <Orbit /> },
  { name: "Orexis", tag: "Industrial intelligence", desc: "Advancing operational performance through industrial data, mining intelligence and applied AI.", code: "03", tone: "blue", href: "/companies#orexis", icon: <Cpu /> }
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-grid" />
        <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" /><div className="hero-orbit orbit-three" />
        <div className="hero-content">
          <div className="hero-kicker"><span className="pulse-dot" /> INDEPENDENT TECHNOLOGY GROUP <span className="kicker-line" /></div>
          <h1>Building intelligent<br/><em>futures.</em></h1>
          <p className="hero-copy">We build businesses and technology that move industries forward — connecting intelligence, engineering and ambition.</p>
          <div className="hero-actions"><Link href="/companies" className="button button-primary">Explore our companies <ArrowUpRight size={17}/></Link><Link href="/about" className="text-link">Discover the Group <ArrowRight size={16}/></Link></div>
        </div>
        <div className="hero-aside"><span>01 / 03</span><span className="aside-rule"/><span>INTELLIGENCE<br/>IN MOTION</span></div>
        <a href="#group" className="scroll-cue"><ArrowDown size={15}/> SCROLL TO EXPLORE</a>
        <div className="hero-bottom-label">INNOCODE TECHNOLOGIES GROUP <span>EST. SOUTH AFRICA</span></div>
      </section>

      <section className="intro-section section-pad" id="group">
        <div className="intro-index">01 <span>— THE GROUP</span></div>
        <div className="intro-main">
          <SectionHeading eyebrow="A GROUP BUILT FOR WHAT'S NEXT" title={<>Technology is the tool.<br/><span className="muted-title">Progress is the purpose.</span></>} />
          <div className="intro-bottom"><p>InnoCode Technologies Group is a growing technology group developing specialist businesses and solutions across enterprise technology, autonomous intelligence and industrial innovation.</p><Link href="/about" className="round-link" aria-label="Learn about the group"><ArrowUpRight/></Link></div>
        </div>
      </section>

      <section className="ventures-section section-pad">
        <div className="section-topline"><span>02 — OUR PORTFOLIO</span><span>THREE FOCUSED DIRECTIONS</span></div>
        <SectionHeading eyebrow="OUR COMPANIES" title={<>Different challenges.<br/><span className="muted-title">One shared ambition.</span></>} copy="Each company is built around a distinct opportunity, united by a belief in practical innovation and measurable impact." />
        <div className="venture-grid">
          {ventures.map(v => <Link href={v.href} className={`venture-card ${v.tone}`} key={v.name}>
            <div className="venture-card-top"><span>{v.code} / PORTFOLIO</span><span className="venture-icon">{v.icon}</span></div>
            <div className="venture-card-bottom"><span className="venture-tag">{v.tag}</span><h3>{v.name}</h3><p>{v.desc}</p><span className="card-arrow"><ArrowUpRight size={19}/></span></div>
          </Link>)}
        </div>
        <div className="portfolio-link"><Link href="/companies" className="text-link">View the group portfolio <ArrowRight size={16}/></Link></div>
      </section>

      <section className="capabilities-section section-pad">
        <div className="capability-visual"><div className="cap-orbit cap-orbit-a"/><div className="cap-orbit cap-orbit-b"/><div className="cap-core"><span>IC</span><small>INTELLIGENCE<br/>BY DESIGN</small></div><div className="cap-node node-a"><Database/></div><div className="cap-node node-b"><BrainCircuit/></div><div className="cap-node node-c"><Boxes/></div></div>
        <div className="capability-copy"><span className="eyebrow">03 — OUR APPROACH</span><h2>We connect the dots between <em>data, technology</em> and real-world outcomes.</h2><p>Our capabilities span the foundations of modern digital business — from the architecture that moves information to the intelligence that helps people make better decisions.</p><Link href="/capabilities" className="button button-outline">Explore our capabilities <ArrowUpRight size={16}/></Link></div>
      </section>

      <section className="statement-section">
        <div className="statement-glow"/>
        <span className="eyebrow">THE INNOCODE MINDSET</span>
        <h2>Make complexity<br/>work <em>for people.</em></h2>
        <p>We believe technology should empower people, strengthen businesses and unlock possibilities that did not exist before.</p>
        <Link href="/innovation" className="text-link">How we think about innovation <ArrowRight size={16}/></Link>
      </section>

      <section className="contact-strip section-pad">
        <div><span className="eyebrow">HAVE A CHALLENGE WORTH SOLVING?</span><h2>Let's build what<br/><em>comes next.</em></h2></div>
        <Link href="/contact" className="button button-primary">Start a conversation <ArrowUpRight size={17}/></Link>
      </section>
    </>
  );
}
