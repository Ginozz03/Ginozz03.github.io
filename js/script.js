let number = 0

window.onload = () => {
    number = Math.floor(Math.random() * 4);
    setInterval(()=>{
        const randomTimeout = Math.floor(Math.random() * 1500)
        const el = document.getElementById("adv");
        if(window.getComputedStyle(el).display === "none") {
            setTimeout(generateAdv,randomTimeout)
        }
    },20000)
    return closeRandomDiv();
}

//Methods

const randomQuestionAnswerArray = ["Per 8 centesimi uni cooked fu cooked, letteralmente", "Sì, avevamo finito la fantasia, nel caso te lo stassi chiedendo.", "Che scelta banale...", "Ecco bravo, ora dì a tutti quanti a quale numero questa roba corrisponde"]
const velQuestionAnswerArray = ["Free measurement units", "A mamma mia che pesse lesso", "Per poco...", "Nice :)"]
const advTitle = ["MARSALABELLO","BAGNOPREST","ANALISI 1", "INGEGNERE MANCATO","FISICA","UNITY MASTER"];
const adv = ["Marsala in sconto a 3km da te","Problemi di stitichezza? Non preoccuparti! Da oggi c'è BAGNOPREST, andare in bagno sarà una fest!","Noia pazzesca? Voglia di metterti in gioco? Prova a ridare ANALISI 1! Non te ne pentirai!","Recentemente laureato in informatica ma in cuor tuo sapevi di dovere fare ingegneria? Compra subito il nostro corso! Si applicano termini e tristezze varie.","Stanco di programmare? Vieni a fare FISICA QUANTISTICA!","Cerchi un corso che ti insegni ad usare unity? Compra il corso di MIOCUGGINO!"]
const websites = ["https://www.google.com","https://www.microsoft.com/it-it/windows","https://sweatunipd.github.io/","https://sweatunipd.github.io/docs/pb/norme_di_progetto_ver2.0.0.pdf","https://caa.studenti.math.unipd.it/asoranzo/","https://github.com/ErPreco","https://ubuntu.com/download/desktop","https://www.google.com/search?q=how%20to%20install%20more%20ram","https://www.spotify.com/it/premium/#plans","https://www.youtube.com/watch?v=yKT_euhimTk&list=RDyKT_euhimTk&start_radio=1","https://static.wikitide.net/nonciclopediawiki/thumb/e/e6/Mocio_e_cane_Komondor.jpg/320px-Mocio_e_cane_Komondor.jpg","https://www.youtube.com/watch?v=jwbfNEpbvdM&list=RDjwbfNEpbvdM&start_radio=1","https://www.youtube.com/watch?v=A0sOwNnCMes&list=PLhEwqlL10MqMYYiR5NqMblyyQr1ss-b8q","https://www.math.unipd.it/~franz/"]

const randomQuestion = () => {
    document.getElementById("questSubm").disabled=true
    const window = document.getElementById("randomDiv");
    window.style.display="";

    const resultText = document.getElementById("resultText")
    const answerImg = document.getElementById("answerImg")
    const chosenAnswer = Number(document.querySelector('input[name="answerRandomQ"]:checked').value);
    if (chosenAnswer===number) {
        answerImg.src="../images/smiley-4836178_640.png"
        resultText.textContent="Btw risposta corretta. Numero: 69. A che stavi pensando, malandrino?"
    } else {
        answerImg.src="../images/smiley-4836210_640.png"
        resultText.textContent+="Btw risposta sbagliata, sembra sia ora di una penitenza meritata.";
    }

    document.getElementById("windowsText").textContent = randomQuestionAnswerArray[chosenAnswer];
    document.getElementById("windowTitle").textContent = "Esito"

    return false
}

const velQuestion = () => {
    document.getElementById("questVelSubm").disabled=true
    const window = document.getElementById("randomDiv");
    window.style.display="";

    const resultText = document.getElementById("resultText")
    const answerImg = document.getElementById("answerImg")
    const chosenAnswer = Number(document.querySelector('input[name="answerVelQ"]:checked').value);
    if (chosenAnswer===3) {
        answerImg.src="../images/smiley-4836178_640.png"
        resultText.textContent="Risposta corretta. Numero: 77"
    } else {
        answerImg.src="../images/smiley-4836210_640.png"
        resultText.textContent+="Risposta sbagliata, sembra sia ora di una penitenza meritata.";
    }

    document.getElementById("windowsText").textContent = velQuestionAnswerArray[chosenAnswer];
    document.getElementById("windowTitle").textContent = "Esito"

    return false
}

const goToItemNumber = () => {
    const item = Number(document.getElementById("goToInputField").value)-1
    const elements = document.getElementById("questionList").getElementsByTagName("li");
    if(item!==NaN && item>=0 && item <=18) {
        elements[item].scrollIntoView({ behavior: "smooth" });
    } else if (item==76) {
        window.location.href="solutions.html"
    }
}

const closeRandomDiv = () => {
    const window = document.getElementById("randomDiv");
    window.style.display="none";
    const resultText = document.getElementById("resultText")
    resultText.textContent=""
    document.getElementById("questSubm").disabled=false
    document.getElementById("questVelSubm").disabled=false
    return false;
}

const generateAdv = () => {
    const advNumber = Math.floor(Math.random() * adv.length);
    const window = document.getElementById("adv");
    window.style.display="block";
    const advText = document.getElementById("advText");
    const advT = document.getElementById("advTitle");
    advT.textContent=advTitle[advNumber];
    advText.textContent=adv[advNumber];
    document.getElementById("body").style.overflow="hidden"
    return false;
}

const closeAdv = () => {
    const windowAdv = document.getElementById("adv");
    const advText = document.getElementById("advText");
    advText.textContent="";
    const advTitle = document.getElementById("advTitle");
    advTitle.textContent="";
    windowAdv.style.display="none";
    document.getElementById("body").style.overflow="";
    const randomNumber = Math.floor(Math.random() * 5)
    console.log(randomNumber)
    if(randomNumber==1) {
        window.location.replace(websites[Math.floor(Math.random() * websites.length)])
    }
    return false;
}