let myCards=document.querySelector(".cards")
async function responseDate(){
    let myDateResponse=await fetch("../html/skills.json")
    let myDate=await myDateResponse.json()
    showDate(myDate)
}
function showDate (date){
    for(let i =0 ;i<date.length;i++){
        // card
        let myCardContinr=document.createElement("div");
        myCardContinr.className="card";
        myCards.appendChild(myCardContinr)
        // image div
        let myContinerImage=document.createElement("div");
        myContinerImage.className="image";
        myCardContinr.appendChild(myContinerImage)
        //img in myCardContinr
        let image=document.createElement("img")
        image.src=date[i]["image"]
        myContinerImage.appendChild(image)
        // span in myCardContinr
        let mySpanInImage=document.createElement("span");
        mySpanInImage.innerHTML=date[i]["name"]
        myContinerImage.appendChild(mySpanInImage);
        // my body-skills
        let myBodySkills=document.createElement("div")
        myBodySkills.className="body-card"
        myCardContinr.appendChild(myBodySkills);
        //skill
        for(let j=0;j<4;j++){
            let mySkill=document.createElement("div")
            mySkill.className="skill"
            myBodySkills.appendChild(mySkill)
            // name
            let name=document.createElement("div")
            name.className="name"
            mySkill.appendChild(name)
            // in name
            let mySpanNameSkill=document.createElement("span")
            mySpanNameSkill.className="name-skill"
            mySpanNameSkill.innerHTML=date[i][`skill${j}`]
            name.appendChild(mySpanNameSkill)
            //evaluation-number in name
            let mySpanEvalationSkill=document.createElement("span")
            mySpanEvalationSkill.className="evaluation-number";
            mySpanEvalationSkill.innerHTML=date[i][`evaluationSkiil${j}`]
            name.appendChild(mySpanEvalationSkill);
            //evaluation-value in skill
            let divTheEvaluationValue=document.createElement("div")
            divTheEvaluationValue.className="evaluation-value"
            mySkill.appendChild(divTheEvaluationValue)
            // span in divTheEvaluationValue
            let mySpanIndivTheEvaluationValue=document.createElement("span")
            mySpanIndivTheEvaluationValue.style.width=date[i][`evaluationSkiil${j}`]
            divTheEvaluationValue.appendChild(mySpanIndivTheEvaluationValue)
        }
    }
}
responseDate()