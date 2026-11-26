import { describe, expect, it } from "vitest";
import { accepts, dailyMission, dateKey, missions, streak } from "../../lib/practice";
describe("Gitguru practice", () => {
    it("rotates deterministically across calendar days", () => {
        expect(dailyMission("2026-11-25")).toEqual(dailyMission("2026-11-25"));
        expect(dailyMission("2026-11-25").id).not.toBe(dailyMission("2026-11-26").id);
        expect(dailyMission("2026-11-25")).toEqual(dailyMission("2026-11-28"));
    });
    it("counts consecutive local dates, tolerates duplicate completions, and allows today to be pending", () => {
        const today = new Date(2026, 0, 1, 12);
        expect(dateKey(today)).toBe("2026-01-01");
        expect(streak(["2025-12-30", "2025-12-31"], today)).toBe(2);
        expect(streak(["2025-12-31", "2026-01-01", "2026-01-01"], today)).toBe(2);
        expect(streak(["2025-12-30"], today)).toBe(0);
        expect(streak([], today)).toBe(0);
    });
    it("rejects destructive reset for a shared bad commit", () => {
        const step = missions[1]!.steps[1]!;
        expect(accepts("git reset --hard HEAD~1", step)).toBe(false);
        expect(accepts(" git   revert HEAD ", step)).toBe(true);
    });
});
