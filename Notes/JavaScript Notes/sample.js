var a=1;
var b=2;
var c=a+b;
console.log(c);

var x=10;
console.log(x); //10
var x=20;
console.log(x); //20
{
    var x=30;
    console.log(x);// 30
}
console.log(x);//30   var is function scoped variable not block scope


let y=10;
console.log(y);
let y=30;   //cant be reassigned  let is block-scoped
console.log(y);


const a=20;
//const cant be redeclared or reassigned
//const is block-scoped

var str1="Hello";
var str2="World";
console.log(str1+str2)