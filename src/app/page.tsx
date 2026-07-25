"use client";

import { ArrowRight, HeartHandshake, BookOpen, Shield, Target, Heart, Users, Star, Quote, ChevronRight, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/* ---------- Animated counter hook ---------- */
function useCounter(end: number, duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const step = end / (duration / 16);
          let cur = 0;
          const timer = setInterval(() => {
            cur = Math.min(cur + step, end);
            setCount(Math.floor(cur));
            if (cur >= end) clearInterval(timer);
          }, 16);
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [end, duration]);

  return { count, ref };
}

/* ---------- Stat item ---------- */
function StatItem({ value, suffix, label, color }: { value: number; suffix: string; label: string; color: string }) {
  const { count, ref } = useCounter(value);
  return (
    <div ref={ref} className="text-center space-y-3 px-4 py-8 rounded-3xl hover:bg-white/5 transition-all duration-300">
      <div className={`text-6xl md:text-7xl font-black ${color} tabular-nums`}>
        {count}{suffix}
      </div>
      <p className="text-zinc-400 font-medium uppercase tracking-widest text-xs">{label}</p>
    </div>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col w-full overflow-x-hidden">

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/WORKS.jpg"
            alt="Sahaara Sangati — Community Work"
            fill
            priority
            className="object-cover opacity-60"
            onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=2000"; }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-zinc-950/90 via-zinc-950/60 to-orange-950/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
        </div>
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto space-y-7 pt-16">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/15 border border-primary/30 text-primary text-sm font-semibold uppercase tracking-widest backdrop-blur-sm">
            <Heart className="w-4 h-4 fill-primary" />
            Vasai-Virar · Est. 2002
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-white drop-shadow-2xl leading-tight">
            WE DREAM WE CARE{" "}
            <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
              WE SHARE
            </span>
          </h1>

          <h2 className="text-2xl md:text-3xl font-semibold text-zinc-300">
            साथ संवरना — सपने साकार करना
          </h2>

          <p className="text-lg md:text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed">
            Restoring hope, building futures, and empowering marginalized communities
            across the Vasai-Virar region since 2002.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link
              href="/donate"
              className="group inline-flex items-center gap-2 px-10 py-4 bg-primary text-white font-bold rounded-full text-lg shadow-[0_0_40px_rgba(251,146,60,0.45)] hover:shadow-[0_0_60px_rgba(251,146,60,0.65)] hover:scale-105 transition-all duration-300"
            >
              Donate Now
              <Heart className="w-5 h-5 fill-white group-hover:scale-110 transition-transform" />
            </Link>
            <Link
              href="/get-involved"
              className="inline-flex items-center gap-2 px-10 py-4 bg-white/10 backdrop-blur-md border border-white/25 text-white font-bold rounded-full text-lg hover:bg-white/20 transition-all duration-300"
            >
              Become a Volunteer
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 opacity-50">
          <span className="text-xs text-zinc-400 uppercase tracking-widest">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-zinc-400 to-transparent" />
        </div>
      </section>

      {/* ANIMATED IMPACT STATS */}
      <section className="py-6 bg-gradient-to-r from-muted via-accent to-muted border-y border-border">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
            <StatItem value={20} suffix="+" label="Years of Service" color="text-orange-400" />
            <StatItem value={5} suffix="+" label="Working Areas" color="text-green-400" />
            <StatItem value={150} suffix="+" label="Families Supported" color="text-white" />
            <StatItem value={50} suffix="+" label="Active Counselors" color="text-orange-400" />
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="py-28 px-4 bg-background relative">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 order-2 md:order-1">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/15 text-secondary border border-secondary/30 text-sm font-semibold uppercase tracking-wider">
              <Target className="w-4 h-4" />
              Our Purpose
            </div>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Empowering Communities,<br />
              <span className="text-primary">Transforming Generations.</span>
            </h2>

            <div className="space-y-5">
              <div className="relative p-6 pt-8 rounded-2xl bg-gradient-to-br from-orange-500/10 to-transparent border border-orange-500/20 hover:border-orange-500/50 transition-colors">
                <div className="absolute -top-3 left-6 px-3 py-1 bg-primary text-white text-xs font-bold rounded-full uppercase tracking-widest">Vision</div>
                <p className="text-zinc-300 leading-relaxed">
                  To ensure that no human being suffers on the streets due to illness, poverty, or lack of resources, while preserving dignity and quality of life for all.
                </p>
              </div>
              <div className="relative p-6 pt-8 rounded-2xl bg-gradient-to-br from-green-500/10 to-transparent border border-green-500/20 hover:border-green-500/50 transition-colors">
                <div className="absolute -top-3 left-6 px-3 py-1 bg-secondary text-white text-xs font-bold rounded-full uppercase tracking-widest">Mission</div>
                <p className="text-zinc-300 leading-relaxed">
                  To restore, rebuild, and nurture individuals and families who have lost hope, empowering them to become self-reliant and live with dignity.
                </p>
              </div>
            </div>

            <Link href="/about" className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-4 transition-all duration-300">
              Learn More About Us <ChevronRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="relative h-[540px] rounded-3xl overflow-hidden order-1 md:order-2 shadow-2xl shadow-black/50">
            <Image
              src="/WORKS.jpg"
              alt="Our Mission in Action"
              fill
              className="object-cover"
              onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1593113563332-e147ce3edca5?auto=format&fit=crop&q=80&w=800"; }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 to-transparent" />
            <div className="absolute bottom-6 left-6 bg-zinc-900/90 backdrop-blur-sm border border-white/15 rounded-2xl px-5 py-3">
              <p className="text-white font-bold text-lg">Reg. No. E-7295</p>
              <p className="text-zinc-400 text-sm">Serving since 2002</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-28 px-4 bg-muted">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/15 text-primary border border-primary/30 text-sm font-semibold uppercase tracking-wider">
              <Star className="w-4 h-4" />
              What We Do
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-zinc-900">Core Initiatives</h2>
            <p className="text-zinc-600 text-lg font-light">
              Our comprehensive approach addresses healthcare, education, awareness, and skill development.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: HeartHandshake,
                title: "Sahaara Gaurav",
                subtitle: "HIV Care & Counselling",
                desc: "Providing compassionate medical support, counseling sessions, and monthly rations to HIV-affected families living in dignity.",
                color: "text-orange-400",
                bg: "from-orange-500/15",
                border: "border-orange-500/20 hover:border-orange-500/50",
                img: "project-gaurav.jpg",
              },
              {
                icon: Shield,
                title: "Sahaara Jagruti",
                subtitle: "Awareness Programs",
                desc: "Conducting impactful programs on health literacy, social issues, gender equality, and women's rights across communities.",
                color: "text-green-400",
                bg: "from-green-500/15",
                border: "border-green-500/20 hover:border-green-500/50",
                img: "project-jagruti.jpg",
              },
              {
                icon: BookOpen,
                title: "Sahaara Kushal",
                subtitle: "Training Programs",
                desc: "Empowering through skill development, vocational training, adult literacy, and livelihood programs for self-reliance.",
                color: "text-amber-400",
                bg: "from-amber-500/15",
                border: "border-amber-500/20 hover:border-amber-500/50",
                img: "project-kushal.jpg",
              },
            ].map((p, i) => (
              <div key={i} className={`group relative rounded-3xl overflow-hidden border bg-gradient-to-b ${p.bg} to-white ${p.border} hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 shadow-sm`}>
                <div className="h-56 relative overflow-hidden">
                  <Image
                    src={`/${p.img}`}
                    alt={p.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800"; }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                </div>
                <div className="relative p-8 -mt-16">
                  <div className="w-14 h-14 rounded-2xl bg-white border border-border flex items-center justify-center mb-5 shadow-xl group-hover:scale-110 transition-transform duration-300">
                    <p.icon className={`w-7 h-7 ${p.color}`} />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-1">{p.title}</h3>
                  <p className={`text-sm font-semibold ${p.color} mb-4 uppercase tracking-widest`}>{p.subtitle}</p>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{p.desc}</p>
                  <Link href="/programs" className={`inline-flex items-center gap-2 font-semibold ${p.color} hover:gap-4 transition-all duration-300`}>
                    Learn More <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="py-28 px-4 bg-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/15 text-primary border border-primary/30 text-sm font-semibold uppercase tracking-wider">
            <Quote className="w-4 h-4" />
            Stories of Change
          </div>
          <Quote className="w-12 h-12 text-primary/30 mx-auto" />
          <blockquote className="text-2xl md:text-3xl font-medium text-foreground leading-relaxed italic">
            &ldquo;Sahaara Sangati did not just help our family survive &mdash; they helped us believe in ourselves again. Today my children go to school and I run a small business.&rdquo;
          </blockquote>
          <div className="flex items-center justify-center gap-4">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-orange-600 flex items-center justify-center text-white font-bold text-xl">S</div>
            <div className="text-left">
              <p className="text-foreground font-bold">Sunita Jadhav</p>
              <p className="text-muted-foreground text-sm">Beneficiary — Naigaon Community</p>
            </div>
          </div>
        </div>
      </section>

      {/* DONATE CTA BANNER */}
      <section className="relative py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-600 via-amber-500 to-orange-700" />
        <div className="absolute inset-0 opacity-15" style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "36px 36px" }} />
        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-7">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/20 text-white border border-white/30 text-sm font-semibold uppercase tracking-widest">
            <Heart className="w-4 h-4 fill-white" />
            Make an Impact Today
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
            Your Donation Changes<br />Lives Forever
          </h2>
          <p className="text-white/85 text-xl max-w-2xl mx-auto leading-relaxed">
            Every rupee you contribute reaches families who need it the most — providing food, healthcare, education and hope.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link
              href="/donate"
              className="inline-flex items-center gap-2 px-12 py-5 bg-white text-orange-600 font-black rounded-full text-xl shadow-2xl hover:scale-105 transition-all duration-300"
            >
              Donate Now <Heart className="w-6 h-6 fill-orange-500" />
            </Link>
            <Link
              href="/get-involved"
              className="inline-flex items-center gap-2 px-12 py-5 bg-white/20 border border-white/40 text-white font-bold rounded-full text-xl hover:bg-white/30 transition-all duration-300"
            >
              Volunteer With Us <Users className="w-6 h-6" />
            </Link>
          </div>
        </div>
      </section>

      {/* HOW WE HELP */}
      <section className="py-28 px-4 bg-muted">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold">How We Create Change</h2>
            <p className="text-muted-foreground text-lg">A holistic approach to community empowerment across every stage of life.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: HeartHandshake, label: "Medical Support", desc: "Free healthcare access and counseling for vulnerable families.", color: "text-rose-400", iconBg: "bg-rose-500/10 border-rose-500/20" },
              { icon: BookOpen, label: "Education & Literacy", desc: "Adult literacy and child education programs for lasting change.", color: "text-blue-400", iconBg: "bg-blue-500/10 border-blue-500/20" },
              { icon: Shield, label: "Awareness Campaigns", desc: "Health, gender and social awareness across communities.", color: "text-green-400", iconBg: "bg-green-500/10 border-green-500/20" },
              { icon: Users, label: "Skill Development", desc: "Vocational training and livelihood programs for self-reliance.", color: "text-amber-400", iconBg: "bg-amber-500/10 border-amber-500/20" },
            ].map((item, i) => (
              <div key={i} className="group p-7 rounded-3xl bg-card border border-border shadow-sm hover:border-primary/30 hover:shadow-md hover:-translate-y-1 transition-all duration-300 space-y-4">
                <div className={`w-14 h-14 rounded-2xl ${item.iconBg} border flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <item.icon className={`w-7 h-7 ${item.color}`} />
                </div>
                <h3 className="text-lg font-bold text-foreground">{item.label}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="py-24 px-4 bg-background border-t border-border">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/15 text-secondary border border-secondary/30 text-sm font-semibold uppercase tracking-wider">
            <Mail className="w-4 h-4" />
            Stay Connected
          </div>
          <h2 className="text-3xl md:text-4xl font-bold">Join Our Community</h2>
          <p className="text-muted-foreground text-lg">
            Get updates on our work, impact stories, and ways you can help transform lives.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-5 py-4 rounded-full bg-muted border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/60 transition-colors"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-primary text-white font-bold rounded-full hover:scale-105 transition-transform shrink-0"
            >
              Subscribe
            </button>
          </form>
          <p className="text-zinc-600 text-sm">No spam, ever. Unsubscribe anytime.</p>
        </div>
      </section>

    </div>
  );
}
