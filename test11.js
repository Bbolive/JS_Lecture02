//4. have parameter, has return 
function funcG(x,y){
    let result = x+y;
    return result / 3;
}

function funcH(fname, lname){
    return `${fname} ${lname}`;
}

console.log(funcG(10,20));//argument
console.log(funcH("Jonh","Doe"));

let fullname = funcH("Jane","Smit");
console.log(fullname);