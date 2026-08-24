import Link from "next/link";
import { staticStudent, staticSubjects } from "../data/studentData";
import { calculateSemesterSummary } from "../utils/calculations";
import StudentCard from "../components/StudentCard";
import SubjectTable from "../components/SubjectTable";
import ResultSummary from "../components/ResultSummary";

export default async function ResultPage({ searchParams }) {
  const params = await searchParams;
  const semester = params?.semester || "1";

  // Filter static dataset dynamically based on selected semester
  const filteredSubjects = staticSubjects.filter((sub) => sub.semester === semester);

  // Run dynamic calculation engine on filtered static data
  const summary = calculateSemesterSummary(filteredSubjects);

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden border border-slate-200">
        
        {/* Banner Header */}
        <div className="bg-pink-400 text-white px-8 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">Semester Mark Sheet</h1>
                      </div>
          <div className="flex items-center gap-3">
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold ${
                summary.hasFailed
                  ? "bg-red-500/20 text-red-300 border border-red-500"
                  : "bg-green-900 text-white-500 border border-emerald-500"
              }`}
            >
              {summary.hasFailed ? "STATUS: FAIL" : "STATUS: PASS"}
            </span>
            <Link
              href="/search"
              className="bg-purple-400 hover:bg-purple-700 text-white text-xs font-bold px-3 py-2 rounded-lg transition-colors"
            >
              New Search
            </Link>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <StudentCard student={staticStudent} />

          {summary.rows.length === 0 ? (
            <p className="text-center text-slate-500 py-8">
              No subjects registered for Semester {semester}.
            </p>
          ) : (
            <>
              <div>
                <h2 className="text-xs font-bold text-slate-500 uppercase mb-3 tracking-wider">
                  Semester {semester} Results
                </h2>
                <SubjectTable rows={summary.rows} />
              </div>

              <ResultSummary summary={summary} />
            </>
          )}
        </div>

      </div>
    </div>
  );
}