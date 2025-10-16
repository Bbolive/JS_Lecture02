//Call Back Function
// การส่งฟังก์ชันที่เรียกว่า argument ให้กับ parameter ของฟังก์ชัน แล้วไปเรียกใช้ในฟังก์ชันนั้นที่ส่งไปให้

function funcA(a,b) {
    console.log(a);
    console.log(b);
}
funcA(10,20);
//-------------------------------------------
function funcC() {
    console.log('Hello Function C');
}

function funcB(x,y) {
    console.log(x);
    y(); //เรียกใช้ฟังก์ชันที่ส่งมา
}
funcB(555, function() {console.log('Hello Call Back Function')});

funcB(333, () => console.log('Hello Call Back Function'));

funcB(777, funcC); //ส่งชื่อฟังก์ชันไปเลย ไม่ต้องมี () เพราะไม่ต้องการให้มันทำงานตอนส่งไป