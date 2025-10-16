//เรียก single line comment

/*
    Multi
    line
    comment 
*/

//คำสั่งสำหรับ Dev. ในการ debug ค่าใดๆ ออกมา
//string
console.log("AAA...${10+20} true")
console.log('BBB...${10+20}')
console.log(`CCC...${10+20} ${true}`)
//number
console.log(111)
console.log(234.123)
//Boolean
console.log(true)
console.log(false)
//Null
console.log(null)
//Array คือ ข้อมูลหลายๆ ข้อมูลที่มีี index number กำกับ
console.log([10,20,30,40])
console.log([111,222,333,444])
//Object คือ ข้อมูลหลายๆข้อมูล โดยจะมีรูปแบบเป็น key: value
console.log({
    name: 'AAA',
    age: 20,
    food: ['KFC','Pizza'],
    isMarried: false,
    address: {
        city:'Bangkok',
        country:'Thailand',
    }
})