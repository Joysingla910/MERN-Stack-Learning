// let types = {name:"joy" , name: "singla"};
// console.log(types);

// let teaflavors = [ " black tea " , "oolong tea " , " orange tea"]
// const fav = teaflavors[0];
// console.log(fav)

// let menu = ["black" , " oranhge" , "pink" , " jof"]
// const menulen = menu.length;
// console.log(menulen);

// let sum = 0;
// let i = 0 ;
// while(i <= 5){
//     sum = sum + i;
//     i++
// }
// console.log(sum)


// let countdown = [];
// let i = 5;
// while(i >0 ){
//     countdown.push(i);
//     i--;
// }
// console.log(countdown);

// let total = 0;
// let k = 1;
// do {
//     total = total + k;
//     k++;
// } while (k <=  3);
// console.log(total);


// let cities = ["paris" , " tokyo" , "london" , "newyork"];
// let citylist = [];
// for(let l = 0 ; l < cities.length ; l ++){
//     citylist.push(cities[l]);
// }
// console.log(citylist);

// let array = ["green tea" , "black tea" , "chai" , "oolong tea"];
// let selectedarray = [];
// for(let l = 0 ; l < array.length ; l++){
//     if(array[l] === "chai"){
//         break;
//     }
//     selectedarray.push(array[l]);

// }
// console.log(selectedarray);

// let cities = ["london" , "new york" , "paris" , "berlin"];
// let visitedcities = [];
// for(let i = 0 ; i < cities.length ; i++){
//     if(cities[i] === "paris"){
//         continue;
//     }
//     visitedcities.push(cities[i]);
// }
// console.log(visitedcities);

// let citiespopulation = {
//     "london" : 890000,
//     "new york" : 670000,
//     "paris" : 340000,
//     "berlin" : 810000
// };
// let CityNewPopulations = [];
// for (const city in citiespopulation) {
//     if(city === "berlin"){
//         break;
//     }
//     CityNewPopulations[city] = citiespopulation[city];
// }
// console.log(CityNewPopulations);

// function makeTea(typeOfTea){
//     return `making ${typeOfTea}`
//     console.log()
// }

// function greet(name){
//     console.log(`hello ${name}`);
//     console.log("hello" + " " + name)
// }
// greet("joy");


// function add(a,b){
//     console.log(a+b)
// }
// add(10,22);


// const greet = (name) => {
//     console.log("hello" + name);
// } 
// greet("joy");


// let arr = ["hello" , 2 , 45 , "singla" , "joy"]
// function filter(arr){
//     return arr.filter(item => typeof item === "number")
// }
// console.log(filter(arr));



// RESTARTING JAVASCRIPT


// let gameName = "spidermen";
// gameName = "batman";
// console.log(gameName);

// const name = "joy singla";
// const name1 = "joys singla";
// console.log(name1);

// const assignment can not be done once created cannot be changed

// let addition = 44+5;
// let add = 33 ;
// let total = addition + add;
// console.log(total);

// let joy = 102;
// joy++;
// console.log(joy);

// let num1 = 3;
// let num2 = 3;
// let num3 = 2;
// console.log(num1 != num3);

// let isloggedin = true;
// let paid = false;
// console.log(isloggedin || paid);
// console.log(isloggedin && paid);

//primitive = string , boolean , number , undefined , symbol
// non primitive = array , function , objects

// let balance = 120;
// console.log(balance.valueOf(balance));
// console.log(typeof balance);

// let firstname = null;
// console.log(firstname);

// let lastname = undefined;
// console.log(lastname );

// let name  = "joy singla";
// let age = 23;
// console.log(`hello ${name}! your age is ${age}`);

// console.log(`hello`);

// console.log(`value is ${2+2}`);

// let obj = {};
// console.log(typeof obj);

// const username = {
//     name : "joy singla" ,
//     password : "joy@123"
// };

// console.log(`hello ${username.name} your password is ${username.password}`);

// username.name = "sabrina singla";
// username.lastname = "singla";
// console.log(username);
// console.log(typeof username);

// username = {
    //     name : "sabrina",
    //     password : "joy#12345678"
    // };
// let int = 2;
// int = 5 ;
// console.log(int);

// let date = new Date();
// console.log(date);

// let names = ["joy" , "sam" , "robin" , "alice"];
// names[1] = "sabrina";
// console.log(names[2] == "robin");
// // console.log(names);

// console.log(true + 2);

