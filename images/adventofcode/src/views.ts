async function sleep(ms: number): Promise<void> {
    return await new Promise((resolve) => setTimeout(() => resolve(), ms));
}
async function main(): Promise<void> {
    while (true) {
        setView("hero");
        await sleep(10_000);
        setView("scoreboard");
        await sleep(20_000);
    }
}
function setView(view: string): void {
    console.log(`set view to ${view}`);
    document.documentElement.dataset.activeView = view;
}
// main();
