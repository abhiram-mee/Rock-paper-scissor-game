
// let mode = "dark";
// let color;
// if(mode==="dark");{
//     color ="black"
// }
// if (mode ==="light");{
//     color ="white";
// }
// console.log("color =" ,color);
 
// let mode="blue"    //esle if pgm 
// let color;
// if (mode==="dark"){
//     color="black";
// }
// else if (mode ==="blue"){
//     color="blue";
// }
// else if (mode==="pink"){
//     color="pink";
// }
// else {
//     color="white";
// }
// console.log(color);

//condititonal stmnt
// let age =16;
// let result = age>18 ? "adult":"not adult";
// console.log(result)


// let num = prompt("enter a number:");
// if (num%5==0){
//     console.log("number is a multiple of 5");
// }
// else{
//     console.log("number is not multiple of 5");
// }


// grade problem with else if

// let score = 75;
// let grade;
// if(score>=90 && score<=100){
//     grade ="A";
// }
// else if(score>=80 && score<90){
//     grade ="B";
// }
// else if (score>=70 && score<80){
//     grade = "c";
// }

// console.log("the grade   and mark occured by students are:", grade);

// calculate sum 1 to 5

// let sum = 0;
// for(i=1;i<=5;i++){
//     sum=sum+i;
//     console.log("sum= ", sum);
// }
    
//   while loop

// let i =1
// while(i<=5){
//     console.log("i= " , i);
//     i++;
// }

// print all even numbbers  from 0 to 100
// for(num=0;num<=100;num++){
// if (num%2==0){
//     console.log("num = ",num);
// }

// }


// making game to make user to guess a random number it repats the the right number 25 gets ryt


// let gamenum=25;
// let usernum = prompt("guess the the right number");
// while(usernum!=gamenum){
//  usernum=prompt("enter number was wrong");
// }
// console.log("congratualation");

// making a string exercise

// let fullname=prompt("enter ur full name without space");
// username= "@"+ fullname+fullname.length;
// console.log(username);


// array  average of sum
// let marks = [85,97,44,37,76,60];
// let sum=0;
// for(let val of marks){
//     sum=sum+val;
    
// }
// let average= sum / marks.length;
// console.log(average)

// let items= [200,150,300,500,400] ;
// let i=0;
// for(let val of items){
//  console.log('the index value ${i} = ${val}'); 
//  let offer = val/10;
//  items[i]=items[i]-offer;
//  console.log("the offered value is ${items[i]}");
//   i++;
// }
                    //   another for loop method of same pgm
// let items= [200,150,300,500,400] ;
// for(i=0;i<=5;i++){
//     let offer = items[i]/10;
//     items[i]-=offer;
// }
// console.log(items)  ;                
 
// push
// let fooditems=["apple","potato","tomato","chips"];
// // fooditems.push("lays","biscuits");
//  let deleteditem  = fooditems.pop();
// console.log(fooditems);
// console.log("deleted", deleteditem);

// splice()  used to  add and  delete

// let arr= [1,2,3,4,5,6,7];
//  arr.splice(1,3,101,202);


// let companies=['bloomerge','microsoft','ubber','google','ibm','netflix'];
// companies.splice(2,0,"ola");  adding ols in placce of ubber
// companies.shift();           deleteting fist element 
// companies.push('amazon');     adding and  element inn last 


// function sum of 2 number

// function sum(x,y){
//     console.log(x+y);
    
// }

// function countvowels(str){
//     let count = 0;
//     for(const char of str){
//         if (char==='a'||char==='e'||char==='i'||char==='o'||char==='u'){
//             count++;
//         }
//        return count;
//     }

// }
// console.log(count);

// foreach
 
// num =[1,5,4,3,2,6,4];
// num.forEach(num => {
//     console.log(num*num);
// });
    
// let marks=[30,40,96,65,89,97,92,91];
// let toppers= marks.filter((val) =>{
//     return val>90;
// })
// console.log(toppers) ;


