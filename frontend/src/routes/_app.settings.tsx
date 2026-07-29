import { createFileRoute } from "@tanstack/react-router";
import { Building2, Bell, Shield, CreditCard, Users2 } from "lucide-react";

export const Route = createFileRoute("/_app/settings")({
  head: () => ({
    meta: [
      { title: "Settings · MedAI" },
      { name: "description", content: "Facility profile, notifications, security, billing and team." },
      { property: "og:title", content: "Settings · MedAI" },
      { property: "og:description", content: "Facility profile, notifications, security, billing and team." },
    ],
  }),
  component: SettingsPage,
});

function SettingsPage() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <aside className="panel p-4 h-fit">
        <ul className="space-y-1 text-[13px]">
          {[
            { icon: Building2, label: "Hospital", active: true },
            { icon: Users2,    label: "Team & Roles" },
            { icon: Bell,      label: "Notifications" },
            { icon: Shield,    label: "Security" },
            { icon: CreditCard,label: "Billing" },
          ].map(i => (
            <li key={i.label}>
              <button className={`w-full flex items-center gap-2 rounded-md px-2.5 py-2 transition ${i.active ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground hover:bg-surface-elevated/60"}`}>
                <i.icon className="h-4 w-4" /> {i.label}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      <section className="panel p-6 lg:col-span-2 space-y-6">
        <div>
          <h2 className="text-base font-semibold">Hospital Profile</h2>
          <p className="text-[12px] text-muted-foreground">Public information about your facility.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Hospital name" value="MedAI Central" />
          <Field label="Registration ID" value="MH-CEN-2019-001" />
          <Field label="Type" value="Multi-specialty · 420 beds" />
          <Field label="City" value="Mumbai, IN" />
          <Field label="Email" value="ops@MedAI.health" />
          <Field label="Support line" value="+91 22 4000 5000" />
        </div>

        <div className="hairline" />

        <div>
          <h3 className="text-sm font-semibold">Working hours</h3>
          <p className="text-[12px] text-muted-foreground">OPD schedule shown to patients.</p>
          <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-3 text-[12.5px]">
            {["Mon–Fri · 08:00–20:00","Sat · 09:00–14:00","Sun · Emergency only","Public holidays · Emergency only"].map(t => (
              <div key={t} className="rounded-md border border-border/60 bg-surface/60 px-3 py-2 text-muted-foreground">
                {t}
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button className="text-[12.5px] rounded-md border border-border/60 hover:border-primary/50 hover:text-primary px-3 py-2">Cancel</button>
          <button className="text-[12.5px] rounded-md bg-primary text-primary-foreground px-3 py-2 font-medium hover:bg-primary/90">Save changes</button>
        </div>
      </section>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <label className="block">
      <span className="label-micro">{label}</span>
      <input
        defaultValue={value}
        className="mt-1 w-full bg-surface/60 border border-border/60 rounded-md px-3 py-2 text-[13px] outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20"
      />
    </label>
  );
}
