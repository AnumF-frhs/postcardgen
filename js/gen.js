var dropDown = document.getElementById("states");
console.log(dropDown);

var postCard = document.getElementById("postcard");
console.log(postCard);

var greetingText = document.getElementById("greeting");
var stateHead = document.getElementById("state-heading");
console.log(stateHead);

dropDown.addEventListener("change", myFunction);
function myFunction(){
    greetingText.innerHTML = "Greetings from..."
    postCard.style.backgroundImage = 'url(img/' + states.value + '@2x.jpg';
    stateHead.innerHTML = states.options[states.selectedIndex].text;
    
}