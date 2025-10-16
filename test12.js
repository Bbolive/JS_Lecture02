//default parameters

function funA(xx,yy,zz = 100){
    console.log(xx,yy,zz);
}

function funB(a=555, b=0, c=111, d=222){
    console.log(a + b + c + d);
}

funA(10,20,30);
funA(10,20);

funB();
funB(1,2);