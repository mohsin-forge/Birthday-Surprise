function startSurprise(){


document.getElementById("intro").style.display="none";


document.getElementById("surprise").style.display="block";


fireworks();

createHearts();


}





function secretSurprise(){


document.getElementById("secret")
.style.display="block";


createHearts();


fireworks();


}





function fireworks(){


for(let i=0;i<30;i++){


setTimeout(()=>{


let fire=document.createElement("div");


fire.innerHTML="✨";

fire.style.position="fixed";


fire.style.left=Math.random()*100+"vw";


fire.style.top=Math.random()*100+"vh";


fire.style.fontSize="35px";


document.body.appendChild(fire);



setTimeout(()=>{

fire.remove();

},1200);



},i*80);



}



}







function createHearts(){


setInterval(()=>{


let heart=document.createElement("div");


heart.className="heart";


heart.innerHTML="❤️";


heart.style.left = Math.random() * (window.innerWidth - 20) + "px";
fire.style.left = Math.random() * (window.innerWidth - 20) + "px";


heart.style.animationDuration=
3+Math.random()*4+"s";



document.body.appendChild(heart);



setTimeout(()=>{


heart.remove();


},7000);



},300);



}