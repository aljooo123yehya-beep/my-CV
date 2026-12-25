let cards=document.querySelector(".cards");
async function response(){
    let myDateJson=await fetch("../html/projects.json")
    let myDate=await myDateJson.json()
    ShowDate(myDate)
}
function ShowDate(date){
    for(let i=0;i<date.length;i++){
        //card-project
        let MyContinerCard=document.createElement("div");
        MyContinerCard.className="card-project";
        cards.appendChild(MyContinerCard)
        // image
        let myImageContiner=document.createElement("div");
        myImageContiner.className="image";
        MyContinerCard.appendChild(myImageContiner);
        //img
        let img=document.createElement("img");
        img.src=date[i]["image"]
        myImageContiner.appendChild(img)
        //description
        let myContinerDescription=document.createElement("div");
        myContinerDescription.className="description";
        MyContinerCard.appendChild(myContinerDescription)
        //h1
        let myNameProject=document.createElement("h1")
        myNameProject.innerHTML=date[i]["name"]
        myContinerDescription.appendChild(myNameProject)
        //p
        let myDescription=document.createElement("p")
        myDescription.innerHTML=date[i]["discription"]
        myContinerDescription.appendChild(myDescription)
        //skills
        let myContinerSkills=document.createElement("div")
        myContinerSkills.className="skills"
        MyContinerCard.appendChild(myContinerSkills)
        //skill
        for(let j =0 ;j<date[i]["skills"].length;j++){
            //span
            let myspanSkills=document.createElement("span")
            myspanSkills.innerHTML=date[i]["skills"][j]
            myContinerSkills.appendChild(myspanSkills)
        }
        //button
        let myButton=document.createElement("div")
        myButton.className="button"
        MyContinerCard.appendChild(myButton)
        //a
        let mylink=document.createElement("a")
        mylink.href=date[i]["link"]
        mylink.target="_blank"
        mylink.innerHTML=`<button>View Project <i class="fa-solid fa-arrow-right arrow"></i></button>`
        myButton.appendChild(mylink)
    }
}

response()
