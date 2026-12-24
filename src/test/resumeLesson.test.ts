import { expect, it } from "vitest";
import { resumeLesson } from "~/lib/resumeLesson";
import { allStages } from "~/levels";
import { ProgressManager } from "~/models/ProgressManager";

it("keeps the start button for a fresh player", () => {
    expect(resumeLesson({ currentStage: "Intro", currentLevel: 1, completedLevels: {} })).toBeNull();
});
it("restores a saved lesson in a fresh manager after a reload", () => {
    const original = new ProgressManager();
    original.setCurrentLevel("TeamWork", 2);
    expect(resumeLesson(new ProgressManager().getProgress())?.href).toBe("/teamwork?stage=TeamWork&level=2");
});
it("recovers from the old first-lesson link without skipping gaps", () => {
    expect(resumeLesson({ currentStage: "Intro", currentLevel: 1, completedLevels: { Intro: [1, 2, 4] } })?.level).toBe(
        3,
    );
});
it("advances past a completed stage", () => {
    expect(
        resumeLesson({
            currentStage: "Intro",
            currentLevel: 1,
            completedLevels: { Intro: Object.keys(allStages.Intro.levels).map(Number) },
        })?.href,
    ).toBe("/files?stage=Files&level=1");
});
