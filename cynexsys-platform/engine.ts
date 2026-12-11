export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (char === '"' && quoted && text[i + 1] === '"') {
      cell += '"';
      i++;
    } else if (char === '"' && (quoted || cell === "")) {
      quoted = !quoted;
    } else if (!quoted && (char === "," || char === "\n" || char === "\r")) {
      row.push(cell);
      cell = "";
      if (char !== ",") {
        if (char === "\r" && text[i + 1] === "\n") i++;
        if (row.some(Boolean)) rows.push(row);
        row = [];
      }
    } else {
      cell += char;
    }
  }
  if (quoted) throw new Error("A quoted cell is missing its closing quote.");
  row.push(cell);
  if (row.some(Boolean)) rows.push(row);
  if (rows.length < 2 || rows.some(entry => entry.length !== rows[0].length)) {
    throw new Error("Include a header and at least one data row, with the same number of columns in each row.");
  }
  return rows;
}

export function download(name: string, content: string, type = "text/plain") {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function searchDocuments<T extends { title: string; body: string }>(documents: T[], query: string) {
  const terms = [...new Set(query.toLowerCase().match(/[\p{L}\p{N}\p{M}]+/gu) ?? [])];
  return documents.flatMap(document => {
    const title = document.title.toLowerCase();
    const blocks = document.body.match(/[^\n]{1,600}/g) ?? [];
    return blocks.map((excerpt, index) => {
      const normalized = excerpt.toLowerCase();
      const score = terms.reduce((sum, term) => sum + Number(title.includes(term)) * 2 + Number(normalized.includes(term)), 0);
      return { document, excerpt, index, score };
    }).filter(result => result.score > 0);
  }).sort((a, b) => b.score - a.score).slice(0, 12);
}
