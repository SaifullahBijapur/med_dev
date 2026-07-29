// Deterministic mock data for the MedAI hospital operations app.
// Everything on the screens reads from here — no network, no auth.

export type Patient = {
  id: string;
  name: string;
  age: number;
  gender: "M" | "F";
  bloodGroup: string;
  ward: string;
  doctor: string;
  admitted: string;
  status: "Stable" | "Critical" | "Observation" | "Discharged";
  condition: string;
};

export type Doctor = {
  id: string;
  name: string;
  specialty: string;
  department: string;
  onDuty: boolean;
  patients: number;
  rating: number;
  avatarInitials: string;
};

export type Appointment = {
  id: string;
  patient: string;
  doctor: string;
  department: string;
  time: string;
  date: string;
  status: "Scheduled" | "Completed" | "Cancelled" | "In Progress";
};

export type EmergencyCase = {
  id: string;
  patient: string;
  triage: "Immediate" | "Urgent" | "Delayed";
  arrived: string;
  complaint: string;
  bay: string;
};

export type Bed = {
  id: string;
  ward: string;
  number: number;
  status: "Occupied" | "Available" | "Cleaning" | "Reserved";
  patient?: string;
};

export const kpis = {
  activePatients: 428,
  activePatientsDelta: 4.2,
  admissionsToday: 37,
  admissionsDelta: 12.5,
  emergencyQueue: 6,
  emergencyDelta: -18.4,
  bedOccupancy: 82,
  bedOccupancyDelta: 1.9,
  avgWait: 14,
  revenue: 1_284_500,
};

const first = [
  "Aarav", "Meera", "Rohan", "Isha", "Vikram", "Priya", "Arjun", "Sana",
  "Kabir", "Ananya", "Neel", "Diya", "Rahul", "Zara", "Yash", "Kiara",
  "Aditya", "Nyra", "Devansh", "Tara", "Ayaan", "Riya", "Karan", "Anika",
  "Ishaan", "Naina", "Reyansh", "Aisha", "Vivaan", "Mira",
];
const last = [
  "Sharma", "Iyer", "Khan", "Patel", "Menon", "Kapoor", "Reddy", "Nair",
  "Bose", "Gupta", "Sen", "Rao", "Joshi", "Malhotra", "Verma",
];
const wards = ["Cardiology", "Neurology", "ICU", "Pediatrics", "Oncology", "Ortho", "General"];
const conditions = [
  "Post-op recovery", "Hypertension", "Cardiac arrhythmia", "Fractured tibia",
  "Pneumonia", "Diabetes management", "Migraine", "Asthma flare-up",
  "Renal observation", "Chemo cycle 3",
];

const rand = (seed: number) => {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
};

export const doctors: Doctor[] = [
  { id: "D-01", name: "Dr. Kavya Iyer",     specialty: "Cardiologist",   department: "Cardiology",  onDuty: true,  patients: 24, rating: 4.9, avatarInitials: "KI" },
  { id: "D-02", name: "Dr. Rohit Sharma",   specialty: "Neurologist",    department: "Neurology",   onDuty: true,  patients: 18, rating: 4.8, avatarInitials: "RS" },
  { id: "D-03", name: "Dr. Anjali Menon",   specialty: "Pediatrician",   department: "Pediatrics",  onDuty: false, patients: 21, rating: 4.7, avatarInitials: "AM" },
  { id: "D-04", name: "Dr. Vikram Patel",   specialty: "Oncologist",     department: "Oncology",    onDuty: true,  patients: 15, rating: 4.9, avatarInitials: "VP" },
  { id: "D-05", name: "Dr. Neha Kapoor",    specialty: "Orthopedic",     department: "Ortho",       onDuty: true,  patients: 19, rating: 4.6, avatarInitials: "NK" },
  { id: "D-06", name: "Dr. Arjun Reddy",    specialty: "ER Physician",   department: "Emergency",   onDuty: true,  patients: 31, rating: 4.8, avatarInitials: "AR" },
  { id: "D-07", name: "Dr. Sana Khan",      specialty: "Endocrinologist",department: "Endocrine",   onDuty: false, patients: 12, rating: 4.7, avatarInitials: "SK" },
  { id: "D-08", name: "Dr. Devansh Bose",   specialty: "Pulmonologist",  department: "Pulmonary",   onDuty: true,  patients: 14, rating: 4.5, avatarInitials: "DB" },
  { id: "D-09", name: "Dr. Ishaan Rao",     specialty: "Nephrologist",   department: "Renal",       onDuty: false, patients: 10, rating: 4.6, avatarInitials: "IR" },
  { id: "D-10", name: "Dr. Priya Nair",     specialty: "Radiologist",    department: "Radiology",   onDuty: true,  patients: 9,  rating: 4.9, avatarInitials: "PN" },
  { id: "D-11", name: "Dr. Karan Malhotra", specialty: "Anesthesiologist",department: "Anesthesia", onDuty: true,  patients: 8,  rating: 4.8, avatarInitials: "KM" },
  { id: "D-12", name: "Dr. Meera Sen",      specialty: "Psychiatrist",   department: "Psychiatry",  onDuty: false, patients: 11, rating: 4.7, avatarInitials: "MS" },
];

