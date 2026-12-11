export function validateRows(rows: string[][], required: number[], idColumn: number, numericColumn: number, min: number | null, max: number | null) {
  const seen = new Map<string, number>();
  return rows.flatMap((row, index) => {
    const issues = required.filter(column => !row[column].trim()).map(column => ({ column, type: "Required value missing" }));
    if (idColumn >= 0) {
      const id = row[idColumn].trim();
      if (id && seen.has(id)) issues.push({ column: idColumn, type: `Duplicate ID (first seen in record ${seen.get(id)})` });
      else if (id) seen.set(id, index + 1);
    }
    if (numericColumn >= 0 && row[numericColumn].trim()) {
      const value = Number(row[numericColumn]);
      if (!Number.isFinite(value)) issues.push({ column: numericColumn, type: "Invalid number" });
      else if ((min !== null && value < min) || (max !== null && value > max)) issues.push({ column: numericColumn, type: "Number outside allowed range" });
    }
    return issues.map(issue => ({ record: index + 1, ...issue }));
  });
}
