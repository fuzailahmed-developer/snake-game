const board = document.querySelector('.board')
const startBtn = document.querySelector('.btn-start')
const startModal = document.querySelector('.modal')
const score = document.getElementById('score')
const highScore = document.getElementById('high-score')
highScore.innerHTML = localStorage.getItem('highestScore')

const timeEl = document.getElementById('time')

const blockHeight = 50;
const blockWidth = 50
let intervalId = null
let timerId = null

const blocks = []
let direction = 'right'

let snake = [{
  x: 1, y: 3
}, {
  x: 1, y: 4
}, {
  x: 1, y: 5
}]

const cols = Math.floor(board.clientWidth / blockWidth)
const rows = Math.floor(board.clientHeight / blockHeight)

let food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) }


for (let i = 0; i < rows; i++) {
  for (let j = 0; j < cols; j++) {
    const block = document.createElement('div')
    block.classList.add('block')
    board.append(block)
    blocks[`${i}-${j}`] = block

  }
}

function render() {

  let head = null

  blocks[`${food.x}-${food.y}`].classList.add('food')

  if (direction == 'left') {
    head = { x: snake[0].x, y: snake[0].y - 1 }
  }

  else if (direction == 'right') {
    head = { x: snake[0].x, y: snake[0].y + 1 }
  }

  else if (direction == 'down') {
    head = { x: snake[0].x + 1, y: snake[0].y }
  }
  else if (direction == 'up') {
    head = { x: snake[0].x - 1, y: snake[0].y }
  }

  if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
    clearInterval(intervalId)
    startModal.classList.remove('hidden')
    startBtn.innerHTML = "Restart Game"
    startBtn.previousElementSibling.innerHTML = "Game Over"

    const storageScore = localStorage.getItem('highestScore') || 0
    if (score.innerHTML > storageScore) {
      localStorage.setItem('highestScore', score.innerHTML)
    }

    highScore.innerHTML = localStorage.getItem('highestScore')
    score.innerHTML = 0
    startBtn.removeEventListener('click', render)
    startBtn.addEventListener('click', restart)
    return
  }

  if (head.x == food.x && head.y == food.y) {
    score.innerHTML = Number(score.innerHTML) + 1
    blocks[`${food.x}-${food.y}`].classList.remove('food')
    food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) }
    blocks[`${food.x}-${food.y}`].classList.add('food')
    snake.unshift(head)
  }

  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.remove('fill')
  })


  snake.unshift(head)
  snake.pop()

  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.add('fill')
  })

}

startBtn.addEventListener('click', () => {
  startBtn.innerHTML = "Start Game"
  startBtn.previousElementSibling.innerHTML = "Welcome to the Snake Game"
  startModal.classList.add('hidden')
  intervalId = setInterval(render, 300);
  startTimer()
})

function restart() {

  blocks[`${food.x}-${food.y}`].classList.remove('food')
  food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) }

  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.remove('fill')
  })

  snake = [{
    x: 1, y: 3
  }, {
    x: 1, y: 4
  }, {
    x: 1, y: 5
  }]

  direction = 'right'

  if (intervalId) {
    clearInterval(intervalId)
  }

  clearInterval(timerId)
  second = 0
  minutes = 0

  intervalId = setInterval(render, 300);
  startModal.classList.add('hidden')
}

document.addEventListener('keydown', (e) => direction = e.key.slice(5).toLowerCase())


let second = 1
let minutes = 0


function startTimer(){
  
timerId = setInterval(() => {

  if (second <= 60) {
    second++
  } else {
    minutes++
    second = 0
  }

  timeEl.lastElementChild.innerHTML = second.toString().padStart(2,0)
  timeEl.firstElementChild.innerHTML = minutes.toString().padStart(2,0)

},1000)

}

