// =====================================
// CÂU 1: CÁC KHÁI NIỆM CƠ BẢN JAVASCRIPT
// =====================================

// 1. Khai báo biến bằng var và let
var city = "Hà Nội";
let age = 25;

console.log("Thành phố:", city);
console.log("Tuổi:", age);

// 2. Khai báo hằng số bằng const
const PI = 3.14;

console.log("Giá trị PI:", PI);

// 3. Khai báo các biến với kiểu dữ liệu khác nhau
let temperature = 30.5;       // Number
let greeting = "Hello";       // String
let isJavaScriptFun = true;   // Boolean
let nothing = null;           // Null
let notDefined;               // Undefined
let uniqueID = Symbol("id");  // Symbol
let numbers = [1, 2, 3, 4, 5]; // Array
let person = {
    name: "Nguyễn Văn A",
    age: 25,
    city: "Hà Nội"
};                            // Object

console.log("Temperature:", temperature);
console.log("Greeting:", greeting);
console.log("isJavaScriptFun:", isJavaScriptFun);
console.log("Nothing:", nothing);
console.log("NotDefined:", notDefined);
console.log("UniqueID:", uniqueID);
console.log("Numbers:", numbers);
console.log("Person:", person);

// 4. Xử lý chuỗi
let greetingUppercase = greeting.toUpperCase();

let greetingReplaced = greeting.replace(
    "Hello",
    "Good afternoon"
);

console.log("Greeting viết hoa:", greetingUppercase);
console.log("Greeting sau khi thay thế:", greetingReplaced);

// 5. Phạm vi biến (Scope)
var globalVar = "Biến toàn cục";

function showScope() {
    let localLet = "Biến cục bộ let";
    const localConst = "Biến cục bộ const";

    console.log(globalVar);
    console.log(localLet);
    console.log(localConst);
}

showScope();

// 6. Ví dụ về phạm vi khối (Block Scope)
if (true) {
    let blockLet = "Biến let trong khối";
    const blockConst = "Biến const trong khối";

    console.log(blockLet);
    console.log(blockConst);
}

// 7. Khai báo và sử dụng hàm
function calculateArea(width, height) {
    return width * height;
}

let area = calculateArea(5, 10);

console.log("Diện tích hình chữ nhật:", area);

// 8. Hàm giới thiệu thông tin
function introduce(name, age, city) {
    return `Xin chào! Tôi tên là ${name},
    năm nay ${age} tuổi, sống tại ${city}.`;
}

console.log(introduce("Nguyễn Văn A", 25, "Hà Nội"));