//date

// const d =new Date("2026-03-14 10:23:20");

// const d = new Date();
// d.setDate(d.getDate()+7)

// d.setMonth(d.getMonth()+1)

// d.setFullYear(d.getFullYear()+1)

// d.setHours(d.getHours()+5)
// console.log(d);

// console.log(d.getDate());

// console.log(d.getMonth()+1);

// console.log(d.getDay());

// console.log(d.getFullYear());

// console.log((d.getMinutes()));

// console.log(d.toLocaleDateString());

// console.log(d.toLocaleTimeString());

// console.log(d.getUTCHours());

// console.log(d.getUTCMinutes());


// maths

//console.log(Math.PI, Math.E,Math.log10(20));

// console.log(Math.abs(-9));

// console.log(Math.asin(1));

// console.log(Math.round(8.5));

// console.log(Math.ceil(8.1));

// console.log(Math.floor(8.9));

// console.log(Math.min(3,5,9,6));

// console.log(Math.max(3,5,9,6));

// console.log(Math.pow(5,2));

// console.log(Math.random());


// console.log(Math.random()*1000);

// number

// console.log(isNaN(10));


// console.log(isNaN('10'));

// console.log(isNaN("a"));

// console.log(parseFloat('8.55'));

// console.log(parseInt('7.6'));

// console.log(Number.isInteger(8))

const n1= Math.floor(Math.random()*10)

const n2= Math.floor(Math.random()*10)

document.querySelector("#n1").innerHTML = n1
document.querySelector("#n2").innerHTML = n2

function sumbit() {
    const ans = document.getElementById("ans").value
    
if(n1+n2 == ans){
    alert("correct")
}else{
    alert("not correct")
    

}
}






