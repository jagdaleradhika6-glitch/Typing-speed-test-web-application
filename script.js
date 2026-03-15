const quotes = [
"The quick brown fox jumps over the lazy dog",
"Practice makes progress keep typing",
"Typing fast is good but accuracy is better"
]

const quoteElement = document.getElementById("quote")
const input = document.getElementById("input")
const startBtn = document.getElementById("startBtn")

const wpmElement = document.getElementById("wpm")
const errorElement = document.getElementById("errors")
const accuracyElement = document.getElementById("accuracy")

let startTime
let errors = 0

function startTest(){

const randomQuote = quotes[Math.floor(Math.random()*quotes.length)]

quoteElement.innerText = randomQuote

input.value = ""

startTime = new Date()

errors = 0

}

input.addEventListener("input",()=>{

const quote = quoteElement.innerText
const typed = input.value

let correct = 0

for(let i=0;i<typed.length;i++){

if(typed[i] === quote[i]){
correct++
}else{
errors++
}

}

let accuracy = (correct/typed.length)*100

accuracyElement.innerText = accuracy.toFixed(2)+"%"

errorElement.innerText = errors

let time = (new Date() - startTime)/1000

let words = typed.length/5

let wpm = Math.round((words/time)*60)

wpmElement.innerText = wpm

})

startBtn.addEventListener("click",startTest)