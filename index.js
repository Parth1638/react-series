console.log("Hello ");

function myFun(fname, lname) {
    console.log("welcome " + fname + " " + lname);
    console.log(`welcome ${fname} ${lname}`);
}
myFun("Janshi","Chauhan");
function arithmeticOperation(a, b) {
    console.log("Addition:", a + b);
    console.log("Subtraction:", a - b);
    console.log("Multiplication:", a * b);

    if (b !== 0) {
        console.log("Division:", a / b);
    } else {
        console.log("Division: Not possible");
    }
}
arithmeticOperation(10, 5);

const mynum = (n) => n % 2 ==0 ? 2*n : 3*n 
console.log(mynum(4));
console.log(mynum(2));