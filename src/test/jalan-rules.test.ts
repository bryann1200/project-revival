import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { jalanMarkup } from "@/components/jalan-markup";

const source = readFileSync("public/jalan/app.js", "utf8");
type Trail = { n: string; level: string; km: string; gain?: string };
function filter(level: string, distance: string, gain: string) {
  const values: Record<string, { value: string }> = { fl: { value: level }, fk: { value: distance }, fg: { value: gain } };
  const expression = source.slice(source.indexOf("const fits="), source.indexOf("const hz="));
  return new Function("$", `${expression}; return fits;`)((id: string) => values[id]) as (trail: Trail) => boolean;
}
function badgeState(log: { km: number; pics: string[] }[], party: unknown[]) {
  document.body.innerHTML = jalanMarkup;
  const untilDraw = source.slice(0, source.indexOf("const shrink="));
  const compute = new Function("log", "party", `${untilDraw}; data.log=log;data.party=party;view="Badges";draw();return document.getElementById("g").textContent;`);
  return compute(log, party) as string;
}

describe("Preserved Jalan hiking rules", () => {
  it("matches the selected difficulty prefix", () => {
    const fits = filter("Easy", "", "");
    expect(fits({ n: "Coney Island", level: "Easy, beginner friendly", km: "About 2.5 km one way" })).toBe(true);
    expect(fits({ n: "MacRitchie", level: "Moderate to hard", km: "About 7 km" })).toBe(false);
  });
  it("includes trails at the distance limit and excludes longer trails", () => {
    const fits = filter("", "3", "");
    expect(fits({ n: "Trail", level: "Easy", km: "3 km" })).toBe(true);
    expect(fits({ n: "Trail", level: "Easy", km: "3.1 km" })).toBe(false);
  });
  it("requires known elevation when a climb limit is set", () => {
    const fits = filter("", "", "100");
    expect(Boolean(fits({ n: "Trail", level: "Easy", km: "3 km", gain: "100" }))).toBe(true);
    expect(Boolean(fits({ n: "Trail", level: "Easy", km: "3 km", gain: "101" }))).toBe(false);
    expect(Boolean(fits({ n: "Trail", level: "Easy", km: "3 km" }))).toBe(false);
  });
  it("earns First steps after one logged hike", () => {
    expect(badgeState([], [])).toContain("Log 1 hike: 0 of 1");
    expect(badgeState([{ km: 1, pics: [] }], [])).toContain("Log 1 hike: earned");
  });
  it("earns Trail photographer after five shared photos", () => {
    expect(badgeState([{ km: 1, pics: ["1", "2", "3", "4"] }], [])).toContain("Share 5 photos: 4 of 5");
    expect(badgeState([{ km: 1, pics: ["1", "2", "3", "4", "5"] }], [])).toContain("Share 5 photos: earned");
  });
  it("earns 10 km club at ten logged kilometres", () => {
    expect(badgeState([{ km: 9.9, pics: [] }], [])).toContain("Hike 10 km: 9.9 of 10");
    expect(badgeState([{ km: 6, pics: [] }, { km: 4, pics: [] }], [])).toContain("Hike 10 km: earned");
  });
  it("earns Party starter after one planned hike", () => {
    expect(badgeState([], [])).toContain("Plan 1 group hike: 0 of 1");
    expect(badgeState([], [{}])).toContain("Plan 1 group hike: earned");
  });
});
