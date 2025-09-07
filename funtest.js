//Functions - Block of code to perform specific task ,can be call whenever needed
function myTest()
{
   console.log("Welcome to Mphasis!!!");
   console.log("Ilove JS");
   console.log("Happy Testing");
}
myTest();//we can call functions multiple time
myTest(); //op all console will print twice

//Functions using parameters and arguments.
function myTesting(msg,msg1)
{
    console.log(msg,msg1)
}
myTesting("I Love JS",100); //op I Love JS 100

//Function to calculate sum of 2 numbers
function sum(x,y)
{
    //local variable->scope within the {} only
    let s = x+y;
    return s;
}
let val = sum(4,5);
console.log("addition of two number is ",val);

//Arrow Functions
//addition of arrow function
const arrowSum = (a,b) => 
{
    console.log(a+b);
};
arrowSum(6,5);

//multiplication of arrow function
const arrowMulti = (i,j) =>
{
    console.log(i*j);
}
arrowMulti(10,20);//op 200
