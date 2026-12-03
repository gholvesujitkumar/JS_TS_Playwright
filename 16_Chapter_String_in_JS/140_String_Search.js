// String Searching Method & Checking Method

let url="https://www.thetestingacademy.com";

//String Includes() method is used to check if a string contains a specified value or not. It returns true if the string contains the specified value, otherwise it returns false.
url.includes("thetestingacademy"); // true
url.includes("thetestingacademy", 10); // false
url.includes("staging"); // false
url.includes("production"); // false

//String startsWith() method is used to check if a string starts with a specified value or not. It returns true if the string starts with the specified value, otherwise it returns false.
url.startsWith("https"); // true
url.startsWith("https", 0); // true

//String endsWith() method is used to check if a string ends with a specified value or not. It returns true if the string ends with the specified value, otherwise it returns false.
url.endsWith("com"); // true
url.endsWith("com", 25); // true

//String indexOf() method is used to find the index of the first occurrence of a specified value in a string. It returns the index of the first occurrence of the specified value, otherwise it returns -1.
url.indexOf("thetestingacademy"); // 12
url.indexOf("thetestingacademy", 10); // 12
url.indexOf("staging"); // -1

//String lastIndexOf() method is used to find the index of the last occurrence of a specified value in a string. It returns the index of the last occurrence of the specified value, otherwise it returns -1.
url.lastIndexOf("thetestingacademy"); // 12
url.lastIndexOf("thetestingacademy", 10); // -1
url.lastIndexOf("staging"); // -1