// console.log(Number(false));

// let bab = "2abc";
// console.log(typeof Number(bab));

// console.log(Number(undefined));
// console.log(Number(null));

// let num1 = 9;
// let num2 = 8;
// if (num1 > num2){
//     console.log("num1 is greater " , num1);
// }
// else{
//     console.log("num2 is greater" , num2);
// }

// let age = 100;
// for(let i = 0 ; i < age ; i++){
//     if(i%2 == 0){
//         console.log(i);
//     }
//     else{
//         console.log("not divisible" , i);
//     }
// }

// let name = ["jpy", "koyk"];
// console.log(typeof name);

// let items = ["fkv" , "bv" , "neqnd"];
// // console.log(items.length);
// if(items.length == 0){
//     console.log("items is empty" , items.lenght);
// }
// else{
//     console.log("items is not empty " , items.length);
// }

// let name = ["joy" , "sam" , "bob" , "keith"];
// let access = name[0];
// console.log(name[0]);
// console.log(access);
// console.log(access[0]);

// let name = ["joy" , "sam" , "bob" , "keith"];
// // name[2] = "sonal singla";
// console.log(name);

// let name = ["joy" , "sam" , "bob" , "keith"];
// name.unshift("jyoti singla 123");
// name.push("jyoti singla 123");
// name[4] = "jyoti singla"
// console.log(name);

// let name = ["joy" , "sam" , "bob" , "keith"];
// //name.pop(name);
// //name.unshift("hey");
// name.pop(name[2]);
// console.log(name);

// let name = ["joy" , "sam" , "bob" , "keith"];
// let softcopy = name;
// console.log(softcopy);
// name.pop();
// console.log(softcopy);
// console.log(name);

// let name = ["joy" , "sam" , "bob" , "keith"];
// name.shift();
// let hardcopy = [...name];
// name.pop();
// console.log(name);
// console.log(hardcopy);

// let name = ["joy" , "sam" , "bob" , "keith"];
// name.splice(1,2);
// console.log(name);

//{ splice , shift , unshift , pop , push , ...  }

// let name = ["joy" , "sam" , "bob" , "keith"];
// let age = [23,12,3,45];
// //let mergeboth = name + age;
// //let mergeboth = [name , age];
// //let mergeboth = name.concat(age);
// console.log(mergeboth);

// let name = ["joy" , "sam" , "bob" , "keith"];
// let namelength = name.length;
// console.log(namelength);

// let name = ["joy" , "sam" , "bob" , "keith"];
// let con = name.includes('bb');
// console.log(con);

// let name = ["joy" , "sam" , "bob" , "keith"];
// let conf = name.shift();
// console.log(name);

// let name = ["joy" , "sam" , "bob" , "keith"];
// let conf = name.unshift("sab");
// console.log(name);

// let sum = 0;
// let i = 1;
// while(i <= 5){
//     sum = sum + i;
//     i++;
// }
// console.log(sum);

// let sum = 0;
// let i = 5 ;
// while(i >= 0 ){
//     sum = sum + i ;
//     i--;
// }
// console.log(sum);

// let arr = [];
// let i = 1;
// while(i <= 5){
//     arr.push(i);
//     i++;
// }
// console.log(arr);

// let total = 0;
// let i = 1;
// do {
//     total += i;
//     i++;
// } while (i <= 3);
// console.log(total);

// let arr = [2,4,6];
// let mult = [];
// for(let i = 0 ; i < arr.length ; i++){
//     mult.push(arr[i]*2);
// }
// console.log(mult);

// let name = ["sam" , "bob" , "kane" , "ram"];
// let list = [];
// for(let i = 0 ; i < name.length ; i++){
//     list.push(name[i]); 
// }
// console.log(list);

// let name = ["sam" , "bob" , "kane" , "ram"];
// let empty = [];
// for(let i = 0 ; i < name.length ; i++){
//     empty.push(name[i]);
// }
// console.log(empty);


// let num = [1,2,3,4,5];
// let smallnumber = [];
// for (const i of num) {
//     if(i == 4){
//         break;
//     }
//     smallnumber.push(i);
// }
// console.log(smallnumber);


// let num = [1,2,3,4,5];
// let smallnumber = [];
// for (const i of num) {
//     if(i == 4){
//         continue;
//     }
//     smallnumber.push(i);
// }


// function school(name){
//     console.log(`hello i study in ${name}`);
// }
// let myedu  = school("infant jesus");


