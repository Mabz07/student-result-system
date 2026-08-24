// Calculates individual grade letter and grade point from total marks
export function calculateGrade(total) {
  if (total >= 90) return { grade: "O", point: 10 };
  if (total >= 80) return { grade: "A+", point: 9 };
  if (total >= 70) return { grade: "A", point: 8 };
  if (total >= 60) return { grade: "B+", point: 7 };
  if (total >= 50) return { grade: "B", point: 6 };
  if (total >= 40) return { grade: "C", point: 5 };
  return { grade: "F", point: 0 };
}

// Processes subject data list and dynamically computes overall stats
export function calculateSemesterSummary(subjects = []) {
  let totalCredits = 0;
  let totalPoints = 0;
  let grandTotalMarks = 0;
  const maxMarks = subjects.length * 100;

  const processedRows = subjects.map((subj) => {
    const total = subj.theory + subj.ica;
    const { grade, point } = calculateGrade(total);

    totalCredits += subj.credits;
    totalPoints += subj.credits * point;
    grandTotalMarks += total;

    return { ...subj, total, grade, point };
  });

  const sgpa = totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : "0.00";
  const percentage = maxMarks > 0 ? ((grandTotalMarks / maxMarks) * 100).toFixed(2) : "0.00";
  const hasFailed = processedRows.some((row) => row.grade === "F");

  return {
    rows: processedRows,
    totalCredits,
    grandTotalMarks,
    maxMarks,
    sgpa,
    percentage,
    hasFailed,
  };
}