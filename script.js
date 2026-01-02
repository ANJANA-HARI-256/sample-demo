/*console.log("hello world")
alert("good morning")
document.write("welcome to js")*/

const pi=3.14
console.log(typeof(pi))
console.log(pi)

//pi=3.1412--error
var myName  
myName="ANJANA" 
let profession = "student"
console.log(myName)
console.log(profession)
//let profession -- error shown


console.log(20/5)
console.log(20%5)
console.log(2**5)//exponent


let a = 2
a+=3//a=a+3
console.log(a)
let b=10
b*=5
console.log(b)

let flag1=true
let flag2=false
console.log(flag1 || flag2)//or
console.log(flag1 && flag2)//and
console.log(!flag1)//not
console.log(flag1 == flag2)
let c=10
let d="10"
//comaprison operators
console.log(c ==d)//value comparison
console.log(c===d)//value and type comarison
console.log(c >=d)
console.log(flag1 != flag2) || (2==3) 


//conditional statements

let x= 10
let y=20
if(x>y){
   console.log(`${x} is greater than ${y}`)
}
else if(x <y){
     console.log(`${x} is lesser than ${y}`)
}
else{
     console.log(`${x} is equal than ${y}`)
}

let time=new Date().getHours()
if(time<12){
    console.log("good morning")
}
else if(time>=12 && time<=18){
    console.log("good afternoon")
}
else{
    console.log("good evening")
}

//loops

let sum=0
for(let i=0;i<=10;i++)
{
    if(i%2==0)
    {
        sum+=i
    }
}
console.log(sum)

//objects
let stu = {
    name:"hari",
    age:22,
 hobby:"drawing"
}
console.log(stu)
//arrays

let sea =['winter','summer','autumn','spring']
console.log(sea)
console.log(sea.length)
console.log(sea[1])//first element
for(i=0;i<=sea.length;i++)
{
    console.log(sea[i])
}

//functions

function sum1(n){
    let sum1=0
for(let i=0;i<=n;i++)
{
    if(i%2==0)
    {
        sum1+=i
    }
}
//console.log(sum1)//correct
return sum1
}
let n=10
const op=sum1(n)
//sum1(n)//sum1(10) correct
console.log(op)

//to check a person is eligible to vote

function eligiblity(m)
{
    if(m>=18){
      return "eligible"
    }
    else {
    return "not eligible"
    }
}
let m=30//eligiblity(90)
const out=eligiblity(m)
console.log(out)

//an array of objects

const employees = [
    {name:"anjana",age:21 },
    {name:"ahana",age:26},
    {name:"ashahari",age:56}
]
//for each operator
const display=(val)=>{
    console.log(val.name)
}//doubt
employees.forEach(display)


/*function display(val){
    console.log(val.name)correct
}*/

//problem display an array with array element+5
let numbers=[10,20,30,40,50]
numbers.forEach(display1)
function display1(val1)
{
    console.log(val1+5)
}

//arrow functions

// function add(a,b){
//     return a+b
// }
const add=(a,b)=> a+b//no {} because only one statement
console.log(add(5,10))
//console.log(add)

//sum of even nos using arrow function
let sum2=(n)=>{
    let sum1=0
for(let i=0;i<=n;i++)
{
    if(i%2==0)
    {
        sum1+=i
    }
}
//console.log(sum1)//correct
return sum1

}
console.log(sum2(10))
/*const display=(val)=>{
    console.log(val.name)
}*/

  // document.getElementById("demo").innerHTML = "HELLO WORLD";   
   const r=document.getElementsByClassName("intro");

document.getElementById("demo").innerHTML ="The first paragraph (index 0) with class r is " + r[0].innerHTML;


const output=document.querySelector("#output")
output.textcontent="hello rit"


function displayDate(){
    document.getElementById("demo").innerHTML=Date()//replace demo content with time
}