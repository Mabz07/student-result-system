import Link from "next/link";
import { staticStudent, staticSubjects } from "./data/studentData";
import { calculateSemesterSummary } from "./utils/calculations";
import StudentCard from "./components/StudentCard";
import SubjectTable from "./components/SubjectTable";
import ResultSummary from "./components/ResultSummary";

export default function HomePage() {
  // Dynamically calculate overall stats from static subjects
  const summary = calculateSemesterSummary(staticSubjects);

  return (
    <div className="min-h-screen p-8 flex items-center justify-center">
      <div className="w-full max-w-4xl bg-white p-8 rounded-2xl shadow-lg border border-slate-200 space-y-6">
        <div className="flex justify-between items-center border-b pb-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Student Result System</h1>
           
          </div>
          <Link
            href="/search"
            className="bg-yellow-600 hover:bg-yellow-700 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors"
          >
            Search by Semester
          </Link>
        </div>

        <StudentCard student={staticStudent} />

        <div>
          <h2 className="text-xs font-bold text-slate-500 uppercase mb-3 tracking-wider">
            All Evaluated Subjects
          </h2>
          <SubjectTable rows={summary.rows} />
        </div>

        <ResultSummary summary={summary} />
      </div>
    </div>
  );
}