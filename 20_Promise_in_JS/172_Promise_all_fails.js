Promise.all([
    Promise.resolve("OK"),
    Promise.reject("DB Down"),
    Promise.resolve("OK")
])
    .then(function (results) {
        console.log(results);
    })
    .catch(function (err) {
        console.log("Failed:", err);
    });