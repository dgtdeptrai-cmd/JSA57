// function sayHello() {
//     alert('Xin chào Việt Nam')
// }




// function sum(a,b) {
//     return a + b
// }


// console.log(sum(1, 2));

//////// Kiểm tra số nguyên tố

function primecheck(n){
    if (n < 2){
        return false;
    }
    for(let i = 2; i < n; i++){
        if (n % i == 0) {
            return false
        }
    }
    return true
}

//console.log(checkPrime(0));


let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
for (let i = 0; i < arr.length; i++){
    if (primecheck(arr[i])){
        console.log(arr[i] + "là số nguyên tố");
    }
}

function kiem_tra_nam_nhuan(year) {
    if (year % 4 == 0 && year % 100 != 0) {
        return true
    }
    if (year % 400 == 0) {
        return true
    }
    return false
}


console.log(kiem_tra_nam_nhuan(2024));






let Toai = {
    firstName: "Toại",
    lastName: "Dương Gia",
    age: 13,
    job: ["homeless"],
    qualification: ["Mindx Technology School"],
    skill: {
        Ielts: 9.0,
        TOEIC: 990,
        MOS: 999,
        SAT: 1300,

    },



    study() {
        console.log("học tập");
        
    },
    introdution() {
        console.log(
            'My name is DGT - $(Toai.age) I am from ${Toai.qualification[0]} with title ${Toai.job}.'
        );
    },
};


console.log(Toai.lastName + " " + Toai.firstName);




Toai.lastName = "Dương"
console.log(Toai.lastName);



Toai.study()
Toai.introdution()

