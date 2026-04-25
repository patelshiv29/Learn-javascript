let alltodo = [];

let update=false
const handleEdit = (i) => {
    console.log(i,alltodo[i]);
    document.querySelector("input[name='todo']").value=alltodo[i]
    update=i
}

    const display = () => {
        let print = `
    `;
        alltodo.map((v, i) => {
            print = print + `
 <ul>
    <li>${v}<button onclick=handleEdit(${i})>E</button><button onclick=handled(${i})>D</button> </li>
   </ul> 
    `;
        });
        document.getElementById("f1").innerHTML = print
    }
    const handled = (i) => {
        console.log("i", i);

        alltodo.splice(i, 1)
        console.log(alltodo);
        display();



    }
    const handleSumbit = () => {
        event.preventDefault();

        console.log(update);
         const todo = document.querySelector("input[name='todo']").value;
        
        if(update!==false){
            console.log("work");
            alltodo[update] = todo
            

        }else{  

        alltodo.push(todo)
        console.log(alltodo);}

     update=false
        display();
        document.querySelector("input[name='todo']").value=''
    }

    const todoref = document.getElementById("todoform")
    todoref.addEventListener("submit", handleSumbit)