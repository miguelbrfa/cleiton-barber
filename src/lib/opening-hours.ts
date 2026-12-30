import { site, type OpeningDay } from "@/content/site";

const TIME_ZONE = "Europe/Lisbon";

function toMinutes(time: string) {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

/** Data/hora atuais em Lisboa, como minutos do dia e dia da semana (1 = segunda ... 7 = domingo). */
export function lisbonNow(now: Date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  const year = get("year");
  const month = get("month");
  const day = get("day");
  const hour = get("hour") % 24;
  const minute = get("minute");
  const weekday = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  return {
    weekday: weekday === 0 ? 7 : weekday,
    minutes: hour * 60 + minute,
  };
}

export function formatDayHours(day: OpeningDay) {
  if (!day.open || !day.close) return "Fechado";
  return `${day.open} – ${day.close}`;
}

export type OpenStatus = {
  open: boolean;
  label: string;
  detail: string;
};

export function getOpenStatus(now: Date = new Date()): OpenStatus {
  const { weekday, minutes } = lisbonNow(now);
  const days = site.hours;
  const today = days.find((d) => d.day === weekday);

  if (today?.open && today.close) {
    const start = toMinutes(today.open);
    const end = toMinutes(today.close);
    if (minutes >= start && minutes < end) {
      return { open: true, label: "Aberto agora", detail: `Fecha às ${today.close}` };
    }
    if (minutes < start) {
      return { open: false, label: "Fechado", detail: `Abre hoje às ${today.open}` };
    }
  }

  for (let offset = 1; offset <= 7; offset++) {
    const nextDay = ((weekday - 1 + offset) % 7) + 1;
    const next = days.find((d) => d.day === nextDay);
    if (next?.open) {
      const when = offset === 1 ? "amanhã" : next.short;
      return { open: false, label: "Fechado", detail: `Abre ${when} às ${next.open}` };
    }
  }

  return { open: false, label: "Fechado", detail: "Consulta os horários" };
}
