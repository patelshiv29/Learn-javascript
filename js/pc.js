function sumbit() {
    event.preventDefault()
    const pro = parseInt(document.querySelector('input[name="pro"]:checked').value);
    const ram = parseInt(document.querySelector('input[name="ram"]:checked').value);
    const mem = parseInt(document.querySelector('input[name="mem"]:checked').value);
    const card = parseInt(document.querySelector('input[name="card"]:checked').value);
    console.log(pro, ram, mem, card);

    if (pro === 5000) {
        console.log("student pc");

    } else if (pro === 7000) {
        if (ram == 3000) {
            console.log("student pc");
        }else{
            console.log("professional pc");
            
        }
    } 



}
