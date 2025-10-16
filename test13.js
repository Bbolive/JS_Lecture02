//Expression Function
//1. Named Function Expression (เขาไม่ค่อใช้กัน)
let aa = function showhi() {
    console.log("hi");
};

const bb = function showhey() {
    console.log("hey");
};

//2. Anonymous Function Expression
let cc = function () {
    console.log("hello");
}

let dd = function () {
    return 'hello world';
}

//การใช้งานฟังก์ชันที่เก็บในตัวแปร จะต้องใช้งานผ่านตัวแปรเท่านั้น
//โดยเขียนเหมือนกันกับการเรียกใช้งานฟังก์ชันปกติ
aa(); //hi
bb(); //hey
cc('Hello'); //hello
console.log(dd()); //hello world
dd=555;
console.log(dd); //555