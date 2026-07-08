const str = "JavaScript";
const str2 = "Hello world"

const order = "Order123Amount456";

console.log(str.at(0));
console.log(str.charCodeAt(3));
console.log(str.codePointAt(2));
console.log(str.at((str.length)/2));
console.log(str.lastIndexOf("a"));
console.log(str.startsWith("J"));
console.log(str.indexOf("a"));
console.log(str.match("a"));
console.log(str2.match(/world/));


console.log(str.match(/[aeiou]/g));
console.log(order.match(/\d+/g));
console.log(str.padStart(30,'0'));
console.log(str.toUpperCase());
console.log(str.toLocaleLowerCase());
console.log(str.toLowerCase());
console.log(str.normalize());
console.log(str.toWellFormed());

const mobile = "9876543210";
let masked = '*'.repeat(mobile.length-4)+mobile.slice(-4);
console.log(masked);
console.log(mobile.split(''));
console.log(mobile.split('').reverse().join(''));

//palindrome string
const m = 'madam';
if (m === m.split('').reverse().join('')){
    console.log('its a palindrome string');
    
}else{
    console.log('not palindrome'); 
}

console.log(Date());











