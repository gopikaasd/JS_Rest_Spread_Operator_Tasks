//Normal case
// function add(a,b){
//    let c=a+b;
//     return c;
// }

// let result=add(10,20);
// console.log(result);

//Rest and Spread Operator
//1. Rest
function add(...numbers)//Rest operator
{
    console.log(numbers); //It collects arguments and converts into an array
    let sum = 0;
    for (let i = 0; i < numbers.length; i++) {
       
        sum = sum + numbers[i];
    }
    return sum;
}

let result = add(10, 20,30,40);
console.log(result);


