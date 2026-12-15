console.log("Hello, World!");
document.write("<h1>Welcome to My Website</h1>");
// window.alert("This is an alert message!");

//let and var
let x=10, y=20;
let sum=x+y;
document.write("<p>The sum of " + x + " and " + y + " is: " + sum + "</p>");

var a=10, b=15;
var product=a*b;
document.write("<p>The product of " + a + " and " + b + " is: " + product + "</p>");

if(x>5){
    let x=50; //local block scope variable
    document.write("<p>Inside if block, x is: " + x + "</p>");
}

document.write("<p>Outside if block, x is: " + x + "</p>");

for(let i=0; i<5; i++){
    document.write("<p>Loop iteration: " + i + "</p>");
}

i=5;
while(i>0){
    document.write("<p>While loop iteration: " + i + "</p>");
    i--;
}

j=1;
do{
    document.write("<p>Do-While loop iteration: " + j + "</p>");
    j++;    
}while(j<=5);


let n=1;
for(let i=1; i<=5; i++){
    for(let j=1; j<=5; j++){
        if(n%2==0){
            document.write("<div class='box-even'>" + n + "</div>");
        }
        else{
            document.write("<div class='box-odd'>" + n + "</div>");
        }
        n++;
    }
    document.write("<br>");
}

