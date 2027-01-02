import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Radar, Cpu, Map, ShieldCheck } from "lucide-react";
import { Container, GlassCard } from "@/components/ui";
import { Reveal } from "@/components/animated";

export const metadata: Metadata = {
  title: "Cynexsys Aerospace",
  description: "Cynexsys Aerospace explores affordable UAV concepts, embedded systems, aerial data workflows, and responsible autonomous-systems R&D in Bangladesh.",
};

const capabilities = [
  { icon: Radar, title: "UAV concept development", text: "Early-stage design exploration for compact, affordable, maintainable unmanned aerial platforms, with clear mission requirements and practical build constraints." },
  { icon: Cpu, title: "Embedded systems", text: "Prototyping with microcontrollers, Raspberry Pi-class computers, GPIO, sensors, telemetry interfaces, and edge-computing workflows." },
  { icon: Map, title: "Aerial data applications", text: "Potential applications include mapping, agriculture, environmental monitoring, infrastructure inspection, and disaster-response information gathering." },
  { icon: ShieldCheck, title: "Safety-led development", text: "Documentation, ground testing, maintainability, operator training, and attention to applicable aviation rules are part of the development approach." },
];

export default function AerospacePage() {
  return (
    <div className="py-16 md:py-24">
      <Container>
        <Reveal>
          <div className="mb-5 inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-cyan-200">A Cynexsys engineering vertical</div>
          <h1 className="max-w-5xl text-4xl font-black leading-tight md:text-6xl">Cynexsys Aerospace</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[color:var(--muted)]">Building practical aerospace and autonomous-systems capability from Bangladesh. We explore affordable UAV concepts, embedded electronics, sensor integration, and aerial data applications designed around real operational needs.</p>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-[color:var(--muted)]">This page describes an R&D direction and prototype capability. It does not imply aircraft certification, regulatory approval, commercial flight authorisation, or completed production models.</p>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {capabilities.map((item, index) => {
            const Icon = item.icon;
            return <Reveal key={item.title} delay={index * 0.05}><GlassCard className="h-full p-7 md:p-8"><Icon className="h-7 w-7 text-cyan-300" /><h2 className="mt-5 text-2xl font-black">{item.title}</h2><p className="mt-4 leading-8 text-[color:var(--muted)]">{item.text}</p></GlassCard></Reveal>;
          })}
        </div>
        <div className="mt-12 rounded-3xl border border-[color:var(--line)] bg-[color:var(--panel)] p-7 md:p-10">
          <div className="text-sm uppercase tracking-[0.3em] text-cyan-300">Our development principle</div>
          <h2 className="mt-4 text-3xl font-black md:text-4xl">Banglar Akash Mukto Rakhte Sohayota.</h2>
          <p className="mt-4 max-w-3xl leading-8 text-[color:var(--muted)]">Our ambition is to strengthen local engineering skills and develop useful, affordable technologies through responsible research, iterative prototyping, and collaboration.</p>
          <Link href="/contact" className="mt-7 inline-flex items-center gap-2 rounded-2xl bg-cyan-300 px-6 py-3 font-semibold text-slate-950">Discuss an engineering collaboration <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </Container>
    </div>
  );
}
