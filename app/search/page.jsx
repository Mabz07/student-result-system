export default function SearchPage() {
  return (
    <div className="min-h-screen p-8 flex items-center justify-center">
      {/* Uses standard HTML form GET action to submit parameters directly to /result */}
      <form
        action="/result"
        method="GET"
        className="w-full max-w-md bg-pink-400 p-8 rounded-2xl shadow-lg border border-slate-200"
      >
        <h1 className="text-2xl font-bold text-slate-800 mb-6 text-center">
          Search Result Sheet
        </h1>

        <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
          Student ID
        </label>
        <input
          type="text"
          name="studentId"
          defaultValue="101"
          required
          className="w-full p-2.5 mb-4 border border-slate-300 rounded-lg text-slate-800 bg-white"
        />

        <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
          Course
        </label>
        <input
          type="text"
          name="course"
          defaultValue="B.Sc Computer Science"
          required
          className="w-full p-2.5 mb-4 border border-slate-300 rounded-lg text-slate-800 bg-white"
        />

        <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
          Semester
        </label>
        <select
          name="semester"
          defaultValue="1"
          className="w-full p-2.5 mb-6 border border-slate-300 rounded-lg text-slate-800 bg-white"
        >
          <option value="1">Semester 1</option>
          <option value="2">Semester 2</option>
        </select>

        <button
          type="submit"
          className="w-full bg-teal-600 hover:bg-teal-700 text-white font-medium py-3 rounded-lg transition-colors"
        >
          Generate Mark Sheet
        </button>
      </form>
    </div>
  );
}