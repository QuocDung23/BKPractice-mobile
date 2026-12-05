import type { HomeActivity, HomeActivityRepository } from "@/domain/home";
import { fetchLearning, readCount, readList, readObject, readText } from "@/lib/learning";

function readDate(value: unknown): string {
  const date = readText(value);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    !Number.isFinite(Date.parse(`${date}T00:00:00Z`)) ||
    new Date(`${date}T00:00:00Z`).toISOString().slice(0, 10) !== date) {
    throw new Error("Invalid activity date");
  }
  return date;
}

export function readHomeActivity(value: unknown): HomeActivity {
  const data = readObject(value);
  const from = readDate(data.from);
  const to = readDate(data.to);
  const timeZone = readText(data.timeZone);
  const days = readList(data.days, (value) => {
    const day = readObject(value);
    return { date: readDate(day.date), activityCount: readCount(day.activityCount) };
  });
  const start = Date.parse(`${from}T00:00:00Z`);
  if (timeZone !== "Asia/Ho_Chi_Minh" || days.length !== 365 ||
    days.some((day, index) => Date.parse(`${day.date}T00:00:00Z`) !== start + index * 86400000) ||
    days[days.length - 1].date !== to) throw new Error("Invalid activity range");
  return { from, to, timeZone, currentStreakDays: readCount(data.currentStreakDays), days };
}

export const homeActivityRepository: HomeActivityRepository = {
  get: (token) => fetchLearning(token, { path: "/api/progress/me/activity" }, readHomeActivity),
};
