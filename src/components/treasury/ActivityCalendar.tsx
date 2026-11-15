"use client";

import { useState } from "react";
import { formatPeso } from "@/lib/chain/money";

export type CalendarDay = {
  date: string; // YYYY-MM-DD
  deposits: number;
  expenses: number;
  labels: string[];
};

function daysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function firstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay(); // 0=Sun
}

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function dayKey(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function tileColor(d?: CalendarDay) {
  if (!d) return "";
  if (d.deposits > 0 && d.expenses > 0) return "bg-[#f5ec3a]/60 ring-1 ring-[#ddd311]";
  if (d.deposits > 0) return "bg-green-100 ring-1 ring-green-300";
  if (d.expenses > 0) return "bg-[#c0d5f0] ring-1 ring-[#618dc2]";
  return "";
}

export function ActivityCalendar({ days }: { days: CalendarDay[] }) {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [selected, setSelected] = useState<string | null>(null);

  const byDate = new Map(days.map((d) => [d.date, d]));

  const totalDays = daysInMonth(year, month);
  const firstDay = firstDayOfMonth(year, month);

  function prev() {
    if (month === 0) { setMonth(11); setYear((y) => y - 1); }
    else setMonth((m) => m - 1);
    setSelected(null);
  }
  function next() {
    if (month === 11) { setMonth(0); setYear((y) => y + 1); }
    else setMonth((m) => m + 1);
    setSelected(null);
  }

  const selectedDay = selected ? byDate.get(selected) : null;

  return (
    <div>
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-bold text-[#111c4e]">
          {MONTH_NAMES[month]} {year}
        </h3>
        <div className="flex gap-1">
          <button
            onClick={prev}
            className="grid size-8 place-items-center rounded-lg border border-gray-200 hover:bg-gray-50"
            aria-label="Previous month"
          >
            <svg viewBox="0 0 20 20" fill="currentColor" className="size-4 text-gray-600" aria-hidden>
              <path fillRule="evenodd" d="M12.79 5.23a.75.75 0 0 1-.02 1.06L8.832 10l3.938 3.71a.75.75 0 1 1-1.04 1.08l-4.5-4.25a.75.75 0 0 1 0-1.08l4.5-4.25a.75.75 0 0 1 1.06.02Z" clipRule="evenodd" />
            </svg>
          </button>
          <button
            onClick={next}
            className="grid size-8 place-items-center rounded-lg border border-gray-200 hover:bg-gray-50"
            aria-label="Next month"
          >
            <svg viewBox="0 0 20 20" fill="currentColor" className="size-4 text-gray-600" aria-hidden>
              <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 0 1 .02-1.06L11.168 10 7.23 6.29a.75.75 0 1 1 1.04-1.08l4.5 4.25a.75.75 0 0 1 0 1.08l-4.5 4.25a.75.75 0 0 1-1.06-.02Z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>

      {/* Day names */}
      <div className="mb-1 grid grid-cols-7 text-center text-[10px] font-semibold uppercase tracking-wider text-gray-400">
        {DAY_NAMES.map((d) => <div key={d}>{d}</div>)}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-7 gap-1">
        {/* Empty cells before first day */}
        {Array.from({ length: firstDay }).map((_, i) => (
          <div key={`e${i}`} />
        ))}
        {/* Day cells */}
        {Array.from({ length: totalDays }).map((_, i) => {
          const day = i + 1;
          const key = dayKey(year, month, day);
          const data = byDate.get(key);
          const isToday =
            day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear();
          const isSel = selected === key;

          return (
            <button
              key={key}
              onClick={() => setSelected(isSel ? null : key)}
              className={[
                "relative flex h-10 flex-col items-center justify-center rounded-lg text-xs font-medium transition-all",
                tileColor(data),
                isToday && !data ? "ring-1 ring-[#111c4e]" : "",
                isSel ? "ring-2 ring-[#111c4e]" : "",
                data ? "cursor-pointer hover:opacity-80" : "text-gray-400",
              ]
                .filter(Boolean)
                .join(" ")}
              aria-label={
                data
                  ? `${key}: ${data.deposits > 0 ? `+${formatPeso(data.deposits)}` : ""}${data.expenses > 0 ? ` -${formatPeso(data.expenses)}` : ""}`
                  : key
              }
            >
              <span className={isToday ? "font-black text-[#111c4e]" : ""}>{day}</span>
              {data && (
                <span className="mt-0.5 h-1 w-1 rounded-full bg-current opacity-70" aria-hidden />
              )}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-3 flex flex-wrap gap-3 text-xs text-gray-500">
        <span className="flex items-center gap-1.5">
          <span className="size-3 rounded-sm bg-green-100 ring-1 ring-green-300" />
          Deposit
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-3 rounded-sm bg-[#c0d5f0] ring-1 ring-[#618dc2]" />
          Expense
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-3 rounded-sm bg-[#f5ec3a]/60 ring-1 ring-[#ddd311]" />
          Both
        </span>
      </div>

      {/* Selected day detail */}
      {selectedDay && (
        <div className="mt-4 rounded-xl border border-gray-200 bg-gray-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">{selected}</p>
          {selectedDay.deposits > 0 && (
            <p className="mt-1 text-sm font-semibold text-green-700">
              + {formatPeso(selectedDay.deposits)} deposited
            </p>
          )}
          {selectedDay.expenses > 0 && (
            <p className="mt-1 text-sm font-semibold text-[#111c4e]">
              − {formatPeso(selectedDay.expenses)} expenses released
            </p>
          )}
          {selectedDay.labels.length > 0 && (
            <ul className="mt-2 space-y-1">
              {selectedDay.labels.map((l, i) => (
                <li key={i} className="text-xs text-gray-600">
                  · {l}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
