export default function ResultSummary({ summary }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
      <div className="bg-pink-400 border border-slate-200 rounded-xl p-4 text-center">
        <p className="text-xs text-slate-500 uppercase font-semibold">Total Obtained Marks</p>
        <p className="text-2xl font-bold text-slate-800">
          {summary.grandTotalMarks} / {summary.maxMarks}
        </p>
      </div>
      <div className="bg-blue-200 border border-slate-200 rounded-xl p-4 text-center">
        <p className="text-xs text-slate-500 uppercase font-semibold">Overall Percentage</p>
        <p className="text-2xl font-bold text-black-600">{summary.percentage}%</p>
      </div>
      <div className="bg-yellow-200 rounded-xl p-4 text-center text-black">
        <p className="text-xs opacity-80 uppercase font-semibold">Calculated SGPA</p>
        <p className="text-2xl font-bold">{summary.sgpa}</p>
      </div>
    </div>
  );
}