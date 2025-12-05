const testData = [
    "L68",
    "L30",
    "R48",
    "L5 ",
    "R60",
    "L55",
    "L1 ",
    "L99",
    "R14",
    "L82",
];

async function main(): Promise<Number> {
    let count = 0;
    let curr = 50;

    const file = Bun.file("./day1-data");
    const contents = await file.text();
    const data = contents.trim().split("\n");

    for (let i = 0; i < data.length; i++) {
        let directionToMove: number;
        let amountToMove: number;

        const dir = data[i]![0];
        if (dir == "R") {
            directionToMove = 1;
        } else {
            directionToMove = -1;
        }

        let amount = Number(data[i]!.slice(1));

        while (Math.abs(amount) > 100) {
            amount -= 100;
        }

        amountToMove = directionToMove * amount;

        if (amountToMove < 0 && curr + amountToMove < 0) {
            curr = 100 - Math.abs(curr + amountToMove);
        } else if (amountToMove > 0 && curr + amountToMove > 100) {
            curr = curr + amount - 100;
        } else {
            curr += amountToMove;
        }

        if (curr == 0 || curr == 100) {
            curr = 0;
            count++;
        }
    }

    console.log(`count: ${count}`);
    return count;
}

main();
