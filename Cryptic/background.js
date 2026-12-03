const letterz = ['a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z']
const useLetters = true;
const numbers = [1,2,3,4,5,6,7,8,9,]
const useNumbers = true;
const symbols = ['*','$','!','@','%','^','&','+','~','=',]
const useSymbols = false;
const fontSize = 25
const shiftSpeed = 100
const burnMove = 0.00001

const bgCharacters = []

let storedLetters = []
let firstDraw = true;
export function getBackgroundCharacters() {
    return(storedLetters)
}

document.addEventListener('DOMContentLoaded', () => {
    if (useLetters) {
        letterz.forEach((item) => {
            bgCharacters.push(item)
        })
    }
    if (useNumbers) {
        numbers.forEach((item) => {
            bgCharacters.push(item)
        })
    }
    if (useSymbols) {
        symbols.forEach((item) => {
            bgCharacters.push(item)
        })
    }
    const c = document.getElementById('background')
    const ctx = c.getContext('2d')
    c.width = window.innerWidth
    c.height = window.innerHeight

    let lastFrameTime = 0;
    let offset = 0;
    let offsetClimbing = true;
    
    requestAnimationFrame(drawFrame)

    function drawFrame() {

        ctx.clearRect(0, 0, c.width, c.height)

        let posX = 0;
        let posY = 0;
        let realCount = 0;
        ctx.fillStyle = 'rgb(0, 90, 0)'
        ctx.font = `${fontSize}px arial`

        for (let i = 0; i < window.innerHeight; i++) {
            if (firstDraw == true) {
                storedLetters.push(bgCharacters[Math.floor(Math.random() * bgCharacters.length)])
            } else if (Math.floor(Math.random() * shiftSpeed) === 1) {
                storedLetters[realCount] = bgCharacters[Math.floor(Math.random() * bgCharacters.length)]
            }

            if (posX > window.innerWidth + fontSize) {posX = 0 - fontSize; posY += fontSize; i = posY - fontSize}

            ctx.fillText(storedLetters[realCount], posX + offset, posY)

            if (offsetClimbing) {offset += burnMove} else {offset -= burnMove}
            if(offset > fontSize) {
                offsetClimbing = false
            }
            if(offset < -fontSize) {
                offsetClimbing = true
            }


            posX += fontSize
            realCount++
            i--
        }

        firstDraw = false
        requestAnimationFrame(drawFrame)
    }
})

// document.addEventListener('resize', () => {
//     const c = document.getElementById('background')
//     c.width = window.innerWidth
//     c.height = window.innerHeight
// })

window.onresize = () => {
    const c = document.getElementById('background')
    c.width = window.innerWidth
    c.height = window.innerHeight
    firstDraw = true
    storedLetters = []
}