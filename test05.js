// for-in ใช้กับ object
let obj = {
    name: 'AAA',
    age: 20,
    city:['Bangkok','Thailand'],
    food: {
        favorite: 'KFC',
        sidlike: 'Pizza'
    }
};

//การใช้งาน Object 
console.log(obj.name);
console.log(obj.age);
console.log(obj.city);
console.log(obj.city[0]);
console.log(obj.city[1]);
obj.name = 'May'
obj.age = 20
obj.city[0] = 'London'
obj.city[0] = 'New York'
console.log(obj.name);
console.log(obj.age);
console.log(obj.city);
console.log(obj.city[0]);
console.log(obj.city[1]);
console.log("----------------------------")

//การเข้าถึงทุกข้อมูลใน object -> for-in
for (let xxx in obj) {
    console.log(xxx)
    console.log(obj[xxx])
}

