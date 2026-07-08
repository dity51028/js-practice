let array = new Array(1,2,3,4,5,6);
const array2 = Array("dipa","web","true");
const array3 = [1,true,"web"];
console.log(array);
console.log(array2);
console.log(array3);

let arrayLength = array.length;
let arr1 = new Array(arrayLength);
arr1 = [10,15,20,10,30,40];
console.log(arr1);

const obj = {};

obj.prop = ["leg","shoulder",undefined,"back",undefined,"biceps"];
console.log(obj);
console.log(Object.hasOwn(arr1,'5'));
arr1[30] = ["duts"]
console.log(arr1.length);
console.log(arr1);
console.log(arr1[10]);

for(let i = 0;i<arr1.length;i++){
    console.log(arr1[i]);
}

obj.prop.forEach((ex)=>console.log(ex));
arr1.forEach((num)=>console.log(num));
array = array.concat(array2);
console.log(array);
let list = array3.join('-')
console.log(list);
array.push('new')
console.log(array);
console.log(array.pop());
console.log(array.shift());
console.log(array.unshift());
console.log(array);
console.log(array.slice(2,5));
console.log(array.splice(1,2,"new1","new2"));
console.log(array);
console.log(array.lastIndexOf("new1"));

const obj1 = {
    property1 : 10,
    2 : 'number',
    'property' : 4,
};

console.log(obj1);
console.log(obj1[2]);
console.log(obj1['property1']);

function Car(make, model, year, owner){
    this.make = make;
    this.model = model;
    this.year = year;
    this.owner = owner;
}

const car1 = new Car('eagle','talson',1993,'rad');
const car2 = new Car('nisaaan','346x',1992,'ken');


console.log(car1);
console.log(
    car1.owner
);



















