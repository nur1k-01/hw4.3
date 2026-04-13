
function robotA() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("🍳 Робот А: яичница готова");
            resolve("Яичница");
        }, 3000);
    });
}

function robotB() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("☕ Робот Б: кофе готов");
            resolve("Кофе");
        }, 2000);
    });
}

function robotV() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const isBroken = true; // поменяй на false если хочешь без ошибки

            if (isBroken) {
                reject("❌ Робот В: тостер сломался");
            } else {
                console.log("🍞 Робот В: тосты готовы");
                resolve("Тосты");
            }
        }, 1000);
    });
}


async function makeBreakfastSequential() {
    console.log("\n=== Последовательный завтрак ===");
    console.time("Время выполнения");

    try {
        const eggs = await robotA();
        const coffee = await robotB();

        let toast;
        try {
            toast = await robotV();
        } catch (error) {
            console.log(error);
        }

        console.log("Завтрак готов:", eggs, coffee, toast || "без тостов");

    } catch (error) {
        console.log("Ошибка:", error);
    }

    console.timeEnd("Время выполнения");
}


async function makeBreakfastParallel() {
    console.log("\n=== Параллельный завтрак ===");
    console.time("Время выполнения");

    const results = await Promise.allSettled([
        robotA(),
        robotB(),
        robotV()
    ]);

    const eggs = results[0].status === "fulfilled" ? results[0].value : null;
    const coffee = results[1].status === "fulfilled" ? results[1].value : null;

    let toast;
    if (results[2].status === "rejected") {
        console.log(results[2].reason);
    } else {
        toast = results[2].value;
    }

    console.log("Завтрак готов:", eggs, coffee, toast || "без тостов");

    console.timeEnd("Время выполнения");
}


makeBreakfastSequential().then(() => {
    makeBreakfastParallel();
});