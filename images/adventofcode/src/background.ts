const BLOCK_SIZE = 2 * 16;
const SPAWN_INTERVAL = 500;
const DROP_INTERVAL = 50;

async function sleep(ms: number): Promise<void> {
    return await new Promise((resolve) => setTimeout(() => resolve(), ms));
}

async function main(): Promise<void> {
    const backgroundContainerElement = document.getElementById("background");
    
    const columns = Math.ceil(window.innerWidth / BLOCK_SIZE);
    backgroundContainerElement.style.gridTemplateColumns = `repeat(${columns}, var(--block-size))`;
    const rows = Math.ceil(window.innerHeight / BLOCK_SIZE);
    backgroundContainerElement.style.gridTemplateRows = `repeat(${rows}, var(--block-size))`;

    while (true) {
        spawnParticle();
        await sleep(Math.random() * SPAWN_INTERVAL);
    }
}
async function spawnParticle(): void {
    const backgroundContainerElement = document.getElementById("background");
    const backgroundStyles = getComputedStyle(backgroundContainerElement);
    const columns = backgroundStyles.gridTemplateColumns.split(" ").length;
    const rows = backgroundStyles.gridTemplateRows.split(" ").length;

    const length = 5;
    const decayInterval = 1000;

    const x = Math.floor(Math.random() * columns);
    
    for (let index = 0; index < rows; index++) {
        spawnParticleBlock(x, index, rows, decayInterval, length);
        await sleep(DROP_INTERVAL);
    }

}
async function spawnParticleBlock(x: number, y: number, rows: number, decayInterval: number, steps: number): Promise<void> {
    try {
        const backgroundContainerElement = document.getElementById("background");
        const blockElement = document.createElement("div");
        backgroundContainerElement.appendChild(blockElement);
        blockElement.style.gridColumn = x + 1;
        blockElement.style.setProperty("--rows", rows);
        blockElement.style.setProperty("--y", y);

        for (let i = 0; i < steps; i++) {
            blockElement.dataset.life = (steps - i).toString();
            await sleep(DROP_INTERVAL);
        }
        blockElement.remove();
    } catch (e) {
        console.error(e);
        throw e;
    }

}

main();
