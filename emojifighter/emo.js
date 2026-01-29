





let fighters = ["💀","🦐","🦒","👾","🫎","🐩","🐍"]
let stageEl=document.getElementById("stage")
let fightbutton=document.getElementById("fightbutton")
fightbutton.addEventListener("click",function(){




let player1 = fighters[Math.floor(Math.random() * fighters.length)]
let player2 = fighters[Math.floor(Math.random() * fighters.length)]
stageEl.textContent(player1 + " vs " + player2)
})