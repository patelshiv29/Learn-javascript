    let arr = [];

function sumbit() {
    event.preventDefault()

    const name = document.querySelector('input[ name="name"]').value;
    console.log(name);




    if (name ==0) {

        document.getElementById("s1").innerHTML = "please enter name";
       
    } else {
        document.getElementById("s1").innerHTML = "";
    }
     arr.push(name)
    // let print=`
    //  <table border="1">
    //  <tr>
    //     <th>name</th>
    //     </tr>

    // `;
    // arr.map((v)=>{
    //     print=print+`
    // <tr>
    // <td>${v}</td>
    // <tr>
    // `;
    // });

let print=`

    `;
    arr.map((v)=>{
    print=print+`
 <ul>
    <li>${v}</li>
   </ul> 
    `;
    });
    
    
//    print=print+' </table>'

   document.getElementById("s2").innerHTML=print

    

   
    console.log(arr);

}