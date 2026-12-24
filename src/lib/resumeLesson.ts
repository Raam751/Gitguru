import { difficulties } from "~/config/difficulties";
import { allStages } from "~/levels";
import type { UserProgress } from "~/types";

export function resumeLesson(progress: Pick<UserProgress, "currentStage" | "currentLevel" | "completedLevels">) {
    const course = difficulties.find(d => d.stages.includes(progress.currentStage)) ?? difficulties[0]!;
    const lessons = course.stages.flatMap(stage =>
        Object.keys(allStages[stage as keyof typeof allStages].levels).map(id => ({ stage, level: Number(id) })),
    );
    const index = Math.max(
        0,
        lessons.findIndex(l => l.stage === progress.currentStage && l.level === progress.currentLevel),
    );
    const unfinished = lessons.slice(index).find(l => !progress.completedLevels[l.stage]?.includes(l.level));
    const { stage, level } = unfinished ?? lessons[index]!;
    if (stage === "Intro" && level === 1 && !progress.completedLevels.Intro?.length) return null;
    return { stage, level, href: `/${stage.toLowerCase()}?stage=${stage}&level=${level}` };
}