// function grandfather(nameofgrandfather){
//     function father(nameoffather){
//         return `father is jyoti singla`;
//     }
//     return father()
// }
// let son = grandfather("bhim  sain");
// console.log(son);


// const grandfather = (weight , age) => {
//     return weight * age
// }
// let totalcost = grandfather(72,35);
// console.log(` total cost is ${totalcost}`);

// function person(weight , age){
//     return weight * age;
// }
// let  totalcost = person(23,24);
// console.log(totalcost);


// const winter = (month) => {
//     return `october to february`
// }
// let season = winter("january");
// console.log(season);

// function createamaker(){
//     return function(maketea){
//         return `making ${maketea}`;
//     }
// }
// let joy = createamaker("green")
// console.log(joy("green tea"));


// let name = {joy : 12};
// console.log(name.__proto__);


// let computer = {cpu: 12};
// let lenovo = {screen: "HD"};
// let tomHardware = {}
// console.log(computer.__proto__);


// let computer = {cpu: 12};
// let lenovo = {
//     screen: "HD"
//     //__proto__: computer
// };
// let tomHardware = {}
// console.log(lenovo.__proto__);


// let generalcar = {tyres: 4};
// let tesla = {
//     driver: "AI",
//     __proto__:generalcar
// }
// Object.setPrototypeOf(tesla , generalcar)
// console.log(`tesla` , tesla )
// console.log(`tesla` , generalcar )
// // console.log(tesla.__proto__)

// const object1 = {};
// object1.property1 = 42;
// console.log(object1.hasOwnProperty('property1'));


// const company = (employee) => {
//     return `joy singla is manager ${employee} is employee`;
// }
// console.log(company("mukesh"));


// let car = {
//     make: "toyota",
//     model: "camry",
//     year: 2020,

//     start: function(){
//         return `${this.make} car got started in ${this.year}`;
//     },
// };
// console.log(car.start());


// let factory = {
//     puma: "shoes",
//     apple: "iphones",
//     company: function(){
//         return `puma makes nice running ${this.puma} and ${this.apple} makes expensive gadgets` 
//     }
// }
// console.log(factory.company());

// factory ek object hai jiske andar kuj properties ha unme se ek property function bni hui hai jo kuj return krti hai
// this keyword us particular object ko refer krta ha jiske through vo call kiya gya hai 
// company ek function hai jo object ke andar bna ha to usko hum method bolte hai 


// function Person(name , age){
//     this.name = name;
//     this.age = age;
// }
// let john = new Person("john" , 20);
// console.log(john.age);

// function Animal(type){
//     this.type = type;
// }
// Animal.prototype.speak = function(){
//     return `${this.type} makes a sound`;
// }
// Array.prototype.hitesh = function(){
//     return `custom method ${this}`
// }

// let myArray = [1,2,3];
// console.log(myArray.hitesh());
// let myNewArray = [1,2,3];
// console.log(myArray.hitesh());


// class vehicle{
//     constructor(make , model){
//         this.make = make;
//         this.model = model;
//     }

//     start(){
//         return `${this.model} is a car from ${this.make}`;
//     }
// }
// class Car extends vehicle{
//     drive(){
//         return `${this.make} : this is inheritence`;
//     }
// }

// let myCar = new Car("toyota" , "corolla");
// console.log(myCar.start());
// console.log(myCar.drive());



// abstraction

// class coffemachine{
//     start(){
//         // call db
//         // filter vlaue
//         return `stat the machine...`;
//     }
//     brewCoffee(){
//         return `brewing coffee`;
//     }
//     pressStartButton(){
//         this.start();
//         this.brewCoffee();
//     }
// }
// let mymachine = new coffemachine()
// console.log(mymachine.start());
// console.log(mymachine.brewCoffee());


// polymorphism

// class Bird{
//     fly(){
//         return `flying...`
//     }
// }
// class Penguin extends Bird{
//     fly(){
//         return `i cant fly...`
//     }
// }
// let bird = new Bird();
// let penguin = new Penguin();
// console.log(bird.fly());
// console.log(penguin.fly());

// class Employee{
//     #salary
//     constructor(salary , name){
//         this.#salary = salary;
//         this.name = name;
//     }
//     getSalary(){
//         return this.#salary;
//     }
// }

// let emp = new Employee(30000 , "joy");
// console.log(emp.getSalary());










































































































































































































































