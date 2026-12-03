async function loadStepHTML(path) {
    const x = await fetch(path)
    const y = await x.text()
    document.getElementById('stepArea').innerHTML = y
    registerEventListeners()
}

let data = null;
function registerEventListeners() {
    const step2Button = document.getElementById('advanceToStepTwo')
    step2Button?.addEventListener('click', () => {
        loadStepHTML('step2.html')
    })


    const presetData = [
        {
            name: 'ding',
            name2: 'dong',
            age: 22,
            mov: 'explosive banana',
            op: 'Holidays are just an excuse to get drunk ='
        },
        {
            name: 'rey',
            name2: 'cisman',
            age: 67,
            mov: 'The really long camel one',
            op: 'Too many to list'
        },
        {
            name: 'nolan',
            name2: 'churo',
            age: 34,
            mov: 'ready player none',
            op: 'Ad blockers should be criminalized'
        },
        {
            name: 'duck',
            name2: 'person',
            age: 14,
            mov: 'quack',
            op: 'squack shlop yop'
        },
    ]
    const populateButton = document.getElementById('popData')
    populateButton?.addEventListener('click', (e) => {
        e.preventDefault()
        document.getElementById('namwe1').value = presetData[Math.floor(Math.random() * presetData.length)].name
        document.getElementById('ln').value = presetData[Math.floor(Math.random() * presetData.length)].name2
        document.getElementById('ag').value = presetData[Math.floor(Math.random() * presetData.length)].age
        document.getElementById('movi').value = presetData[Math.floor(Math.random() * presetData.length)].mov
        document.getElementById('opinion').value = presetData[Math.floor(Math.random() * presetData.length)].op
    })

    const step3Button = document.getElementById('advanceToStepThree')
    step3Button?.addEventListener('click', async (e) => {
        e.preventDefault()
        const formData = new FormData(document.querySelector('form'))

        const parsedData = Object.fromEntries(formData)

        data = parsedData

        await loadStepHTML('step3.html')
        document.getElementById('dataDisplay').innerHTML = JSON.stringify(data)
    })

    const step4Button = document.getElementById('encryptString')
    step4Button?.addEventListener('click', async () => {
        encrypt(JSON.stringify(data))
    })
}

const letters = ['a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z']

function encrypt(string, key) {
    console.log(string, key)

    const iterableKey = Array.from('f')

    let encryptedString = Array.from(string)

    for (const letter of iterableKey) {
        switch(letter) {
            case 'a': //a - every tenth letter becomes ! and pushes other letters right
                for (let i = 0; i < encryptedString.length; i++) {
                    if (i % 10 === 0) {
                        encryptedString.splice(i, 0, '!')
                    }
                }
                console.log(encryptedString.join(""))
            break;
            case 'b': //b - double the message
                encryptedString.forEach((letter) => {
                    encryptedString.push(letter)
                })
                console.log(encryptedString.join(""))
            break;
            case 'c': //c - first ten characters go to the end
                const startBit = []
                for (let i = 0; i < 10; i++) {
                    startBit.push(encryptedString[i])
                }
                encryptedString = encryptedString.slice(10)
                startBit.forEach((letter) => {
                    encryptedString.push(letter)
                })
                console.log(encryptedString.join(""))
            break;
            case 'd': //d - last ten characters go to the start
                one = encryptedString.slice(encryptedString.length - 10, encryptedString.length)
                two = encryptedString.slice(0, encryptedString.length - 10)
                two.forEach((letter) => {
                    one.push(letter)
                })
                encryptedString = one
                console.log(encryptedString.join(""))
            break;
            case 'e': //e - add 20 characters of noise 5 characters in
                one = encryptedString.slice(0, 5)
                two = encryptedString.slice(5, encryptedString.length)
                three = Array.from(buildKey(5))
                three.forEach((letter) => {
                    one.push(letter)
                })
                two.forEach((letter) => {
                    one.push(letter)
                })
                encryptedString = one
                console.log(encryptedString.join(""))
            break;
            case 'f': //f - flip the message
                const flippedMSG = []
                for (let i = 0; i < encryptedString.length; i++) {
                    flippedMSG.push(encryptedString[(encryptedString.length - 1) - i])
                }
                encryptedString = flippedMSG
                console.log(encryptedString.join(""))
            break;
            case 'g': //g - every third character becomes 7
                console.log('g')
            break;
            case 'h': //h - five characters of noise every 6 characters
                console.log('h')
            break;
            case 'i': //i - ten -'s in the middle
                console.log('i')
            break;
            case 'j': //j - add a random letter every other character
                console.log('j')
            break;
            case 'k': //k - add a random number every other character
                console.log('k')
            break;
            case 'l': //l - every second character is seperated and sent to the end
                console.log('l')
            break;
            case 'm': //m - every first character is seperated and sent to the end
                console.log('m')
            break;
            case 'n': //n - cut the phrase in two and braid them together
                console.log('n')
            break;
            case 'o': //o - every second letter becomes # and pushes other letter right
                console.log('o')
            break;
            
        }
    }

    console.log(encryptedString.join(""))
    //p -
    //q -
    //r -
    //s -
    //t -
    //u -
    //v -
    //w -
    //x -
    //y -
    //z -
}

function buildKey(keyLength) {
    let key = '';
    for (let i = 0; i < keyLength; i++) {
        key += letters[Math.floor(Math.random() * letters.length)]
    }
    return(key)
}

document.addEventListener('DOMContentLoaded', async () => {
    //loadStepHTML('step1.html')
    encrypt("steph fourth wall break", buildKey(30))
})