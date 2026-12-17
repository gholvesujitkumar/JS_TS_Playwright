


async function test() {
    console.log("A");
    console.log("B");
    await Promise.resolve();
    console.log("C");
    console.log("D");
}
test();
