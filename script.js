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
function prime(num) {
    if (num <= 1) {
        return false;
    }

    for (let i = 2; i < num; i++){
        if (num % i == 0) {
            return false;
        }
    }

    return true;
}

let arbitrary_number = Math.round(Math.random() * 100);
// Math.random() rounds a float to the nearest whole number
// Math.random() gives us a random float from 0 - 1
// 101 gives us our range 0 - 100

while (!prime(arbitrary_number) && Number.isInteger(arbitrary_number)) {
    arbitrary_number = Math.round(Math.random() * 100);
}

console.log(`Our Prime Number: ${arbitrary_number}`);
console.log(`Is an Integer: ${Number.isInteger(arbitrary_number)}`);

let next_prime = arbitrary_number + 1;
while (!prime(next_prime)) {
    next_prime += 1;
}

console.log(`The next prime number is: ${next_prime}`);
