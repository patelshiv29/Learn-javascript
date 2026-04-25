// function mouse(){
//     console.log("mouse");
    
// }
// function key() {
//     console.log("key");
    
    
// }

// function focusEvent() {
//     console.log("focus");
    
// }
// function blura() {
//     console.log("blur", window.innerHeight ,window.innerWidth);
    
// }




    
// }
// function sumbit() {
//     console.log("ok");
    
    
// }

// window.onload = changea()

// window.onresize = blura()

function changea() {
     const car = document.querySelector("#car").value

     console.log(car);

     if(car == "volvo") {
      
        document.querySelector("body").style.backgroundColor = "red"
     }else if(car == "mercedes"){
         document.querySelector("body").style.backgroundColor = "black"
     }else if(car == "audi"){
         document.querySelector("body").style.backgroundColor = "green"
     }
     
    
    
}