export const patients: Patient[] = Array.from({ length: 30 }).map((_, i) => {
  const r = rand(i + 1);
  const statuses: Patient["status"][] = ["Stable", "Critical", "Observation", "Stable", "Stable", "Discharged"];
  return {
    id: `P-${(1024 + i).toString()}`,
    name: `${first[i % first.length]} ${last[Math.floor(r() * last.length)]}`,
    age: 18 + Math.floor(r() * 60),
    gender: r() > 0.5 ? "M" : "F",
    bloodGroup: ["A+", "B+", "O+", "AB+", "O-", "A-"][Math.floor(r() * 6)],
    ward: wards[Math.floor(r() * wards.length)],
    doctor: doctors[Math.floor(r() * doctors.length)].name,
    admitted: new Date(Date.now() - Math.floor(r() * 20) * 864e5).toISOString(),
    status: statuses[Math.floor(r() * statuses.length)],
    condition: conditions[Math.floor(r() * conditions.length)],
  };
});

export const appointments: Appointment[] = Array.from({ length: 24 }).map((_, i) => {
  const r = rand(i + 42);
  const d = new Date(Date.now() + (i - 6) * 3600_000 * 6);
  const statuses: Appointment["status"][] = ["Scheduled", "Scheduled", "Completed", "In Progress", "Scheduled", "Cancelled"];
  return {
    id: `A-${2000 + i}`,
    patient: patients[Math.floor(r() * patients.length)].name,
    doctor: doctors[Math.floor(r() * doctors.length)].name,
    department: wards[Math.floor(r() * wards.length)],
    date: d.toISOString().slice(0, 10),
    time: d.toTimeString().slice(0, 5),
    status: statuses[Math.floor(r() * statuses.length)],
  };
});

export const emergencyQueue: EmergencyCase[] = [
  { id: "E-01", patient: "Ravi Menon",   triage: "Immediate", arrived: "08:12", complaint: "Chest pain, ST elevation",       bay: "R-1" },
  { id: "E-02", patient: "Sana Iqbal",   triage: "Urgent",    arrived: "08:24", complaint: "Compound fracture, left tibia",  bay: "R-3" },
  { id: "E-03", patient: "Dev Patel",    triage: "Urgent",    arrived: "08:31", complaint: "Severe dehydration + fever",     bay: "B-2" },
  { id: "E-04", patient: "Neha Rao",     triage: "Immediate", arrived: "08:39", complaint: "RTA, GCS 12",                    bay: "R-2" },
  { id: "E-05", patient: "Kabir Khan",   triage: "Delayed",   arrived: "08:44", complaint: "Laceration to forearm",          bay: "B-5" },
  { id: "E-06", patient: "Aditi Bose",   triage: "Delayed",   arrived: "08:52", complaint: "Migraine + photophobia",         bay: "B-1" },
];

export const beds: Bed[] = Array.from({ length: 60 }).map((_, i) => {
  const r = rand(i + 7);
  const status: Bed["status"] =
    r() > 0.78 ? "Available" : r() > 0.6 ? "Cleaning" : r() > 0.45 ? "Reserved" : "Occupied";
  return {
    id: `B-${100 + i}`,
    ward: wards[i % wards.length],
    number: (i % 12) + 1,
    status,
    patient: status === "Occupied" ? patients[i % patients.length].name : undefined,
  };
});

export const patientTrend = Array.from({ length: 14 }).map((_, i) => {
  const r = rand(i + 11)();
  return {
    day: `D${i + 1}`,
    admissions: Math.round(28 + r * 22),
    discharges: Math.round(22 + r * 18),
  };
});

export const departmentLoad = [
  { name: "Cardiology", value: 82 },
  { name: "Neurology",  value: 61 },
  { name: "Pediatrics", value: 74 },
  { name: "Oncology",   value: 47 },
  { name: "Ortho",      value: 68 },
  { name: "Emergency",  value: 91 },
];

export const revenueSeries = Array.from({ length: 12 }).map((_, i) => {
  const r = rand(i + 33)();
  return {
    month: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i],
    revenue: Math.round(80 + r * 60),
    expenses: Math.round(50 + r * 40),
  };
});

export const aiInsights = [
  { title: "ICU load trending up",   detail: "ICU occupancy is 8% above 30-day mean. Reallocate 2 beds from Ward 3B.", severity: "warning" as const },
  { title: "Cardiology backlog",     detail: "Dr. Iyer's follow-up queue exceeds 40. Suggest opening a 2 PM slot.",     severity: "info" as const },
  { title: "Sepsis risk detected",   detail: "Patient P-1032 shows early sepsis markers (SIRS + rising lactate).",      severity: "danger" as const },
  { title: "Discharge opportunity",  detail: "6 patients meet discharge criteria pending final labs.",                   severity: "success" as const },
];

export const hospitals = [
  { id: "H-001", name: "MedAI Central",       city: "Mumbai",    beds: 420, occupancy: 82, revenue: 12.4, status: "Active" as const },
  { id: "H-002", name: "MedAI North",         city: "Delhi",     beds: 310, occupancy: 74, revenue: 9.1,  status: "Active" as const },
  { id: "H-003", name: "MedAI Coastline",     city: "Chennai",   beds: 260, occupancy: 91, revenue: 8.6,  status: "Active" as const },
  { id: "H-004", name: "MedAI Highland",      city: "Bengaluru", beds: 380, occupancy: 68, revenue: 11.2, status: "Active" as const },
  { id: "H-005", name: "MedAI Riverside",     city: "Kolkata",   beds: 220, occupancy: 79, revenue: 6.7,  status: "Onboarding" as const },
  { id: "H-006", name: "MedAI Sunbelt",       city: "Hyderabad", beds: 340, occupancy: 71, revenue: 9.8,  status: "Active" as const },
];

export const currency = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
