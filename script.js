
let numbers = [12, 45, 7, 89, 23, 56, 91, 34];


function findMax(arr) {

    return Math.max(...arr);

}


function calculateSum(arr) {

    return arr.reduce((sum, num) => sum + num, 0);
}

function countOdd(arr) {

    return arr.filter(num => num % 2 !== 0).length;
}

console.log("Array:", numbers);

console.log("Maximum number:", findMax(numbers));
console.log("Sum of elements:", calculateSum(numbers));

console.log("Count of odd numbers:", countOdd(numbers));
