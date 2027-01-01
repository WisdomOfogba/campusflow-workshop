import type { ClassSession } from "@/types";
import { CLASS_SESSIONS } from "@/lib/sample-data";
import { addDays, minutesFromTime, startOfDay, weekdayIndex } from "@/lib/dates";

export type UpcomingSession = { session: ClassSession; date: Date };

/** The next `count` classes that start after `now`, searching the coming week. */
export function getUpcomingSessions(now: Date, count = 2): UpcomingSession[] {
  const result: UpcomingSession[] = [];
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const today = startOfDay(now);
  for (let offset = 0; offset <= 7 && result.length < count; offset += 1) {
    const day = addDays(today, offset);
    const index = weekdayIndex(day);
    const sessions = CLASS_SESSIONS.filter((session) => session.weekday === index)
      .filter((session) => offset > 0 || minutesFromTime(session.start) > nowMinutes)
      .sort((a, b) => minutesFromTime(a.start) - minutesFromTime(b.start));
    for (const session of sessions) {
      if (result.length >= count) break;
      result.push({ session, date: day });
    }
  }
  return result;
}
