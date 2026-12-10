const fastPromise = new Promise(function(resolve) {
    setTimeout(function() {
        resolve("Fast response");
    }, 1000);
});

const slowPromise = new Promise(function(resolve) {
    setTimeout(function() {
        resolve("Slow response");
    }, 3000);
});

Promise.race([fastPromise, slowPromise])
    .then(function(result) {
        console.log("Winner:", result);
    })
    .catch(function(error) {
        console.log("Promise failed:", error);
    })
    .finally(function() {
        console.log("Race completed");
    });