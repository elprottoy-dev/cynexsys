"use client";

import { useEffect, useState } from "react";
import { button, Field, input, Result } from "@/components/project-demos/workflows";
import { lessons, planFeedings, type Feeding } from "@/lib/learning-feeding";
import { download } from "./engine";

const completionKey = "eduverse-renewable-energy-basics-v1";

export function LearningWorkspace() {
  const [passed, setPassed] = useState(false);
  const [score, setScore] = useState<number>();
  const [storageError, setStorageError] = useState(false);

  useEffect(() => {
    try {
      setPassed(localStorage.getItem(completionKey) === "passed");
    } catch {
      setStorageError(true);
    }
  }, []);

  return <div className="grid gap-6">
    <section className="grid gap-4" aria-label="Course lessons">
      {lessons.map(lesson => <details key={lesson.title} className="rounded-xl border border-[color:var(--line)] p-4">
        <summary className="cursor-pointer font-semibold">{lesson.title}</summary>
        <p className="mt-3 leading-relaxed">{lesson.text}</p>
      </details>)}
    </section>
    <form className="grid max-w-2xl gap-4" onSubmit={event => {
      event.preventDefault();
      const answers = new FormData(event.currentTarget);
      const correct = lessons.filter((lesson, index) => answers.get(String(index)) === String(lesson.answer)).length;
      setScore(correct);
      if (correct === lessons.length) {
        setPassed(true);
        try {
          localStorage.setItem(completionKey, "passed");
        } catch {
          setStorageError(true);
        }
      }
    }}>
      <h2 className="text-xl font-semibold">Course assessment</h2>
      {lessons.map((lesson, index) => <Field label={lesson.question} key={lesson.title}>
        <select className={input} name={String(index)} defaultValue="" required>
          <option value="">Select an answer</option>
          {lesson.choices.map((choice, value) => <option value={value} key={choice}>{choice}</option>)}
        </select>
      </Field>)}
      <button className={button}>Grade assessment</button>
    </form>
    {score !== undefined && <Result>Score {score}/{lessons.length}. {score === lessons.length ? "Assessment passed." : "Review the lessons and try again."}</Result>}
    {storageError && <Result>Browser storage is unavailable. Completion is available for this session.</Result>}
    {passed && <form className="grid max-w-md gap-3" onSubmit={event => {
      event.preventDefault();
      const name = String(new FormData(event.currentTarget).get("learner")).trim();
      if (name) download("eduverse-completion.txt", `EduVerse Portal\nRenewable Energy Basics\n\n${name} passed the course assessment.\n\nPowered by Cynexsys IT\n`);
    }}>
      <Field label="Name for your completion record"><input className={input} name="learner" maxLength={100} required /></Field>
      <button className={button}>Download completion record</button>
    </form>}
  </div>;
}

export function FeedingWorkspace() {
  const [schedule, setSchedule] = useState<Feeding[]>([]);
  const [error, setError] = useState("");

  return <div className="grid gap-6">
    <form className="grid max-w-lg gap-4" onSubmit={event => {
      event.preventDefault();
      const values = new FormData(event.currentTarget);
      setSchedule([]);
      setError("");
      try {
        setSchedule(planFeedings(Number(values.get("daily")), String(values.get("times")).split(",").map(time => time.trim())));
      } catch (failure) {
        setError(failure instanceof Error ? failure.message : "Could not create the schedule.");
      }
    }}>
      <Field label="Daily feed total (grams)"><input className={input} type="number" name="daily" min="0.1" max="10000" step="0.1" required /></Field>
      <Field label="Feeding times (24-hour HH:MM, comma separated)"><input className={input} name="times" placeholder="07:00, 17:00" maxLength={100} required /></Field>
      <button className={button}>Calculate portions</button>
    </form>
    {error && <Result>{error}</Result>}
    {schedule.length > 0 && <Result>
      <table className="w-full max-w-sm text-left">
        <thead><tr><th>Local time</th><th>Portion (grams)</th></tr></thead>
        <tbody>{schedule.map(row => <tr key={row.time}><td>{row.time}</td><td>{row.grams.toFixed(1)}</td></tr>)}</tbody>
      </table>
      <button className={`mt-4 ${button}`} onClick={() => download("aquasmart-feeding-schedule.csv",
        "local_time,portion_g\n" + schedule.map(row => `${row.time},${row.grams.toFixed(1)}`).join("\n"), "text/csv")}>Export schedule</button>
    </Result>}
  </div>;
}
