// Print number 1 to 10 using for loop

for (let i=1 ; i<=10 ; i++){
    console.log(i);
    
}

// print even number from 1 to 20 

for(let i=1 ; i<=20 ; i++){
    if(i%2===0)
        console.log(i);
        
}


// print odd numbers from 1 to 20

for(let i=1 ; i<=20 ; i++){
    if(i%2===1)
        console.log(i)
}


// print multiplication of 5

for(let i=1 ; i<=10 ; i++){
    console.log(`5 X ${i} = ${5*i}`)
}

// find the sum of first 10 natural numbers

let sum = 0;
for(let i=1 ; i<=10 ; i++){
    sum += i;
}
console.log(`${sum}`)

// reverse counting from 10 to 1
for(let i=10 ; i>=1 ; i--){
    console.log(i);
}

// Factorial of a number (e.g., 5! = 5×4×3×2×1)

let n = 5; 
let fact = 1;

for (let i = 1; i <= n; i++) {
  fact = fact * i;
}

console.log(`Factorial of ${n} is: ${fact}`);


//Print squares of numbers from 1 to 10.

for(let i=1 ; i<=10 ; i++){
    console.log(`Square of ${i} is: ${i*i}`);
}

//Count digits in a number (e.g., input = 1234 → output = 4).

let number = 1234;
let count = 0;
for(let i=number ; i>0 ; i=Math.floor(i/10)){
    count++;
}
console.log(`Number of digits in ${number} is: ${count}`);

//Print a simple star pattern:

let rows = 5;
for(let i=1 ; i<=rows ; i++){
    let pattern = '*'.repeat(i);
    console.log(pattern);
}
