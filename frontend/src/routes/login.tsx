import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Activity, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign in · MedAI" },
      { name: "description", content: "Sign in to MedAI to access your hospital operations cockpit." },
      { property: "og:title", content: "Sign in · MedAI" },
      { property: "og:description", content: "Sign in to MedAI." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const [email, setEmail] = useState("admin@MedAI.health");
  const [pw, setPw] = useState("demo");
  const nav = useNavigate();

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background text-foreground">
      <div className="relative hidden lg:flex flex-col justify-between p-10 border-r border-border/60 overflow-hidden">
        <div aria-hidden className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
        <div aria-hidden className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-primary-glow/10 blur-3xl" />
        <div className="relative flex items-center gap-2 text-lg font-semibold tracking-tight">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center shadow-lg shadow-primary/40">
            <Activity className="h-4.5 w-4.5 text-primary-foreground" strokeWidth={2.5}/>
          </div>
          MedAI<span className="text-primary">.</span>
        </div>
        <div className="relative">
          <blockquote className="text-2xl font-medium tracking-tight leading-snug max-w-md">
            "One live cockpit for the whole hospital — triage, beds, doctors and AI risk flags, all in one place."
          </blockquote>
          <p className="mt-4 text-[13px] text-muted-foreground">— Dr. R. Sharma, Chief of Medicine</p>
        </div>
      </div>

      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-sm space-y-6">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
            <p className="text-[13px] text-muted-foreground mt-1">Sign in to your MedAI workspace.</p>
          </div>

          <form
            className="space-y-3"
            onSubmit={(e) => { e.preventDefault(); nav({ to: "/dashboard" }); }}
          >
            <label className="block">
              <span className="label-micro">Email</span>
              <input value={email} onChange={e=>setEmail(e.target.value)} type="email" className="mt-1 w-full rounded-md bg-surface/60 border border-border/60 px-3 py-2.5 text-[13px] outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20" />
            </label>
            <label className="block">
              <span className="label-micro">Password</span>
              <input value={pw} onChange={e=>setPw(e.target.value)} type="password" className="mt-1 w-full rounded-md bg-surface/60 border border-border/60 px-3 py-2.5 text-[13px] outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20" />
            </label>
            <button className="w-full rounded-md bg-primary text-primary-foreground font-medium py-2.5 text-[13px] shadow-lg shadow-primary/30 hover:bg-primary/90 flex items-center justify-center gap-1.5">
              Continue <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="text-[12.5px] text-muted-foreground text-center">
            No account? <Link to="/signup" className="text-primary hover:underline">Create one</Link>
          </div>
          <p className="text-[11px] text-center text-muted-foreground">Demo build · any credentials work</p>
        </div>
      </div>
    </div>
  );
}
