// Print number 1 to 10 using for loop 

for (let i=1 ; i<=10 ; i++){
    console.log(i);
    
}

// Print number 1 to 10 using for while loop

let j = 11;
while(j<=20){
    console.log(j);
    j++;
}


// print even number from 1 to 20 

for(let i=1 ; i<=20 ; i++){
    if(i%2===0)
        console.log(i);
        
}

// print even number from 11 to 40 

let a= 11;
while(a<=40){
    if(a%2===0)
        console.log(a);
        a++;
}


// print odd numbers from 1 to 20

for(let i=1 ; i<=20 ; i++){
    if(i%2===1)
        console.log(i)
}

// print odd numbers from 20 to 40

let b = 20;
while(b<=40){
    if(b%2===1)
        console.log(b);
    b++;
}


// print multiplication of 5

for(let i=1 ; i<=10 ; i++){
    console.log(`5 X ${i} = ${5*i}`)
}

// print multiplication of 6

let c =1;
while(c<=10){
    console.log(`6 X ${c} = ${6*c}`);
    c++;
    
}

// find the sum of first 10 natural numbers

let sum = 0;
for(let i=1 ; i<=10 ; i++){
    sum += i;
}
console.log(`${sum}`)

// find the sum of first 20 natural numbers

let d= 0;
let e = 1;
while(e<=20){
    d += e;
    e++;
}
console.log(`${d}`);

// reverse counting from 10 to 1
for(let i=10 ; i>=1 ; i--){
    console.log(i);
}

// reverse counting from 20 to 11

let f = 20;
while(f>=11){
 console.log(f);
 f--;
 
}

// Factorial of a number (e.g., 5! = 5×4×3×2×1)

let n = 5; 
let fact = 1;

for (let i = 1; i <= n; i++) {
  fact = fact * i;
}

console.log(`Factorial of ${n} is: ${fact}`);

// Factorial of a number (e.g., 6! = 6x5×4×3×2×1)

let g= 6;
let act= 1;
let z= 1;
while(z<=g){
    act = act* z;
    z++;
}
console.log(`Factorial of ${g} is: ${act}`);



//Print squares of numbers from 1 to 10.

for(let i=1 ; i<=10 ; i++){
    console.log(`Square of ${i} is: ${i*i}`);
}

//Print squares of numbers from 11 to 20.

let h = 11;
while(h<=20){
    console.log(`Square if ${h} is: ${h*h}`);
    h++
    
}

//Count digits in a number (e.g., input = 1234 → output = 4).

let number = 1234;
let count = 0;
for(let i=number ; i>0 ; i=Math.floor(i/10)){
    count++;
}
console.log(`Number of digits in ${number} is: ${count}`);

//Count digits in a number (e.g., input = 1234 → output = 4).

let nu = 12345;
let counting = 0;
let k = nu;

while (k > 0) {
    counting++;
    k = Math.floor(k / 10);
}

console.log(`Number of digits in ${nu} is: ${counting}`);

//Print a simple star pattern:

let rows = 5;
for(let i=1 ; i<=rows ; i++){
    let pattern = '*'.repeat(i);
    console.log(pattern);
}

//Print a simple star pattern:

let ro = 5;
let l = 1;

while (l <= ro) {
    let pattern = '#'.repeat(l);
    console.log(pattern);
    l++;
}

