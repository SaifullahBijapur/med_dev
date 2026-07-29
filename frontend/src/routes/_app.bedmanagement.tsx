import { createFileRoute } from "@tanstack/react-router";
import { beds, type Bed } from "@/lib/mock-data";

export const Route = createFileRoute("/_app/bedmanagement")({
  head: () => ({
    meta: [
      { title: "Bed Management · MedAI" },
      { name: "description", content: "Live bed occupancy across all wards — occupied, available, cleaning, reserved." },
      { property: "og:title", content: "Bed Management · MedAI" },
      { property: "og:description", content: "Live bed occupancy across all wards." },
    ],
  }),
  component: BedPage,
});

const STATUS: Record<Bed["status"], string> = {
  Occupied:  "bg-primary/20 text-primary border-primary/40",
  Available: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  Cleaning:  "bg-amber-500/15 text-amber-300 border-amber-500/30",
  Reserved:  "bg-muted text-muted-foreground border-border",
};

function BedPage() {
  const wards = Array.from(new Set(beds.map(b => b.ward)));
  const totals = beds.reduce<Record<string, number>>((acc, b) => {
    acc[b.status] = (acc[b.status] ?? 0) + 1; return acc;
  }, {});

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {(["Occupied","Available","Cleaning","Reserved"] as const).map(s => (
          <div key={s} className="panel p-4">
            <div className="label-micro">{s}</div>
            <div className={`text-2xl font-semibold tabular mt-1 ${s==="Occupied"?"text-primary":s==="Available"?"text-emerald-300":s==="Cleaning"?"text-amber-300":""}`}>
              {totals[s] ?? 0}
            </div>
          </div>
        ))}
      </div>

      {wards.map(w => (
        <div key={w} className="panel p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold">{w}</h2>
            <span className="label-micro">{beds.filter(b=>b.ward===w).length} beds</span>
          </div>
          <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-2">
            {beds.filter(b => b.ward === w).map(b => (
              <div
                key={b.id}
                title={b.patient ?? b.status}
                className={`aspect-square rounded-md border flex flex-col items-center justify-center text-[10px] font-medium ${STATUS[b.status]}`}
              >
                <span className="tabular">B{b.number}</span>
                <span className="text-[8.5px] opacity-80">{b.status[0]}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
