export const lessons = [
  {
    title: "Power and energy",
    text: "Power describes the rate of energy use. A 100 W device running for five hours consumes 500 Wh, or 0.5 kWh. Use watt-hours to compare daily loads with daily generation.",
    question: "How much energy does a 100 W device use in five hours?",
    choices: ["20 Wh", "500 Wh", "5 kWh"],
    answer: 1,
  },
  {
    title: "Solar generation",
    text: "Solar panels produce direct current. An inverter converts direct current into alternating current for compatible loads. Shade, heat, orientation, and conversion losses affect the energy available.",
    question: "Which component converts DC to AC?",
    choices: ["Inverter", "Fuse", "Mounting rack"],
    answer: 0,
  },
  {
    title: "Energy storage",
    text: "Nominal battery capacity describes stored energy at rated conditions. Usable energy depends on permitted depth of discharge and losses. At 80% permitted discharge, a 5 kWh battery offers 4 kWh before conversion losses.",
    question: "What is the usable capacity of a 5 kWh battery at 80% discharge?",
    choices: ["6.25 kWh", "1 kWh", "4 kWh"],
    answer: 2,
  },
];

export function gradeAssessment(answers: FormData) {
  return lessons.filter((lesson, index) => answers.get(String(index)) === String(lesson.answer)).length;
}

export type Feeding = { time: string; grams: number };

export function planFeedings(dailyGrams: number, times: string[]) {
  const units = Math.round(dailyGrams * 10);
  if (!Number.isFinite(dailyGrams) || units < 1 || units > 100_000 || Math.abs(units / 10 - dailyGrams) > 1e-9) {
    throw new Error("Enter a daily total from 0.1 to 10,000 grams, with up to one decimal place.");
  }
  const sorted = [...times].sort();
  if (!sorted.length || sorted.length > 12 || sorted.some((time, index) => !/^([01]\d|2[0-3]):[0-5]\d$/.test(time) || time === sorted[index - 1])) {
    throw new Error("Enter one to twelve distinct times in HH:MM format.");
  }
  if (units < sorted.length) throw new Error("Each feeding needs at least 0.1 grams.");
  const portion = Math.floor(units / sorted.length);
  return sorted.map((time, index): Feeding => ({
    time, grams: (portion + Number(index < units % sorted.length)) / 10,
  }));
}
