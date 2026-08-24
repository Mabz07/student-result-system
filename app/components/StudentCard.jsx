export default function StudentCard({ student }) {
  return (
    <div className="bg-teal-50 p-6 rounded-xl border border-slate-200">
      <h2 className="text-xs font-bold text-slate-500 uppercase mb-3 tracking-wider">
        Student Details
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
        <div>
          <p className="text-xs text-slate-400">Name</p>
          <p className="font-semibold text-slate-800">{student.name}</p>
        </div>
        <div>
          <p className="text-xs text-slate-400">Student ID / SAP</p>
          <p className="font-semibold text-slate-800">
            {student.studentId} ({student.sapId})
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-400">Course</p>
          <p className="font-semibold text-slate-800">{student.course}</p>
        </div>
        <div>
          <p className="text-xs text-slate-400">Roll No</p>
          <p className="font-semibold text-slate-800">#{student.rollNo}</p>
        </div>
      </div>
    </div>
  );
}