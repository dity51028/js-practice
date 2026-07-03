/*let a = 10;

console.log(a);
*/
/*let num = prompt("Enter any number : ");
if(num%2==0){
    console.log("this is an even number ");
    
}
else{
    console.log(("this is an odd number"));
    
}*/
//sum of all natural numbers
/*
let num = prompt("Enter a number : ");
let sum=0;
for(let i=0;i<=num;i++){
    sum+=i;
    console.log("Result of sum ",sum);
    
}
    */
//reverse a number 
/*let num = Number(prompt("Enter a number : "));
let newNum = 0,ans;
while(num){
    ans = num%10;
    num = Math.floor(num/10);
    newNum = newNum*10+ans;
}
console.log("after reverse the number is ",newNum);
*/
//sum of digit
/*let num = Number(prompt("Enter a number : "));
let newNum = 0,ans;
while(num){
    ans = num%10;
    num = Math.floor(num/10);
    newNum = newNum+ans;
}
console.log("sum of digit ",newNum);
*/
//factorial
/*
function fact(num){
    if(num==0 || num == 1) return 1;
    return num * fact(num-1);
    
}
let num = Number(prompt("enter any number : "));
let ans = fact(num);
console.log(`Result of fact ${num} is ${ans}`);

*/

//prime number checker 
/*function primeChecker(num){
    for(let i = 2;i<num/2;i++){
        if(num%i == 0) 
            return 1;
    }
    return 0;
}

let num = Number(prompt("enter any number : "));
let ans = primeChecker(num);
if(ans == 0) console.log("this is a prime number");
else console.log("Compund number");
*/

//print prime numbers from 1 to 100
/*
function printPrime(){
    for(let i = 1;i<100;i++){
        if(checkPrime(i)){
            console.log(i);
        }

    }
}
function checkPrime(num){
    if(num<2) return true;
    for(let i=2;i<num/2;i++){
        if(num%i === 0){
            return false;
        }
    }
    
    return true;
}
printPrime();*/

//largest number in a array

const arr = [4, 8, 2, 9, 1];
let max = arr[0];
let min = arr[0];
let sum =arr[0];

for(let i = 1;i<arr.length;i++){
    sum+=arr[i];
    if(arr[i]>max){
        max=arr[i];
    }
}
console.log(`sum of all array elements are ${sum}`);

for(let i = 1;i<arr.length;i++){
    if(arr[i]<min){
        min=arr[i];
    }
}

console.log(`largest number is ${max}`);
console.log(`minimum number is ${min}`);

//second largest 
let second = arr[0];
for(let i=1;i<arr.length;i++){
    if(arr[i]>second && arr[i]<max){
        second = arr[i];
    }
}
console.log(`second largest number is : ${second}`);
//count odd even
let countOdd = 0, countEven = 0;
for(let i = 0;i<arr.length;i++){
    if(arr[i]%2===0) countEven++;
    else countOdd++;
}
console.log(`number of odd numbers ${countOdd} and count of even number ${countEven}`);
