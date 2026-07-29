import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Activity, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Create account · MedAI" },
      { name: "description", content: "Create a MedAI workspace for your hospital." },
      { property: "og:title", content: "Create account · MedAI" },
      { property: "og:description", content: "Create a MedAI workspace for your hospital." },
    ],
  }),
  component: SignupPage,
});

function SignupPage() {
  const nav = useNavigate();
  return (
    <div className="min-h-screen flex items-center justify-center bg-background text-foreground p-6">
      <div className="w-full max-w-md panel p-8 space-y-6">
        <div className="flex items-center gap-2 text-lg font-semibold tracking-tight">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center shadow-lg shadow-primary/30">
            <Activity className="h-4.5 w-4.5 text-primary-foreground" strokeWidth={2.5}/>
          </div>
          MedAI<span className="text-primary">.</span>
        </div>
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Create your workspace</h1>
          <p className="text-[13px] text-muted-foreground mt-1">Tell us about your facility.</p>
        </div>
        <form className="space-y-3" onSubmit={(e)=>{e.preventDefault(); nav({ to: "/dashboard" });}}>
          {[
            { label: "Hospital name", ph: "MedAI Central" },
            { label: "Your name",     ph: "Dr. Full Name" },
            { label: "Work email",    ph: "you@MedAI.health" },
            { label: "Password",      ph: "••••••••", type: "password" },
          ].map(f => (
            <label key={f.label} className="block">
              <span className="label-micro">{f.label}</span>
              <input type={f.type ?? "text"} placeholder={f.ph} className="mt-1 w-full rounded-md bg-surface/60 border border-border/60 px-3 py-2.5 text-[13px] outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20" />
            </label>
          ))}
          <button className="w-full rounded-md bg-primary text-primary-foreground font-medium py-2.5 text-[13px] shadow-lg shadow-primary/30 hover:bg-primary/90 flex items-center justify-center gap-1.5">
            Create workspace <ArrowRight className="h-4 w-4" />
          </button>
        </form>
        <div className="text-[12.5px] text-muted-foreground text-center">
          Already have an account? <Link to="/login" className="text-primary hover:underline">Sign in</Link>
        </div>
      </div>
    </div>
  );
}
