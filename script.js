const proxyUrl = "https://proxy-key-j0lz.onrender.com/chat";

const questionBox = document.getElementById("question");
const askButton = document.getElementById("ask-btn");
const statusText = document.getElementById("status");
const answer = document.getElementById("answer");

async function askTruck () {
    if (questionBox.value.trim()===""){
        statusText.textContent="Type a question first.";
        return;
    }

    answer.textContent= "";
    statusText.textContent="Thinking...."

    try{
    const response = await fetch (proxyUrl, {
        method:"POST",
        headers: {"Content-Type": "application/json"},
        body:JSON.stringify({message: questionBox.value})
    });
    
    const data = await response.json();

    if (!response.ok){
        statusText.textContent=data.error;
        return;
    }

    console.log(data);
    answer.textContent= data.reply;
    } catch (error){
        statusText.textContent="Cant reach the proxy. Try again in a minute";
    }
   
}

askButton.addEventListener("click", askTruck);