let myNumbersYears=document.querySelector(".body .years");
let myNumbersProjects=document.querySelector(".body .project");
let myNumbersHappys=document.querySelector(".body .happy");
function numberincrease(){
    let myNambersyear=setInterval(()=>{
        myNumbersYears.innerHTML=+myNumbersYears.innerHTML+1
        if(myNumbersYears.innerHTML==="1"){
            clearInterval(myNambersyear)
        }
    },100)
    let myNamberProject=setInterval(() => {
        myNumbersProjects.innerHTML=+myNumbersProjects.innerHTML+1
        if(myNumbersProjects.innerHTML==="10"){
            clearInterval(myNamberProject)
        }
    }, 100);
    let myNumbersHappy=setInterval(()=>{
        myNumbersHappys.innerHTML=+myNumbersHappys.innerHTML+1
        if(myNumbersHappys.innerHTML==="10"){
            clearInterval(myNumbersHappy)
        }
    },100)
}
numberincrease()
