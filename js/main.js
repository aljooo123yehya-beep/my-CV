let myNumbersYears=document.querySelector(".body .years");
let myNumbersProjects=document.querySelector(".body .project");
let myNumbersHappys=document.querySelector(".body .happy");
function numberincrease(){
    let myNambersyear=setInterval(()=>{
        if(myNumbersYears.innerHTML==="0"){
            clearInterval(myNambersyear)
            myNumbersYears.innerHTML=+myNumbersYears.innerHTML+1
        }
    },100)
    let myNamberProject=setInterval(() => {
        myNumbersProjects.innerHTML=+myNumbersProjects.innerHTML+1
        if(myNumbersProjects.innerHTML==="10"){
            clearInterval(myNamberProject)
        }
    }, 100);
    let myNumbersHappy=setInterval(()=>{
        if(myNumbersHappys.innerHTML==="0"){
            clearInterval(myNumbersHappy)
            myNumbersHappys.innerHTML=+myNumbersHappys.innerHTML+1
        }
    },100)
}
numberincrease()
