// Operator 

// Arithemetic
// +, -, *, /, %
console.log(10**2)

// Increament Decreament : เพิ่มตัวเอง/ลบตัวเองทีละ 1 
// ++, --

// Comparison
// >, <, >=, <=, ==, !=, ไม่คำนึงถึงชนิดข้อมูล
//  ===, !== คำนึงถึงชนิดข้อมูล
console.log(10 == '10') //true
console.log(10 === '10') //false
console.log("-----------------------")

// Logical
// &&, || !

// Mullish Coalescing
// ?? : ดูว่าหน้าเครื่องหมาย เป็น null หรือ underfined หรือไม่ 
let x = null
let y = 20
let z
console.log(x ?? 'Hello')
console.log(y ?? 'Hey')
console.log(z ?? 'Hi')
console.log("-----------------------")

// Ternary Operater
// condition ? true : false
// เงื่อนไข ?  ทำ/ได้เมื่อเงื่อนไขเป็นจริง : ทำ/ได้เมื่อเงื่อนไขเป็นจริง 
console.log(10 < 20 ? 'T' : 'F')

console.log(100 < 200 ? 'T' : 200 < 300 ? 'A' : 'B')

// Assignment Operator
// =, +=, -=, /=, 