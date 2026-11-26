export type Mission = {
    id: string;
    title: string;
    situation: string;
    steps: { prompt: string; commands: string[]; feedback: string }[];
};
export const missions: Mission[] = [
    {
        id: "lost-branch",
        title: "Rescue a deleted branch",
        situation:
            "feature/clouds was deleted, but its last commit c10d123 is still in the reflog. Recover the branch without changing main.",
        steps: [
            {
                prompt: "Inspect recent HEAD movements.",
                commands: ["git reflog", "git reflog show"],
                feedback:
                    "c10d123 HEAD@{1}: commit: add cloud illustrations\na11b222 HEAD@{0}: checkout: moving from feature/clouds to main",
            },
            {
                prompt: "Recreate feature/clouds at c10d123.",
                commands: [
                    "git branch feature/clouds c10d123",
                    "git switch -c feature/clouds c10d123",
                    "git checkout -b feature/clouds c10d123",
                ],
                feedback: "feature/clouds now points to c10d123. Your work is reachable again.",
            },
        ],
    },
    {
        id: "bad-commit",
        title: "Undo a shared bad commit",
        situation:
            "Commit bad1234 broke the homepage and was already pushed. Undo its changes while preserving shared history.",
        steps: [
            {
                prompt: "Inspect the latest commits.",
                commands: ["git log", "git log --oneline"],
                feedback: "bad1234 (HEAD -> main) break homepage layout\na11b222 working homepage",
            },
            {
                prompt: "Create a new commit that reverses bad1234.",
                commands: [
                    "git revert bad1234",
                    "git revert HEAD",
                    "git revert --no-edit bad1234",
                    "git revert --no-edit HEAD",
                ],
                feedback: "Created rev5678: Revert break homepage layout. Shared history is preserved.",
            },
        ],
    },
    {
        id: "wrong-branch",
        title: "Move work to the right branch",
        situation:
            "Your unpushed commit c10d123 is on main. Its parent a11b222 is the correct main tip. Save the work on feature/clouds, then restore main. The working tree is clean.",
        steps: [
            {
                prompt: "Create feature/clouds at the current commit without switching branches.",
                commands: [
                    "git branch feature/clouds",
                    "git branch feature/clouds HEAD",
                    "git branch feature/clouds c10d123",
                ],
                feedback: "Created feature/clouds at c10d123. The commit is now safely referenced.",
            },
            {
                prompt: "Move main back one commit. This mission has no uncommitted changes and nothing was pushed.",
                commands: ["git reset --hard HEAD~1", "git reset --hard a11b222"],
                feedback: "main now points to a11b222. feature/clouds still contains your work.",
            },
            {
                prompt: "Switch to your saved feature branch.",
                commands: ["git switch feature/clouds", "git checkout feature/clouds"],
                feedback: "Switched to feature/clouds. Continue working here!",
            },
        ],
    },
];
export function dateKey(date = new Date()): string {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
export function dailyMission(day: string): Mission {
    const [y, m, d] = day.split("-").map(Number);
    return missions[Math.floor(Date.UTC(y!, m! - 1, d!) / 86400000) % missions.length]!;
}
export function streak(days: string[], today = new Date()): number {
    const completed = new Set(days);
    const cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    if (!completed.has(dateKey(cursor))) cursor.setDate(cursor.getDate() - 1);
    let count = 0;
    while (completed.has(dateKey(cursor))) {
        count++;
        cursor.setDate(cursor.getDate() - 1);
    }
    return count;
}
export function accepts(command: string, step: Mission["steps"][number]): boolean {
    return step.commands.includes(command.trim().replace(/\s+/g, " "));
}
export type PullRequestState =
    | "branch"
    | "committed"
    | "pushed"
    | "opened"
    | "changes"
    | "updated"
    | "approved"
    | "merged";
export const workflowSteps: { state: PullRequestState; action: string; explanation: string }[] = [
    {
        state: "branch",
        action: "Commit the change",
        explanation:
            "You are on feature/clouds with a saved change: improve the lesson's empty state. Commit it on your feature branch.",
    },
    {
        state: "committed",
        action: "Push feature/clouds",
        explanation: "Your commit is local. Push the branch so the remote repository can see it.",
    },
    {
        state: "pushed",
        action: "Open pull request",
        explanation: "Choose main as the base and feature/clouds as the compare branch. Describe your change below.",
    },
    {
        state: "opened",
        action: "Request review",
        explanation: "The pull request proposes merging feature/clouds into main. Ask a teammate to review it.",
    },
    {
        state: "changes",
        action: "Commit and push the fix",
        explanation:
            "Reviewer: “Please add a clear next-step button to the empty state.” Describe your fix below; pushing another commit updates this same pull request.",
    },
    {
        state: "updated",
        action: "Request another review",
        explanation: "Your follow-up commit is now in the pull request. Ask the reviewer to check the fix.",
    },
    {
        state: "approved",
        action: "Merge pull request",
        explanation: "Review approved. The simulated checks passed. Merge the contribution into main.",
    },
    {
        state: "merged",
        action: "Start again",
        explanation:
            "Merged! main now includes the original change and your review fix. This was a simulation; no GitHub repository was changed.",
    },
];
