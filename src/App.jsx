import { useEffect, useState } from "react";
import { Bot, Warehouse as WarehouseIcon, Cpu, GitBranch, Users, CalendarClock, Radio, Activity, Signal, Gauge, Wifi, } from "lucide-react";
import { SkillyBot } from "@/components/mascots/SkillyBot";
import { WelcomeBot } from "@/components/mascots/WelcomeBot";
import { InView } from "@/components/InView";
import { DroneBot, TinyBot, RoboticBg, BOT, } from "@/components/mascots/Robots";
import robotLogo from "@/assets/robot-logo-mark.png";
import workshopBg from "@/assets/workshop-bg.jpg";
import heroRobot from "@/assets/robot-hero.png";
import workerRobot from "@/assets/robot-worker.png";
import speakerRobot from "@/assets/robot-speaker.png";
import armRobot from "@/assets/robot-arm.png";
import instructorRobot from "@/assets/robot-instructor.png";
import droneRobot from "@/assets/robot-drone.png";
export default function Index() {
    return (<div className="relative w-full min-h-screen overflow-x-hidden text-foreground">
      <div className="workshop-bg" style={{ backgroundImage: `url(${workshopBg})` }}/>
      <div className="workshop-veil"/>
      <Ornaments />
      <Nav />
      <Hero />
      <Warehouse />
      <Capabilities />
      <Telemetry />
      <RobotLab />
      <RobotHouse />
      <Crew />
      <CTA />
      <Footer />
      <SkillyBot message="Hi, I'm Skilly. Shall I build your first robot workflow?"/>
    </div>);
}
/* decorative ornaments */
function Ornaments() {
    return (<>
      <div className="pointer-events-none fixed inset-0 -z-20 opacity-40" style={{
            backgroundImage: "radial-gradient(1200px 600px at 10% 0%, oklch(0.40 0.10 300 / 0.30), transparent 60%), radial-gradient(900px 500px at 100% 0%, oklch(0.55 0.16 70 / 0.16), transparent 60%)",
        }}/>
      <div className="pointer-events-none fixed inset-0 -z-20 robotic-grid opacity-15"/>
      <div className="pointer-events-none fixed inset-0 -z-20 circuit-lines opacity-10"/>
    </>);
}
/* nav */
function Nav() {
    const links = [
        { label: "Robots", href: "#robots", Icon: Bot },
        { label: "Warehouse", href: "#warehouse", Icon: WarehouseIcon },
        { label: "Capabilities", href: "#capabilities", Icon: Cpu },
        { label: "Process", href: "#process", Icon: GitBranch },
        { label: "Crew", href: "#crew", Icon: Users },
    ];
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);
    return (<header className={`nav-sticky ${scrolled ? "scrolled" : ""}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <a href="#" className="flex items-center gap-3">
          <img src={robotLogo} alt="NexaBot robot logo" width={64} height={64} className="h-12 w-12 object-contain logo-mark"/>
          <div className="leading-tight">
            <div className="font-display text-xl tracking-[0.18em] text-gradient-gold flex items-center gap-2">
              <span>NEXABOT</span>
              <span className="text-gold text-sm">✦</span>
            </div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Robotics & Automation Lab</div>
          </div>
        </a>
        <nav className="hidden gap-6 md:flex">
          {links.map(({ label, href, Icon }) => (<a key={label} href={href} className="group inline-flex items-center gap-2 text-sm tracking-wide text-muted-foreground transition hover:text-gold">
              <Icon size={15} className="text-gold/70 transition group-hover:text-gold"/>
              {label}
            </a>))}
        </nav>
        <a href="#contact" className="btn btn-ghost group">
          <CalendarClock size={15}/> Book a Demo
          <span className="transition group-hover:translate-x-1">→</span>
        </a>
      </div>
      <div className="hairline mx-auto max-w-7xl opacity-40"/>
    </header>);
}
/* hero */
function Hero() {
    return (<section className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 pb-16 pt-10 md:grid-cols-[1.05fr_0.95fr] md:pt-14">
      <RoboticBg density={6}/>
      <WelcomeBot />


      <div className="relative animate-rise">
        <h1 className="font-display text-5xl leading-[1.05] md:text-7xl">
          Robots that
          <br />
          <span className="italic text-gradient-gold">actually work.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
          NexaBot is a robotics and automation lab. We build working machines.
          Bots that walk, talk, type, instruct and run real workflows, so your team ships faster
          while the robots handle the busywork.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a href="#contact" className="btn btn-primary">
            Build Your Robot
            <span>→</span>
          </a>
          <a href="#process" className="btn btn-ghost">
            ▷ See How It Works
          </a>
        </div>
        <div className="mt-12 grid max-w-md grid-cols-3 gap-6">
          {[
            ["240+", "Robots deployed"],
            ["18hrs", "Saved / week"],
            ["99.4%", "Uptime"],
        ].map(([n, l]) => (<div key={l}>
              <div className="font-display text-3xl text-gradient-gold">{n}</div>
              <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{l}</div>
            </div>))}
        </div>
      </div>

      <div className="relative grid place-items-center">
        <div className="robot-halo"/>
        <InView fx="zoom" className="relative w-full max-w-md">
          <img src={heroRobot} alt="Premium humanoid robot, NexaBot flagship build" width={896} height={1280} className="robot-photo robot-glow-gold robot-idle relative z-0 h-auto w-full"/>
        </InView>
        <DroneBot accent={BOT.violet} className="absolute -left-6 top-4 z-10 h-20 w-28 opacity-90"/>
        <DroneBot accent={BOT.cyan} className="absolute right-0 top-32 z-10 h-14 w-20 opacity-80"/>
        <TinyBot accent={BOT.orange} className="absolute -right-2 -top-2 z-10 h-16 w-12"/>
        <TinyBot accent={BOT.magenta} className="absolute -left-2 bottom-16 z-10 h-14 w-10"/>
      </div>
    </section>);
}
/* warehouse — luxury robot showroom strip */
function Warehouse() {
    const bays = [
        { img: heroRobot, code: "BAY 01", name: "Atlas", spec: "Humanoid · Tier IV", glow: "robot-glow-gold" },
        { img: armRobot, code: "BAY 02", name: "Assembler", spec: "6 axis · 12kg payload", glow: "robot-glow-orange" },
        { img: droneRobot, code: "BAY 03", name: "Skyline", spec: "Aerial · 42min flight", glow: "robot-glow-violet" },
        { img: workerRobot, code: "BAY 04", name: "Quill", spec: "Workflow · 24/7", glow: "robot-glow-lime" },
        { img: speakerRobot, code: "BAY 05", name: "Echo", spec: "Voice · 38 languages", glow: "robot-glow-magenta" },
        { img: instructorRobot, code: "BAY 06", name: "Tutor", spec: "Training · live board", glow: "robot-glow-orange" },
    ];
    return (<section id="warehouse" className="relative mx-auto max-w-7xl px-6 py-20">
      <RoboticBg density={6}/>
      <SectionHeader eyebrow="The Warehouse" title={<>A <em className="text-gradient-gold not-italic">private hangar</em> of working robots.</>} sub="Six numbered bays. Every bay holds a fully built machine, calibrated, polished and ready for deployment."/>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {bays.map((b, i) => (<article key={b.code} className="glass group relative overflow-hidden p-6 transition hover:-translate-y-1 hover:shadow-lux">
            <div className="absolute inset-x-0 top-0 flex items-center justify-between border-b border-gold/25 px-4 py-2 text-[10px] uppercase tracking-[0.35em] text-gold/80">
              <span>{b.code}</span>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-gold"/>
                online
              </span>
            </div>
            <InView fx={i % 2 ? "left" : "right"} delay={i * 70} className="mt-8 grid h-56 place-items-center">
              <img src={b.img} alt={`${b.name} robot in bay ${b.code}`} loading="lazy" width={896} height={896} className={`robot-photo ${b.glow} robot-idle h-full w-full object-contain`}/>
            </InView>
            <div className="mt-4 flex items-end justify-between">
              <div>
                <h4 className="font-display text-2xl text-gradient-gold flex items-center gap-2">
                  <span className="text-gold/70 text-base">✦</span> {b.name}
                </h4>
                <div className="mt-1 text-[11px] uppercase tracking-[0.3em] text-muted-foreground">{b.spec}</div>
              </div>
              <a href="#contact" className="text-[10px] uppercase tracking-[0.35em] text-gold opacity-80 transition hover:opacity-100">
                Deploy →
              </a>
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-gold/60 to-transparent"/>
          </article>))}
      </div>
    </section>);
}
/* capabilities */
function Capabilities() {
    const items = [
        { n: "I", title: "Working Robots", desc: "Autonomous bots that type, run tasks and operate your tools around the clock. Inbox triage, data entry, reports and follow ups.", img: workerRobot, glow: "robot-glow-lime", fx: "left" },
        { n: "II", title: "Talking Assistants", desc: "Voice and chat robots that greet customers, answer questions and book meetings in a tone tuned to your brand.", img: speakerRobot, glow: "robot-glow-magenta", fx: "right" },
        { n: "III", title: "Instructor Bots", desc: "Robots that walk people through steps. Onboarding, training and live instructions shown on an interactive board.", img: instructorRobot, glow: "robot-glow-orange", fx: "left" },
        { n: "IV", title: "Robotic Arms", desc: "Industrial arm controllers for pick and place, assembly and physical automation, synced with your software stack.", img: armRobot, glow: "robot-glow-orange", fx: "right" },
    ];
    return (<section id="capabilities" className="relative mx-auto max-w-7xl px-6 py-20">
      <RoboticBg density={7}/>
      <SectionHeader eyebrow="Capabilities" title={<>Robots, <em className="text-gradient-gold not-italic">built to do real work.</em></>} sub="Four classes of machine. Each one is engineered, trained and tuned to your operations."/>
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {items.map((s) => (<article key={s.title} className="group glass relative overflow-hidden p-6 transition hover:-translate-y-1 hover:shadow-lux">
            <RoboticBg density={3}/>
            <div className="absolute right-4 top-4 font-display text-5xl text-gradient-gold opacity-30">{s.n}</div>
            <div className="flex items-start gap-5">
              <InView fx={s.fx} className="shrink-0 w-40">
                <img src={s.img} alt={s.title} loading="lazy" width={896} height={896} className={`robot-photo ${s.glow} robot-idle h-40 w-40 object-contain`}/>
              </InView>
              <div className="flex-1">
                <h3 className="font-display text-2xl">{s.title}</h3>
                <div className="my-3 h-px w-12 bg-gold/70"/>
                <p className="text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                <a href="#contact" className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-gold opacity-80 transition group-hover:opacity-100">
                  Enquire <span>→</span>
                </a>
              </div>
            </div>
          </article>))}
      </div>
    </section>);
}
/* telemetry — live ops console feel */
function Telemetry() {
    const rows = [
        { id: "ATL.014", task: "Quarterly briefing draft", status: "Running", bar: 72, glow: "text-gold", Icon: Activity },
        { id: "ECH.022", task: "Inbound concierge calls", status: "Listening", bar: 38, glow: "text-[oklch(0.86_0.18_330)]", Icon: Radio },
        { id: "QUI.041", task: "CRM sync · 4,210 records", status: "Syncing", bar: 91, glow: "text-[oklch(0.86_0.20_130)]", Icon: Wifi },
        { id: "ASM.007", task: "Assembly line bay 02", status: "Active", bar: 64, glow: "text-[oklch(0.78_0.18_55)]", Icon: Gauge },
        { id: "SKY.003", task: "Perimeter scan · north field", status: "In flight", bar: 27, glow: "text-[oklch(0.74_0.17_300)]", Icon: Signal },
        { id: "TUT.018", task: "Onboarding cohort · group B", status: "Teaching", bar: 55, glow: "text-[oklch(0.82_0.15_200)]", Icon: Cpu },
    ];
    const stats = [
        { label: "Bots online", value: "42", sub: "of 44" },
        { label: "Avg latency", value: "0.18s", sub: "p95 0.42s" },
        { label: "Jobs / hr", value: "1,284", sub: "+12% wk" },
        { label: "Uptime", value: "99.4%", sub: "30 day" },
    ];
    return (<section id="telemetry" className="relative mx-auto max-w-7xl px-6 py-20">
      <RoboticBg density={5}/>
      <SectionHeader eyebrow="Live Telemetry" title={<>The lab, <em className="text-gradient-gold not-italic">humming in real time.</em></>} sub="An operations console for the warehouse floor. Every robot pings home, every second, on every job."/>

      {/* Stat strip */}
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (<div key={s.label} className="glass relative overflow-hidden p-4">
            <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.3em] text-gold/70">
              <span>{s.label}</span>
              <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-gold"/>
            </div>
            <div className="mt-2 font-display text-3xl text-gradient-gold">{s.value}</div>
            <div className="mt-1 text-[10px] uppercase tracking-widest text-muted-foreground">{s.sub}</div>
            <div className="sparkline mt-3 h-4 w-full opacity-80"/>
          </div>))}
      </div>

      {/* Console */}
      <div className="mt-8 glass relative overflow-hidden p-0 shadow-lux">
        {/* Header bar */}
        <div className="flex items-center justify-between border-b border-gold/25 px-6 py-3 text-[10px] uppercase tracking-[0.35em] text-gold/80">
          <span className="flex items-center gap-3">
            <span className="flex gap-1">
              <span className="h-2 w-2 rounded-full bg-[oklch(0.70_0.20_25)]"/>
              <span className="h-2 w-2 rounded-full bg-[oklch(0.82_0.16_85)]"/>
              <span className="h-2 w-2 rounded-full bg-[oklch(0.78_0.18_140)]"/>
            </span>
            <span className="flex items-center gap-2 font-mono-tech text-gold">
              <Activity size={12}/> Operations Console
            </span>
          </span>
          <span className="font-mono-tech tracking-[0.2em] text-gold/70">SYS://NEXABOT.LAB · TIER IV</span>
        </div>

        {/* Sub bar with radar + ticker */}
        <div className="grid grid-cols-12 gap-4 border-b border-gold/15 bg-[oklch(0.14_0.02_270/0.5)] px-6 py-3 text-[11px]">
          <div className="col-span-12 md:col-span-3 flex items-center gap-3">
            <div className="radar-sweep relative h-10 w-10 rounded-full border border-gold/40 bg-[oklch(0.10_0.02_270)]">
              <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold"/>
              <span className="absolute inset-2 rounded-full border border-gold/20"/>
            </div>
            <div className="font-mono-tech text-gold/80">
              <div>SCAN · 360°</div>
              <div className="text-muted-foreground">6 nodes pinged</div>
            </div>
          </div>
          <div className="col-span-12 md:col-span-9 flex items-center gap-2 overflow-hidden font-mono-tech text-muted-foreground">
            <span className="text-gold/70">▸</span>
            <span className="truncate">
              ATL.014 handshake OK · QUI.041 throughput +12% · SKY.003 wind 4.2kt · ECH.022 sentiment 0.91 · ASM.007 torque nominal · TUT.018 cohort engaged
            </span>
          </div>
        </div>

        {/* Rows */}
        <div className="divide-y divide-gold/15">
          {rows.map((r) => (<div key={r.id} className="group grid grid-cols-12 items-center gap-4 px-6 py-4 text-sm transition hover:bg-[oklch(0.20_0.03_270/0.5)]">
              <div className={`col-span-4 md:col-span-2 font-mono-tech text-xs tracking-widest ${r.glow} flex items-center gap-2`}>
                <r.Icon size={14}/>
                {r.id}
              </div>
              <div className="col-span-8 md:col-span-4 text-muted-foreground">{r.task}</div>
              <div className="col-span-6 md:col-span-2 hidden md:flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-gold">
                <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-gold"/>
                {r.status}
              </div>
              <div className="col-span-12 md:col-span-4">
                <div className="relative h-1.5 w-full overflow-hidden bg-[oklch(0.18_0.02_270/0.8)]">
                  <div className="h-full bg-gradient-to-r from-[oklch(0.82_0.14_85)] to-[oklch(0.72_0.16_60)]" style={{ width: `${r.bar}%` }}/>
                  <div className="absolute inset-y-0 left-0 w-10 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover:translate-x-[400%] group-hover:opacity-100 transition-all duration-1000"/>
                </div>
                <div className="mt-1 flex items-center justify-between text-[10px] text-muted-foreground">
                  <span className="font-mono-tech">{r.bar}% complete</span>
                  <span className="font-mono-tech text-gold/70">ETA {Math.max(1, Math.round((100 - r.bar) / 8))}m</span>
                </div>
              </div>
            </div>))}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gold/20 bg-[oklch(0.10_0.02_270/0.6)] px-6 py-3 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          <span className="flex items-center gap-2 text-gold/80">
            <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-[oklch(0.78_0.18_140)]"/>
            All systems nominal
          </span>
          <span className="font-mono-tech">last sync · just now</span>
        </div>
      </div>
    </section>);
}
/* robot lab (showcase) */
function RobotLab() {
    const bots = [
        { img: armRobot, name: "Assembler", tag: "Picks & places", glow: "robot-glow-orange", fx: "up" },
        { img: droneRobot, name: "Skyline", tag: "Aerial scout", glow: "robot-glow-violet", fx: "drone" },
        { img: workerRobot, name: "Quill", tag: "Runs your stack", glow: "robot-glow-lime", fx: "left" },
        { img: speakerRobot, name: "Echo", tag: "Talks to clients", glow: "robot-glow-magenta", fx: "right" },
        { img: instructorRobot, name: "Tutor", tag: "Trains your team", glow: "robot-glow-orange", fx: "left" },
        { img: heroRobot, name: "Atlas", tag: "Flagship build", glow: "robot-glow-gold", fx: "zoom" },
    ];
    return (<section id="robots" className="relative mx-auto max-w-7xl px-6 py-20">
      <RoboticBg density={8}/>
      <SectionHeader eyebrow="The Robot Lab" title={<>A whole <em className="text-gradient-gold not-italic">crew of different robots.</em></>} sub="Every robot is its own design, its own personality and its own colour signature."/>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {bots.map((b, i) => (<div key={b.name} className="glass relative flex flex-col items-center overflow-hidden p-6 text-center transition hover:-translate-y-1 hover:shadow-lux">
            <InView fx={b.fx} delay={i * 80} className="grid h-56 w-56 place-items-center">
              <img src={b.img} alt={`${b.name} robot`} loading="lazy" width={896} height={896} className={`robot-photo ${b.glow} robot-idle h-full w-full object-contain`}/>
            </InView>
            <h4 className="mt-2 font-display text-2xl text-gradient-gold flex items-center gap-2">
              <span className="text-gold/70 text-base">✦</span> {b.name}
            </h4>
            <div className="mt-1 text-xs uppercase tracking-[0.3em] text-muted-foreground">{b.tag}</div>
          </div>))}
      </div>
    </section>);
}
/* robot house (process) */
function RobotHouse() {
    const rooms = [
        { n: "01", t: "Discovery Call", d: "A short consultation to understand your operations, tools and where robots can help most.", img: speakerRobot, glow: "robot-glow-magenta", fx: "left" },
        { n: "02", t: "Robot Blueprint", d: "We design the machine. Every trigger, action and approval gate mapped out to scale.", img: instructorRobot, glow: "robot-glow-orange", fx: "up" },
        { n: "03", t: "Build & Train", d: "Our engineers build the robot on our automation stack, connected to your existing tools.", img: armRobot, glow: "robot-glow-lime", fx: "right" },
        { n: "04", t: "Run & Improve", d: "Monitoring, refinement and tune ups by a dedicated robotics engineer.", img: workerRobot, glow: "robot-glow-cyan", fx: "zoom" },
    ];
    return (<section id="process" className="relative mx-auto max-w-7xl px-6 py-24">
      <RoboticBg density={6}/>
      <SectionHeader eyebrow="The Robot House" title={<>From idea to <em className="text-gradient-gold not-italic">running robot.</em></>} sub="Four rooms in our robot house. Every build moves from sketch on the wall to a machine humming on the floor."/>

      <div className="relative mt-14">
        <div className="mx-auto h-10 max-w-6xl" style={{
            background: "linear-gradient(180deg, oklch(0.20 0.03 270 / 0.85), transparent)",
            clipPath: "polygon(0 100%, 50% 0, 100% 100%)",
            borderTop: "1px solid var(--gold)",
        }}/>
        <div className="mx-auto grid max-w-6xl gap-0 border border-gold/40 bg-[oklch(0.16_0.02_270/0.7)] shadow-lux sm:grid-cols-2 lg:grid-cols-4">
          {rooms.map((r, i) => (<div key={r.n} className={`relative flex flex-col p-6 ${i < rooms.length - 1 ? "lg:border-r border-gold/25" : ""} ${i % 2 === 0 ? "sm:border-r lg:border-r" : ""} ${i < 2 ? "sm:border-b lg:border-b-0 border-gold/25" : ""}`}>
              <div className="relative mb-4 h-44 overflow-hidden border border-gold/40 bg-[oklch(0.10_0.02_270/0.9)]">
                <div className="absolute inset-0 robotic-grid opacity-30"/>
                <div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-3xl" style={{ background: "var(--gradient-gold)" }}/>
                <InView fx={r.fx} className="absolute inset-0 grid place-items-center">
                  <img src={r.img} alt={`${r.t} robot`} loading="lazy" width={896} height={896} className={`robot-photo ${r.glow} robot-idle h-40 w-40 object-contain`}/>
                </InView>
                <div className="pointer-events-none absolute inset-0">
                  <div className="absolute left-1/2 top-0 h-full w-px bg-gold/15"/>
                  <div className="absolute left-0 top-1/2 h-px w-full bg-gold/15"/>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-display text-3xl text-gradient-gold">{r.n}</span>
                <span className="text-gold/70 text-sm">✦</span>
              </div>
              <h4 className="mt-2 font-display text-xl">{r.t}</h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.d}</p>
            </div>))}
        </div>
        <div className="mx-auto mt-0 h-2 max-w-6xl bg-gradient-to-r from-transparent via-gold/60 to-transparent"/>
      </div>
    </section>);
}
/* crew */
function Crew() {
    const team = [
        { img: speakerRobot, name: "Nova", role: "Concierge Bot", bio: "Greets clients, schedules calls and prepares briefings.", glow: "robot-glow-magenta", fx: "left" },
        { img: workerRobot, name: "Cog", role: "Operations Bot", bio: "Orchestrates cross tool workflows without missing a beat.", glow: "robot-glow-lime", fx: "up" },
        { img: instructorRobot, name: "Scribe", role: "Document Bot", bio: "Drafts proposals and contracts in your exact voice.", glow: "robot-glow-orange", fx: "right" },
    ];
    return (<section id="crew" className="relative mx-auto max-w-7xl px-6 py-20">
      <RoboticBg density={5}/>
      <SectionHeader eyebrow="The Crew" title={<>An <em className="text-gradient-gold not-italic">in house team</em> of AI robots.</>} sub="Every project ships with a small cast of bots, each with a role, a name and a personality tuned to your brand."/>
      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {team.map((m) => (<div key={m.name} className="glass group flex flex-col items-center p-6 text-center transition hover:-translate-y-1">
            <InView fx={m.fx} className="relative h-64 w-full">
              <img src={m.img} alt={`${m.name} robot`} loading="lazy" width={896} height={896} className={`robot-photo ${m.glow} robot-idle mx-auto h-full w-full object-contain`}/>
            </InView>
            <div className="mt-4 text-xs uppercase tracking-[0.4em] text-gold">{m.role}</div>
            <h4 className="mt-1 font-display text-2xl flex items-center gap-2"><span className="text-gold text-base">✦</span>{m.name}</h4>
            <div className="my-3 h-px w-10 bg-gold"/>
            <p className="text-sm text-muted-foreground">{m.bio}</p>
          </div>))}
      </div>
    </section>);
}
/* cta */
function CTA() {
    return (<section id="contact" className="relative px-6 py-20">
      <div className="relative mx-auto max-w-6xl overflow-hidden border border-gold/30 bg-[oklch(0.16_0.02_270/0.85)] p-10 md:p-14 shadow-lux">
        <RoboticBg density={5}/>
        <div className="relative grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-center">
          <div>
            <span className="text-xs uppercase tracking-[0.4em] text-gold">✦ Get In Touch ✦</span>
            <h3 className="mt-4 font-display text-4xl leading-tight md:text-6xl">
              Build your <em className="text-gradient-gold not-italic">first robot.</em>
            </h3>
            <p className="mt-4 max-w-lg text-muted-foreground">
              Tell us a little about your team. We respond within one business day with a free robot blueprint.
            </p>
            <InView fx="up" className="mt-8 hidden md:block">
              <img src={heroRobot} alt="" aria-hidden width={896} height={1280} className="robot-photo robot-glow-gold robot-idle h-56 w-auto object-contain"/>
            </InView>
          </div>
          <form className="glass space-y-4 p-6">
            <Field label="Your name" placeholder="e.g. Camille Vermeer"/>
            <Field label="Email" placeholder="camille@company.com" type="email"/>
            <Field label="What should the robot do?" placeholder="A few sentences." textarea/>
            <button type="button" className="btn btn-primary w-full">
              Request a Demo →
            </button>
          </form>
        </div>
      </div>
    </section>);
}
function Field({ label, placeholder, type = "text", textarea = false }) {
    return (<label className="block">
      <span className="mb-1.5 block text-[11px] uppercase tracking-[0.3em] text-muted-foreground">{label}</span>
      {textarea ? (<textarea rows={3} placeholder={placeholder} className="w-full border border-border bg-[oklch(0.18_0.02_270/0.6)] px-4 py-3 text-sm outline-none transition focus:border-gold/60"/>) : (<input type={type} placeholder={placeholder} className="w-full border border-border bg-[oklch(0.18_0.02_270/0.6)] px-4 py-3 text-sm outline-none transition focus:border-gold/60"/>)}
    </label>);
}
/* footer */
function Footer() {
    return (<footer className="relative border-t border-gold/30 bg-[oklch(0.12_0.02_270/0.95)]">
      <div className="hairline opacity-60"/>
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <img src={robotLogo} alt="NexaBot robot logo" width={56} height={56} className="h-12 w-12 object-contain logo-mark"/>
            <div className="font-display text-2xl tracking-wider text-gradient-gold flex items-center gap-2">
              NEXABOT <span className="text-gold text-base">✦</span>
            </div>
          </div>
          <p className="mt-3 max-w-sm text-sm text-muted-foreground">
            A robotics and automation lab building working robots for ambitious teams since 2025.
          </p>
          <div className="mt-5 flex gap-3 text-gold/80">
            {["✦", "◆", "✶", "⚙", "▲"].map((s, i) => (<span key={i} className="grid h-9 w-9 place-items-center border border-gold/40 text-sm transition hover:border-gold hover:text-gold">
                {s}
              </span>))}
          </div>
        </div>
        <FooterCol title="Lab" links={["Robots", "Warehouse", "Capabilities", "Crew"]}/>
        <FooterCol title="Company" links={["Contact", "Press", "Careers", "Blog"]}/>
      </div>
      <div className="hairline opacity-40"/>
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-muted-foreground md:flex-row">
        <span>© 2025 NexaBot Robotics. All rights reserved.</span>
        <span className="tracking-[0.3em] uppercase flex items-center gap-2">
          <span className="text-gold">✦</span> Built with robots <span className="text-gold">✦</span> San Francisco · London · Dubai
        </span>
      </div>
    </footer>);
}
function FooterCol({ title, links }) {
    return (<div>
      <div className="text-xs uppercase tracking-[0.3em] text-gold flex items-center gap-2">
        <span>✦</span> {title}
      </div>
      <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
        {links.map((l) => <li key={l}><a href="#" className="transition hover:text-gold">{l}</a></li>)}
      </ul>
    </div>);
}
/* shared */
function SectionHeader({ eyebrow, title, sub }) {
    return (<div className="max-w-3xl">
      <span className="text-xs uppercase tracking-[0.4em] text-gold flex items-center gap-2">
        <span>✦</span> {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">{title}</h2>
      <p className="mt-4 text-muted-foreground">{sub}</p>
    </div>);
}
