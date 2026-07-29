import { createFileRoute } from "@tanstack/react-router";
import { Calendar, Clock } from "lucide-react";
import { appointments, type Appointment } from "@/lib/mock-data";

export const Route = createFileRoute("/_app/appointments")({
  head: () => ({
    meta: [
      { title: "Appointments · MedAI" },
      { name: "description", content: "Booked, in-progress, completed and cancelled appointments across departments." },
      { property: "og:title", content: "Appointments · MedAI" },
      { property: "og:description", content: "Booked, in-progress, completed and cancelled appointments." },
    ],
  }),
  component: AppointmentsPage,
});

const statusColor: Record<Appointment["status"], string> = {
  Scheduled:     "bg-primary/15 text-primary border-primary/30",
  "In Progress": "bg-amber-500/15 text-amber-300 border-amber-500/30",
  Completed:     "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  Cancelled:     "bg-rose-500/15 text-rose-300 border-rose-500/30",
};

function AppointmentsPage() {
  const counts = appointments.reduce<Record<string, number>>((acc, a) => {
    acc[a.status] = (acc[a.status] ?? 0) + 1; return acc;
  }, {});

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {(["Scheduled","In Progress","Completed","Cancelled"] as const).map(s => (
          <div key={s} className="panel p-4">
            <div className="label-micro">{s}</div>
            <div className="text-2xl font-semibold tabular mt-1">{counts[s] ?? 0}</div>
          </div>
        ))}
      </div>

      <div className="panel overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-border/60">
          <div>
            <h2 className="text-sm font-semibold">Schedule</h2>
            <p className="label-micro">{appointments.length} appointments in view</p>
          </div>
          <button className="text-[12px] rounded-md border border-border/60 hover:border-primary/50 hover:text-primary px-3 py-1.5 flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" /> Week view
          </button>
        </div>
        <table className="w-full text-[13px]">
          <thead>
            <tr className="text-left label-micro border-b border-border/70">
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Time</th>
              <th className="px-4 py-3">Patient</th>
              <th className="px-4 py-3">Doctor</th>
              <th className="px-4 py-3">Department</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {appointments.map(a => (
              <tr key={a.id} className="hover:bg-surface-elevated/50 transition">
                <td className="px-4 py-3 tabular text-muted-foreground">{a.date}</td>
                <td className="px-4 py-3 tabular text-primary flex items-center gap-1.5"><Clock className="h-3 w-3" />{a.time}</td>
                <td className="px-4 py-3 font-medium">{a.patient}</td>
                <td className="px-4 py-3 text-muted-foreground">{a.doctor}</td>
                <td className="px-4 py-3">{a.department}</td>
                <td className="px-4 py-3">
                  <span className={`text-[10.5px] px-2 py-0.5 rounded border font-medium ${statusColor[a.status]}`}>
                    {a.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
