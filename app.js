var score = document.getElementById("score")
var humster = document.getElementById("humster")
var energy = document.getElementById("energy")

function addCounter () {
    var coin = Number(score.textContent)
    coin = coin + 5
    score.textContent = coin
    updateCounterColor ()
}

humster.addEventListener("click", addCounter)

function minusCounter () {
    var coin = Number(energy.textContent)
    coin = coin - 5
    energy.textContent = coin
    updateCounterColor ()
}

humster.addEventListener("click", minusCounter)

function updateCounterColor () { 
    var coinValue = Number(score.textContent)
    if(coinValue < 50) {
        humster.style.backgroundColor = "#00008b"
        humster.style.border = "6px solid blue"
    } else if (coinValue <= 100) {
        humster.style.backgroundColor = "#00AB00"
        humster.style.border = "6px solid #005E00"
    } else {
        humster.style.backgroundColor = "#FF5555"
        humster.style.border = "6px solid #FF0000";
    }
}
