function apiCall(name) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`${name}: 200 OK`);
        }, 1000);
    });
}

async function sequenceExecution() {
    const loginResponse = await apiCall("Login");
    console.log(loginResponse);

    const dashboardResponse = await apiCall("Dashboard");
    console.log(dashboardResponse);

    const supportResponse = await apiCall("Support");
    console.log(supportResponse);
}

sequenceExecution();
