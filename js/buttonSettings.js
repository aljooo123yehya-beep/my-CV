let theButton=document.querySelector(".button-main")
let mySetting=document.querySelector(".continerOfSetting")
let exit=document.querySelector(".exit")
let Poppins=document.querySelector(".Poppins")
let PlayfairDisplay=document.querySelector(".Playfair-Display")
let SpaceGrotesk=document.querySelector(".Space-Grotesk")
let body=document.body
body.className=localStorage.getItem("font")
theButton.addEventListener("click",showSetting)
exit.addEventListener("click",removeSetting)
function removeSetting(){
    mySetting.style.display="none"
}
function showSetting(){
    mySetting.style.display="block"
}
Poppins.addEventListener("click",()=>{
    body.className="Poppins"
    localStorage.clear()
    localStorage.setItem("font","Poppins");
})
PlayfairDisplay.addEventListener("click",()=>{
    body.className="Playfair-Display"
    localStorage.clear()
    localStorage.setItem("font","Playfair-Display")
})
SpaceGrotesk.addEventListener("click",()=>{
    body.className="Space-Grotesk"
    localStorage.clear()
    localStorage.setItem("font","Space-Grotesk")
})

