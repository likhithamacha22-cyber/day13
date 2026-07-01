function add(a,b){
    return a+b;
}
function sub(a,b){
    return a-b;
}
function mul(a,b){
    return a*b;
}
function div(a,b){
    if (b==0){
        return "Cannot divide by zero";
    }
    return a/b;
}
function calculate(operation,x,y){
    return operation(x,y);
}
let num1=Number(prompt("Enter first number:"));
let num2=Number(prompt("Enter second number:"));
alert("Addition="+add(num1,num2));
alert("Subtraction="+sub(num1,num2));
alert("Multiplication="+mul(num1,num));
alert("Division="+divide(num1,num2));
alert("Addition using Callback="+calculate(add,num1,num2));
