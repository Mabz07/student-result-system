export default function SubjectTable({ rows }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse text-sm">
        <thead>
          <tr className="bg-pink-300 text-white">
            <th className="p-3 rounded-l-lg">Subject Name</th>
            <th className="p-3 text-center">Semester</th>
            <th className="p-3 text-center">Theory (80)</th>
            <th className="p-3 text-center">ICA (20)</th>
            <th className="p-3 text-center">Total (100)</th>
            <th className="p-3 text-center">Grade</th>
            <th className="p-3 text-center">Grade Point</th>
            <th className="p-3 text-center rounded-r-lg">Credits</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index} className={index % 2 === 0 ? "bg-slate-50" : "bg-white"}>
              <td className="p-3 font-medium text-slate-800">{row.subjectName}</td>
              <td className="p-3 text-center font-semibold text-purple-800">Sem {row.semester}</td>
              <td className="p-3 text-center text-slate-600">{row.theory}</td>
              <td className="p-3 text-center text-slate-600">{row.ica}</td>
              <td className="p-3 text-center font-bold text-slate-800">{row.total}</td>
              <td className="p-3 text-center">
                <span
                  className={`px-2.5 py-1 rounded-md text-xs font-bold ${
                    row.grade === "F"
                      ? "bg-red-100 text-red-700"
                      : "bg-orange-100 text-black-700"
                  }`}
                >
                  {row.grade}
                </span>
              </td>
              <td className="p-3 text-center text-slate-600">{row.point}</td>
              <td className="p-3 text-center text-slate-600">{row.credits}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}