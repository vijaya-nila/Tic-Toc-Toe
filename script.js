const xScoreElement = document.getElementById('xScore')
const oScoreElement = document.getElementById('oScore')
const themeToggle = document.getElementById('themeToggle')

let xScore = parseInt(localStorage.getItem('xScore')) || 0

let oScore = parseInt(localStorage.getItem('oScore')) || 0

xScoreElement.innerText = xScore
oScoreElement.innerText = oScore


const resetScoreBtn =
document.getElementById('resetScore')

resetScoreBtn.addEventListener('click', () => {

  xScore = 0
  oScore = 0

  localStorage.setItem('xScore', 0)
  localStorage.setItem('oScore', 0)

  xScoreElement.innerText = 0
  oScoreElement.innerText = 0
})

const X_CLASS = 'x'
const CIRCLE_CLASS = 'circle'

const WINNING_COMBINATIONS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
]

const cellElements = document.querySelectorAll('[data-cell]')
const board = document.getElementById('board')
const winningMessageElement = document.getElementById('winningMessage')
const restartButton = document.getElementById('restartButton')
const winningMessageTextElement = document.querySelector('[data-winning-message-text]')

let circleTurn

startGame()

restartButton.addEventListener('click', startGame)

function startGame() {

  circleTurn = false

  cellElements.forEach(cell => {

    cell.classList.remove(X_CLASS)
    cell.classList.remove(CIRCLE_CLASS)

    cell.removeEventListener('click', handleClick)

    cell.addEventListener('click', handleClick, { once: true })

  })

  setBoardHoverClass()

  winningMessageElement.classList.remove('show')
}

function handleClick(e) {

  const cell = e.target

  const currentClass = circleTurn ? CIRCLE_CLASS : X_CLASS

  placeMark(cell, currentClass)

  if (checkWin(currentClass)) {

    endGame(false)

  } else if (isDraw()) {

    endGame(true)

  } else {

    swapTurns()

    setBoardHoverClass()
  }
}

// function endGame(draw) {

//   const playerX =
//     document.getElementById('playerX').value || 'Player 1'

//   const playerO =
//     document.getElementById('playerO').value || 'Player 2'

//   if (draw) {

//     winningMessageTextElement.innerText = 'Draw!'

//   } else {

//     const winner = circleTurn ? playerO : playerX

//     winningMessageTextElement.innerText =
//       `${winner} Wins!`
//   }

//   winningMessageElement.classList.add('show')
// }


function endGame(draw) {

  const playerX =
    document.getElementById('playerX').value || 'Player 1'

  const playerO =
    document.getElementById('playerO').value || 'Player 2'

  if (draw) {

    winningMessageTextElement.innerText = 'Draw!'

  } else {

    const winner = circleTurn ? playerO : playerX

    winningMessageTextElement.innerText =
      `${winner} Wins!`

    if (circleTurn) {

      oScore++
      localStorage.setItem('oScore', oScore)
      oScoreElement.innerText = oScore

    } else {

      xScore++
      localStorage.setItem('xScore', xScore)
      xScoreElement.innerText = xScore
    }
  }

  winningMessageElement.classList.add('show')
}  
function isDraw() {

  return [...cellElements].every(cell => {

    return cell.classList.contains(X_CLASS) ||
           cell.classList.contains(CIRCLE_CLASS)

  })
}

function placeMark(cell, currentClass) {

  cell.classList.add(currentClass)
}

function swapTurns() {

  circleTurn = !circleTurn
}

function setBoardHoverClass() {

  board.classList.remove(X_CLASS)
  board.classList.remove(CIRCLE_CLASS)

  if (circleTurn) {

    board.classList.add(CIRCLE_CLASS)

  } else {

    board.classList.add(X_CLASS)
  }
}

function checkWin(currentClass) {

  return WINNING_COMBINATIONS.some(combination => {

    return combination.every(index => {

      return cellElements[index]
        .classList.contains(currentClass)

    })
  })
}

themeToggle.addEventListener('click', () => {

  document.body.classList.toggle('dark')

  if (document.body.classList.contains('dark')) {

    themeToggle.innerText = '☀ Light Mode'

  } else {

    themeToggle.innerText = '🌙 Dark Mode'
  }
})