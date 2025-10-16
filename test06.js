// for-in ใช้กับ array
// index number 0 1 2 3 4 
let arr = [10,20,30,40,50];

// การใช้งาน array ในการเข้าถึงแต่ละข้อมูล
console.log(arr[1]);
console.log(arr[4]);
console.log(arr);
arr[3] = 444
console.log(arr)
console.log("-----------------------")

// การใช้งาน array ในการเข้าถึงทุกข้อมูล array -> for-of
for (let yyy of arr){
    console.log(yyy*10)
}
