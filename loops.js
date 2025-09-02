for (let i = 7; i <= 34; i++) {
    console.log(i);
}

let y=1
while(y>=100){
    console.log(y)
    y+=2
}

function displaymessage (){
    console.log("welcome to javascript")
}
function calculateArea(radius) {
    let pi=3.14
    return pi* (radius ** 2);
}
let result = calculateArea(7);
console.log(result)

function averangevalue(a, b, c) {
    return (a + b + c) / 3;
}
let answer = averangevalue(12, 2, 4);
console.log(answer)