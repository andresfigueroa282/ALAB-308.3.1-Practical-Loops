// // Part 1: Fizz Buzz

// for (let i = 0; i <= 100; i++) {
//     // console.log(i);
//     if (i % 3 == 0 && i % 5 == 0) {
//         console.log(`${i} Fizz Buzz`)
//     } else {
//         if (i % 3 == 0) {
//             console.log(`${i} Fizz`)
//         } else if (i % 5 == 0) {
//             console.log(`${i} Buzz`)
//         } else {
//             console.log(i)
//         }
//     }
// }

// Part 2: Prime Time
// function prime(num) {
//     if (num <= 1) {
//         return false;
//     }

//     for (let i = 2; i < num; i++){
//         if (num % i == 0) {
//             return false;
//         }
//     }

//     return true;
// }

// let arbitrary_number = Math.round(Math.random() * 100);
// // Math.random() rounds a float to the nearest whole number
// // Math.random() gives us a random float from 0 - 1
// // 101 gives us our range 0 - 100

// while (!prime(arbitrary_number) && Number.isInteger(arbitrary_number)) {
//     arbitrary_number = Math.round(Math.random() * 100);
// }

// console.log(`Our Prime Number: ${arbitrary_number}`);
// console.log(`Is an Integer: ${Number.isInteger(arbitrary_number)}`);

// let next_prime = arbitrary_number + 1;
// while (!prime(next_prime)) {
//     next_prime += 1;
// }

// console.log(`The next prime number is: ${next_prime}`);

// Part 3: Feeling Loopy

// Loop through the characters of a given CSV string.
// Store each “cell” of data in a variable.
// When you encounter a comma, move to the next cell.
// Log each row of data.
//      You do not need to format the data, the following works well.
//      console.log(cell1, cell2, cell3, cell4);

// You can make the following assumptions:
// There will only be 4 cells per row.
// There will be no escaped characters other than “\n”.

let example_csv = "Index,Mass (kg),Spring 1 (m),Spring 2 (m)\n1,0.00,0.050,0.050\n2,0.49,0.066,0.066\n3,0.98,0.087,0.080\n4,1.47,0.116,0.108\n5,1.96,0.142,0.138\n6,2.45,0.166,0.158\n7,2.94,0.193,0.174\n8,3.43,0.204,0.192\n9,3.92,0.226,0.205\n10,4.41,0.238,0.232"

let cell_count = 1;
let row = "";
let csv_string = "";
let new_line = false;
for (let i = 0; i < example_csv.length; i++){
    console.log(example_csv[i]);
    if (example_csv[i] == ",") {
        console.log("comma found")
        row += `cell ${cell_count}, `
        console.log(row);
        cell_count += 1;
    }
    if (cell_count == 4) {
        cell_count = 1;
        csv_string += row + "\n";
        row = "";
    }
}

console.log(csv_string);