// let n = prompt("enter a number :");
// let arr = [];
// for(i=0;i<=n;i++){
//     arr[i-1]=i;
//     console.log(arr);
//     let sum = arr.reduce((res,curr) =>{
//         return res + curr;
//     })
// }
// console.log(sum);
// alert("hey");
// prompt("click okey to enter")



// let h1 = document.querySelector("h1");
// console.dir(h1.innerText);
// h1.innerText=h1.innerText+" with me ";

// let btn = document.createElement('button');
// btn.innerText="click me ";
// console.log(btn);
// let p = document.querySelector('p');
// p.append("btn");
// let newheading = document.createElement("h1");
// newheading.innerText=<i> hi nyz to meet u </i>;
// document.querySelector("body").prepend(newheading);
// let newbtn=document.createElement("button");
// newbtn.innerText="click me ";

// newbtn.style.color= "white";
// newbtn.style.background="red";

// document.querySelector("body").prepend(newbtn);


// let para =document.querySelector('p');
// let btn1 = document.querySelector('#btn');

// btn1.onclick = () => {
//     console.log('button was clicked');
//     let a = 25;
//     a++;
//     console.log('a');
// };

// let div = document.querySelector('div');
// div.onmouseover = () => {
//       console.log('enter into box');

// };
// let btn.addEventListener=("click",  ()=>{
//     console.log("button was clicked");
// });
// let modbtn= document.querySelector('#mode');
// let body = document.querySelector('body');
// let currmod="light";
// modbtn=addEventListener("click", ()=> {

//     if(currmod ==="light"){
//         currmod="dark";
//         document.querySelector('body').classList.add('dark');
//         body.classList.remove('light');
//     }
//     else{
//         currmod= "light";
//         document.querySelector('body').classList.add('light');
//         body.classList.remove('dark');
//     }
//     console.log(currmod);
// });
// let div = document.querySelector('#mod');
// let color = "light";
// div=addEventListener("mouseover",() =>
// {
//   if(color==="light"){
//     color="dark";
//   } 
// else{
//     color="light";
// }

// });
// console.log(color);
let userscore = 0;
let computerscore = 0;
const choices = document.querySelectorAll(".choice");
const msg= document.querySelector("#msg");
const userscorepara = document.querySelector("#user_score");
const compscorepara = document.querySelector("#computer_score");
const gencompchoice =()=>{
     const options = ["rock","paper","scissor"];
     const randomidx = Math.floor(Math.random()*3);
     return options[randomidx];
};
const drawgame = ()=>{
    console.log('This is a draw');
    msg.innerText ="this was draw,play again"
    msg.style.backgroundColor="#081b31";
};
const showwinner= (userwin,userchoice,compchoice)=>{
    if(userwin){
        userscore++;
        userscorepara.innerText = userscore;
        console.log('you win');
        msg.innerText=`woow,you win your ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor="green";
    }else{
        computerscore++;
        compscorepara.innerText = computerscore;
        console.log('you lost');
        msg.innerText=`sorry  you lose ${compchoice} beats ${userchoice}`;
        msg.style.backgroundColor="red";

       } 
};
const playgame=(userchoice)=>{
    console.log('userchoice =',userchoice);
    const compchoice = gencompchoice();
    console.log("compchoice =",compchoice);
    if(userchoice === compchoice){
    drawgame();
}
 else{
    let userwin = true;
    if(userchoice==="rock"){
        userwin = compchoice === "paper" ? false:true;
    }
    else if(userchoice === "paper"){
        userwin = compchoice==="scissor" ? false : true;
    }
    else{
        userwin = compchoice ==="rock" ? false:true;
    }
    showwinner(userwin,userchoice,compchoice);
 }

};
  
choices.forEach((choice) => { 
    choice.addEventListener('click',()=>{
        const userchoice = choice.getAttribute("id");
        console.log('clicked succefully',userchoice);
        playgame(userchoice);
    });
    
});

