function validateStatusCode(statusCode) {
    if (statusCode >= 200 && statusCode < 300) {
        return "Success";
    } else if (statusCode >= 400 && statusCode < 500) {
        return "Client Error";
    } else if (statusCode >= 500 && statusCode < 600) {
        return "Server Error";
    } else {
        return "Unknown Status Code";
    }
}

console.log(validateStatusCode(200)); // Success
console.log(validateStatusCode(404)); // Client Error
console.log(validateStatusCode(500)); // Server Error
console.log(validateStatusCode(999)); // Unknown Status Code



//example of arrow function


const validateStatusCodeArrow = (statusCode) => {
    if (statusCode >= 200 && statusCode < 300) {
        return "Success";
    } else if (statusCode >= 400 && statusCode < 500) {
        return "Client Error";
    } else if (statusCode >= 500 && statusCode < 600) {
        return "Server Error";
    } else {
        return "Unknown Status Code";
    }
};

console.log(validateStatusCodeArrow(200)); // Success
console.log(validateStatusCodeArrow(404)); // Client Error
console.log(validateStatusCodeArrow(500)); // Server Error
console.log(validateStatusCodeArrow(999)); // Unknown Status Code