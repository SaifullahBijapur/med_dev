import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Send, Sparkles } from "lucide-react";

export const Route = createFileRoute("/_app/assistant")({
  head: () => ({
    meta: [
      { title: "AI Assistant · MedAI" },
      { name: "description", content: "Read-only clinical copilot — ask about a patient, ward or protocol." },
      { property: "og:title", content: "AI Assistant · MedAI" },
      { property: "og:description", content: "Read-only clinical copilot." },
    ],
  }),
  component: AssistantPage,
});

type Msg = { role: "user" | "ai"; text: string };

const SEED: Msg[] = [
  { role: "ai", text: "Good morning, Dr. Admin. ICU is at 88% occupancy and Cardiology has 4 discharge candidates. What would you like to review?" },
];

const SUGGESTED = [
  "Summarize sepsis-risk patients",
  "Compare admissions vs last week",
  "Which wards are over 85% occupancy?",
  "Top diagnoses in the ER today",
];

function AssistantPage() {
  const [msgs, setMsgs] = useState<Msg[]>(SEED);
  const [q, setQ] = useState("");

  const send = (text: string) => {
    if (!text.trim()) return;
    setMsgs(m => [...m, { role: "user", text },
      { role: "ai", text: `Based on today's mock data: ${text.toLowerCase().includes("sepsis")
        ? "1 patient (P-1032) shows early SIRS + rising lactate. Recommend blood cultures + serial lactate."
        : "checked live records — I can drill down into ward, doctor or diagnosis on request."}` }]);
    setQ("");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 h-[calc(100vh-8rem)]">
      <aside className="panel p-4 hidden lg:flex flex-col">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <h2 className="text-sm font-semibold">Copilot</h2>
        </div>
        <p className="text-[11.5px] text-muted-foreground mt-1">Read-only. No PHI leaves the facility.</p>
        <div className="label-micro mt-5 mb-2">Suggested</div>
        <div className="space-y-1.5">
          {SUGGESTED.map(s => (
            <button key={s} onClick={() => send(s)} className="w-full text-left text-[12px] rounded-md border border-border/60 hover:border-primary/50 hover:text-primary px-2.5 py-1.5 text-muted-foreground transition">
              {s}
            </button>
          ))}
        </div>
      </aside>

      <section className="panel lg:col-span-3 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {msgs.map((m, i) => (
            <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[80%] px-3.5 py-2.5 rounded-xl text-[13px] leading-relaxed ${
                m.role === "user"
                  ? "bg-primary text-primary-foreground rounded-br-sm"
                  : "bg-surface-elevated border border-border/60 rounded-bl-sm"
              }`}>
                {m.text}
              </div>
            </div>
          ))}
        </div>
        <form
          onSubmit={e => { e.preventDefault(); send(q); }}
          className="border-t border-border/60 p-3 flex items-center gap-2"
        >
          <input
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder="Ask about a patient, ward or protocol…"
            className="flex-1 bg-surface/60 border border-border/60 rounded-md px-3 py-2 text-[13px] outline-none focus:border-primary/60"
          />
          <button className="rounded-md bg-primary text-primary-foreground px-3 py-2 text-[12.5px] font-medium hover:bg-primary/90 shadow-lg shadow-primary/20 flex items-center gap-1.5">
            <Send className="h-3.5 w-3.5" /> Send
          </button>
        </form>
      </section>
    </div>
  );
}
