import { describe, expect, it } from "vitest";
import {
  create,
  durationLabel,
  endsAt,
  extend,
  formatClock,
  MAX_MS,
  remainingOf,
  restart,
  revive,
  settle,
  STALE_MS,
  toggle,
  toMs,
} from "@/lib/timers";

/** The kitchen timers, as plain data (lib/timers.ts): the clock is always passed in. */
const T0 = 1_800_000_000_000;

describe("un minuteur", () => {
  it("décompte à partir de l’heure, pas d’un nombre de ticks", () => {
    const t = create("a", "riz", 600_000, T0);
    expect(remainingOf(t, T0)).toBe(600_000);
    expect(remainingOf(t, T0 + 61_000)).toBe(539_000);
    // A tab throttled for an hour: the time is still right, and never negative.
    expect(remainingOf(t, T0 + 3_600_000)).toBe(0);
    expect(endsAt(t)).toBe(T0 + 600_000);
  });

  it("se met en pause et reprend sans perdre de temps", () => {
    const paused = toggle(create("a", "riz", 600_000, T0), T0 + 100_000);
    expect(paused.startedAt).toBeNull();
    expect(remainingOf(paused, T0 + 900_000)).toBe(500_000);
    expect(endsAt(paused)).toBeNull();
    const resumed = toggle(paused, T0 + 900_000);
    expect(remainingOf(resumed, T0 + 1_000_000)).toBe(400_000);
  });

  it("se rallonge, en marche comme en pause", () => {
    const running = extend(create("a", "riz", 60_000, T0), 60_000, T0 + 30_000);
    expect(remainingOf(running, T0 + 30_000)).toBe(90_000);
    expect(running.totalMs).toBe(120_000);
    const paused = extend(toggle(create("a", "riz", 60_000, T0), T0 + 30_000), 60_000, T0 + 500_000);
    expect(paused.startedAt).toBeNull();
    expect(remainingOf(paused, T0 + 900_000)).toBe(90_000);
  });

  it("ne dépasse jamais 23 h 59 min 59 s", () => {
    expect(create("a", "x", 99 * 3_600_000, T0).totalMs).toBe(MAX_MS);
    expect(remainingOf(extend(create("a", "x", MAX_MS, T0), 60_000, T0), T0)).toBe(MAX_MS);
  });

  it("sonne une fois, puis repart si on le rallonge ou le relance", () => {
    const list = [create("a", "riz", 60_000, T0), create("b", "four", 600_000, T0)];
    expect(settle(list, T0 + 59_000).rang).toHaveLength(0);
    const { list: after, rang } = settle(list, T0 + 61_000);
    expect(rang.map((t) => t.id)).toEqual(["a"]);
    expect(after[0]).toMatchObject({ done: true, startedAt: null, remainingMs: 0, doneAt: T0 + 60_000 });
    expect(settle(after, T0 + 62_000).rang).toHaveLength(0);
    expect(toggle(after[0], T0 + 62_000)).toBe(after[0]);

    const again = extend(after[0], 60_000, T0 + 70_000);
    expect(again).toMatchObject({ done: false, totalMs: 60_000, startedAt: T0 + 70_000 });
    expect(restart(after[0], T0 + 70_000)).toMatchObject({ done: false, remainingMs: 60_000 });
  });
});

describe("les minuteurs relus après un rechargement", () => {
  const saved = (now: number) => JSON.parse(JSON.stringify([create("a", "riz", 600_000, now, "/recettes/riz-pilaf")]));

  it("reprennent où ils en étaient", () => {
    const [t] = revive(saved(T0), T0 + 120_000);
    expect(remainingOf(t, T0 + 120_000)).toBe(480_000);
    expect(t.href).toBe("/recettes/riz-pilaf");
  });

  it("sont marqués terminés s’ils ont fini page fermée, puis oubliés", () => {
    expect(revive(saved(T0), T0 + 700_000)[0]).toMatchObject({ done: true, doneAt: T0 + 600_000 });
    expect(revive(saved(T0), T0 + 600_000 + STALE_MS + 1)).toEqual([]);
  });

  it("ignorent ce qui est mal formé, en double ou falsifié", () => {
    const good = create("a", "riz", 60_000, T0);
    expect(revive(null, T0)).toEqual([]);
    expect(revive("[]", T0)).toEqual([]);
    expect(
      revive(
        [
          good,
          good,
          { ...good, id: "b", totalMs: -5 },
          { ...good, id: "c", remainingMs: "NaN" },
          { ...good, id: "d", startedAt: T0 + 86_400_000 },
          { ...good, id: "", label: "x" },
          null,
          42,
        ],
        T0,
      ).map((t) => t.id),
    ).toEqual(["a"]);
    // A link stored by hand never leaves the site.
    expect(revive([{ ...good, href: "https://example.com" }], T0)[0].href).toBeUndefined();
    expect(revive([{ ...good, href: "//example.com" }], T0)[0].href).toBeUndefined();
  });
});

describe("l’affichage", () => {
  it("arrondit l’horloge vers le haut : 0:01 jusqu’à la sonnerie", () => {
    expect(formatClock(600_000)).toBe("10:00");
    expect(formatClock(599_001)).toBe("10:00");
    expect(formatClock(1)).toBe("0:01");
    expect(formatClock(0)).toBe("0:00");
    expect(formatClock(3_723_000)).toBe("1:02:03");
  });

  it("dit les durées comme en cuisine", () => {
    expect(durationLabel(45_000)).toBe("45 s");
    expect(durationLabel(600_000)).toBe("10 min");
    expect(durationLabel(90_000)).toBe("1 min 30");
    expect(durationLabel(3_600_000)).toBe("1 h");
    expect(durationLabel(3_900_000)).toBe("1 h 05");
  });

  it("lit une durée saisie à la main", () => {
    expect(toMs(5, 0)).toBe(300_000);
    expect(toMs(0, 30)).toBe(30_000);
    expect(toMs(0, 0)).toBeNull();
    expect(toMs(Number.NaN, 0)).toBeNull();
    expect(toMs(-1, 0)).toBeNull();
    expect(toMs(9999, 0)).toBe(MAX_MS);
  });
});
