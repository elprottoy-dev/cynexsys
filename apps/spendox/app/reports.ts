import { categories, type Expense } from "./dashboard";
import { plainDecimal } from "./currencies";

const encoder = new TextEncoder();
const money = new Intl.NumberFormat("en", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function downloadFile(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function csvCell(value: string) {
  const safe = /^[\s\u0000-\u001f]*[=+@-]|^[\t\r\n]/.test(value) ? "'" + value : value;
  return '"' + safe.replaceAll('"', '""') + '"';
}

export function expenseCsv(rows: Expense[], month: string) {
  const lines = [
    "Date,Description,Category,Original currency,Original amount,BDT per unit,Amount (BDT),Prepared by",
    ...rows.map(row => [
      row.spent_on, csvCell(row.description), csvCell(row.category), row.original_currency ?? "BDT",
      plainDecimal(row.original_amount ?? row.amount), plainDecimal(row.bdt_per_unit ?? 1), row.amount.toFixed(2), "SpendoX by Cynexsys IT",
    ].join(",")),
  ];
  downloadFile(new Blob(["\uFEFF", lines.join("\r\n")], { type: "text/csv;charset=utf-8" }),
    month ? `SpendoX-${month}-expense-ledger.csv` : "SpendoX-expense-ledger.csv");
}

export async function assemblePdf(images: { bytes: Uint8Array; width: number; height: number }[]) {
  const chunks: ArrayBuffer[] = [];
  const offsets = [0];
  let length = 0;
  function append(value: string | Uint8Array) {
    const bytes = typeof value === "string" ? encoder.encode(value) : value;
    const owned = new Uint8Array(bytes);
    chunks.push(owned.buffer);
    length += owned.byteLength;
  }
  function object(id: number, body: string) {
    offsets[id] = length;
    append(`${id} 0 obj\n${body}\nendobj\n`);
  }
  append("%PDF-1.4\n");
  object(1, "<< /Type /Catalog /Pages 2 0 R >>");
  object(2, `<< /Type /Pages /Count ${images.length} /Kids [${images.map((_, i) => `${3 + i * 3} 0 R`).join(" ")}] >>`);
  images.forEach(({ bytes, width, height }, i) => {
    const id = 3 + i * 3;
    object(id, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Sheet ${id + 1} 0 R >> >> /Contents ${id + 2} 0 R >>`);
    offsets[id + 1] = length;
    append(`${id + 1} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${bytes.byteLength} >>\nstream\n`);
    append(bytes);
    append("\nendstream\nendobj\n");
    const commands = "q\n595 0 0 842 0 0 cm\n/Sheet Do\nQ\n";
    object(id + 2, `<< /Length ${commands.length} >>\nstream\n${commands}endstream`);
  });
  const xref = length;
  append(`xref\n0 ${offsets.length}\n0000000000 65535 f \n`);
  offsets.slice(1).forEach(offset => append(`${String(offset).padStart(10, "0")} 00000 n \n`));
  append(`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  return new Blob(chunks, { type: "application/pdf" });
}

export async function monthlyPdf(rows: Expense[], month: string, category: string) {
  const cents = rows.reduce((total, row) => total + Math.round(row.amount * 100), 0);
  const asBdt = (value: number) => `BDT ${money.format(value / 100)}`;
  const period = new Intl.DateTimeFormat("en", { month: "long", year: "numeric", timeZone: "UTC" })
    .format(new Date(`${month}-01T00:00:00Z`));
  const generated = new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "Asia/Dhaka" }).format(new Date());
  const splits = categories.map(name => ({
    name, cents: rows.reduce((total, row) => total + (row.category === name ? Math.round(row.amount * 100) : 0), 0),
  }));
  const pageCount = 1 + Math.ceil(rows.length / 15);
  const images = [];
  for (let index = 0; index < pageCount; index += 1) {
    const canvas = document.createElement("canvas");
    canvas.width = 1190;
    canvas.height = 1684;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("PDF rendering is unavailable in this browser.");
    const ctx = context;
    ctx.scale(2, 2);
    const line = (s: string, x: number, y: number, size = 10, bold = false, color = "#142235") => {
      ctx.fillStyle = color;
      ctx.font = `${bold ? "700" : "400"} ${size}px system-ui, sans-serif`;
      ctx.fillText(s, x, y);
    };
    function wrap(value: string, maxWidth: number) {
      const lines: string[] = [];
      let current = "";
      ctx.font = "700 10px system-ui, sans-serif";
      for (const glyph of Array.from(value)) {
        if (current && ctx.measureText(current + glyph).width > maxWidth) {
          lines.push(current);
          current = "";
        }
        current += glyph;
      }
      if (current) lines.push(current);
      return lines;
    }
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, 595, 842);
    ctx.fillStyle = "#0c192b";
    ctx.fillRect(0, 0, 595, 112);
    line("SpendoX", 36, 49, 30, true, "#b9ed88");
    line("PRIVATE FINANCE  /  CYNEXSYS IT", 37, 79, 10, true, "#d1dce8");
    line(period, 36, 151, 24, true);
    line(`${category || "All categories"}  •  BDT reporting currency  •  Generated ${generated}`, 36, 176, 9);
    ctx.save();
    ctx.translate(298, 444);
    ctx.rotate(-Math.PI / 6);
    ctx.textAlign = "center";
    line("SPENDOX", 0, 0, 110, true, "#eef2f5");
    ctx.restore();
    if (index === 0) {
      line("MONTHLY EXPENSE STATEMENT", 36, 221, 11, true);
      const metrics = [
        ["TOTAL RECORDED EXPENSES", asBdt(cents)],
        ["TRANSACTIONS", rows.length.toLocaleString("en")],
        ["AVERAGE EXPENSE", asBdt(rows.length ? Math.round(cents / rows.length) : 0)],
      ];
      metrics.forEach(([label, value], i) => {
        ctx.fillStyle = "#edf3ed";
        ctx.fillRect(36, 238 + i * 67, 523, 54);
        line(label, 48, 257 + i * 67, 9, true);
        line(value, 48, 279 + i * 67, 16, true);
      });
      line("CATEGORY BREAKDOWN", 36, 466, 11, true);
      splits.forEach(({ name, cents: value }, i) => {
        const y = 495 + i * 32;
        line(name, 36, y, 11, true);
        line(asBdt(value), 258, y);
        line(`${cents ? (value / cents * 100).toFixed(1) : "0.0"}%`, 500, y);
      });
      line("Accounting basis", 36, 655, 11, true);
      line("Expenses are grouped by transaction date. Foreign currency and crypto entries", 36, 675);
      line("use the BDT rate recorded with that transaction.", 36, 690);
      line("This statement summarizes the expenses entered in SpendoX.", 36, 715);
      if (!rows.length) line("No transactions were recorded for this report scope.", 36, 741, 10, true);
    } else {
      line("TRANSACTION DETAIL", 36, 218, 11, true);
      line("DATE / CATEGORY", 36, 239, 8, true);
      line("DESCRIPTION / ORIGINAL AMOUNT / RATE", 145, 239, 8, true);
      ctx.textAlign = "right";
      line("AMOUNT (BDT)", 559, 239, 8, true);
      ctx.textAlign = "left";
      rows.slice((index - 1) * 15, index * 15).forEach((row, i) => {
        const y = 258 + i * 35;
        ctx.fillStyle = "#dbe3eb";
        ctx.fillRect(36, y - 10, 523, 0.5);
        line(row.spent_on, 36, y + 1, 9, true);
        line(row.category, 36, y + 12, 8);
        const descriptionLines = wrap(row.description, 288);
        line(descriptionLines[0] ?? "", 145, y + 1, 9, true);
        descriptionLines.slice(1, 3).forEach((text, i) => line(text, 145, y + 10 + i * 9, 9, true));
        const original = row.original_currency
          ? `${plainDecimal(row.original_amount ?? 0)} ${row.original_currency} @ ${plainDecimal(row.bdt_per_unit ?? 0)} BDT`
          : `${row.amount.toFixed(2)} BDT`;
        line(original, 145, y + 27, 8, false, "#42556a");
        ctx.textAlign = "right";
        line(money.format(row.amount), 559, y + 1, 9, true);
        ctx.textAlign = "left";
      });
    }
    line("SPENDOX  /  PRIVATE FINANCIAL RECORD", 36, 809, 8, true);
    ctx.textAlign = "right";
    line(`Page ${index + 1} of ${pageCount}`, 559, 809, 8);
    const jpeg = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error("Could not render report page.")), "image/jpeg", 0.9);
    });
    images.push({ bytes: new Uint8Array(await jpeg.arrayBuffer()), width: canvas.width, height: canvas.height });
  }
  downloadFile(await assemblePdf(images), `SpendoX-${month}-expense-statement.pdf`);
}
