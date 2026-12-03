import {buildKey, ruleBased, disguiseLetters, blender} from './encryptor.js'
import { reverseRuleBased, reverseDisguiseLetters, reverseBlender} from './decryptor.js'

document.addEventListener('DOMContentLoaded', () => {
    const dataSelector = document.getElementById('dataSelector')
    dataSelector.addEventListener('change', () => {
        changeDataField(dataSelector.value)
    })
    changeDataField('pass')
})

async function changeDataField(val) {
    let path = null;
    switch(val) {
        case "pass":
            path = 'data_pass.html'
        break;
        case "text":
            path = 'data_text.html'
        break;
        case "form":
            path = 'data_form.html'
        break;
    }

    const rawHTML = await fetch(path)
    const html = await rawHTML.text()
    document.getElementById('dataArea').innerHTML = html
    loadDataEvents()
}

let disLetters = true
function loadDataEvents() {
    const passwordInput = document.getElementById('dataPassword')
    const passwordSubmit = document.getElementById('submitPassword')
    const passwordRules = document.getElementById('displayPassRules')


    let canSubmitPass = false;
    passwordInput?.addEventListener('input', () => {
        let rule1 = false;
        let rule2 = false;
        let rule3 = false;
        let rule4 = false;

        let correctAmount = 0

        if (passwordInput.value.length > 8) {
            rule1 = true
            correctAmount++
        } else {
            canSubmitPass = false
        }

        //First time ive experienced real value from using a regex
        //I finally understand why they crop up EVERYWHERE
        if (/[!@#$%^&*()+=~?/><]/.test(passwordInput.value)) {
            rule3 = true
            correctAmount++
        } else {
            canSubmitPass = false
        }

        if (/[A-Z]/.test(passwordInput.value)) {
            rule2 = true
            correctAmount++
        } else {
            canSubmitPass = false
        }

        if (/[0-9]/.test(passwordInput.value)) {
            rule4 = true
            correctAmount++
        } else {
            canSubmitPass = false
        }

        if (correctAmount === 4) {
            canSubmitPass = true
        }

        buildRules(rule1, rule2, rule3, rule4)
    })

    function buildRules(rule1, rule2, rule3, rule4) {
        passwordRules.replaceChildren()

        const r1 = document.createElement('p')
        r1.innerHTML = '• Longer than 8 characters'
        if (rule1) {
            r1.classList.add('right')
        } else { r1.classList.add('wrong') }
        passwordRules.appendChild(r1)

        const r2 = document.createElement('p')
        r2.innerHTML = '• At least one uppercase character'
        if (rule2) {
            r2.classList.add('right')
        } else { r2.classList.add('wrong') }
        passwordRules.appendChild(r2)

        const r3 = document.createElement('p')
        r3.innerHTML = '• At least one symbol'
        if (rule3) {
            r3.classList.add('right')
        } else { r3.classList.add('wrong') }
        passwordRules.appendChild(r3)

        const r4 = document.createElement('p')
        r4.innerHTML = '• At least one number'
        if (rule4) {
            r4.classList.add('right')
        } else { r4.classList.add('wrong') }
        passwordRules.appendChild(r4)
    }

    passwordSubmit?.addEventListener('click', () => {
        if (!canSubmitPass) {
            document.getElementById('fuckYouBox').innerHTML = '*Submission requirements not mets'
            return;
        } else {
            document.getElementById('fuckYouBox').innerHTML = ''
        }

        displayData(passwordInput.value)
        position = 1
        switchCard()
    })

    const textSubmit = document.getElementById('submitText')
    textSubmit?.addEventListener('click', () => {
        const textData = document.getElementById("textContent").value
        if (textData.length < 1) {
            document.getElementById('doubleFuckYouBox').innerHTML = 
            "*Input cannot be blank"
        } else {
            document.getElementById('doubleFuckYouBox').innerHTML = 
            ""
        }
        displayData(textData)
        position = 1
        switchCard()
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

    const submitForm = document.getElementById('submitForm')
    submitForm?.addEventListener('click', (e) => {
        e.preventDefault()
        const formData = new FormData(document.getElementById('dataForm'))
        const cleanFormData = Object.fromEntries(formData)
        displayData(cleanFormData)
        position = 1
        switchCard()
    })

    const keyLengthDisplay = document.getElementById('rangeDisplay')
    const keyLengthPicker = document.getElementById('keyLengthPicker')
    keyLengthPicker?.addEventListener('input', () => {
        keyLengthDisplay.innerHTML = 'Key Length: ' + keyLengthPicker.value
    })

    
    const encryptionType = document.getElementById('encryptionType')
    encryptionType.addEventListener('change', () => {
        if(encryptionType.value === 'improved') {
            disLetters = true
        } else {
            disLetters = false
        }
    })

    const encryptionReq = document.getElementById('runEncryption')
    encryptionReq.onclick = async () => {
        if (!currentData) {
            document.getElementById('noEncData').innerHTML = '*No given data supplied'
            return;
        }
        document.getElementById('noEncData').innerHTML = ''
        await sendForEncryption(currentData)
        position = 2
        switchCard()
    }

    const decryptionReq = document.getElementById('runDecryption')
    decryptionReq?.addEventListener('click', () => {
        sendForDecryption(document.getElementById('EncryptionDisplay').textContent, document.getElementById('keyDisplay').value)
    })

    let position = 0;
    const cardSwitchBack = document.getElementById('cardSwitchBack')
    cardSwitchBack?.addEventListener('click', () => {
        if (position === 0) {return}
        position--
        switchCard()
    })
    const cardSwitchForward = document.getElementById('cardSwitchForward')
    cardSwitchForward?.addEventListener('click', () => {
        if (position === 2) {return}
        position++
        switchCard()
    })

    const cardSwitchStart = document.getElementById('cardSwitchStart')
    cardSwitchStart?.addEventListener('click', () => {
        position = 0
        cardSwitchBack.classList.add('invalid')
        cardSwitchForward?.classList.remove('invalid')
        card3.classList.remove('visible')
        card2.classList.remove('visible')
        card1.classList.add('visible')
    })

    

    const card1 = document.getElementById('showcaseCard1')
    const card2 = document.getElementById('showcaseCard2')
    const card3 = document.getElementById('showcaseCard3')
    function switchCard() {
        if (position === 0) {
            cardSwitchBack.classList.add('invalid')
            card2.classList.remove('visible')
            card1.classList.add('visible')
        } else if(position === 1) {
            cardSwitchBack?.classList.remove('invalid')
            cardSwitchForward?.classList.remove('invalid')
            card1.classList.remove('visible')
            card3.classList.remove('visible')
            card2.classList.add('visible')
        } else {
            cardSwitchForward.classList.add('invalid')
            card2.classList.remove('visible')
            card3.classList.add('visible')
        }
    }
}

let currentData;
function displayData(string) {
    document.getElementById('dataDisplay').innerHTML = JSON.stringify(string)
    currentData = JSON.stringify(string)
    document.getElementById('runEncryption').click()
}

async function sendForEncryption(string) {
    const usedKey = await buildKey(
        document.getElementById('keyLengthPicker').value,
        document.getElementById('keyType').value
    )

    if (document.getElementById('encryptionType').value === 'blend') {
        console.log('a')
        const y = await blender(string, usedKey)
        document.getElementById('keyDisplay').value = usedKey
        document.getElementById('EncryptionDisplay').textContent = y
    } else {
        if (document.getElementById('encryptionType').value === 'improved') {
            string = await disguiseLetters(string, usedKey)
        }

        const x = await ruleBased(string, usedKey)
        document.getElementById('keyDisplay').value = usedKey
        document.getElementById('EncryptionDisplay').textContent = x
    }
}

async function sendForDecryption(string, key) {
    if (document.getElementById('encryptionType').value === 'blend') {
        const xy = await reverseBlender(string, key)
        document.getElementById('decryptedStingDisplay').textContent = xy
    } else {
        const decryptedString = reverseRuleBased(string, key)

        let uncoveredString = decryptedString
        if (document.getElementById('encryptionType').value === 'improved') {
            uncoveredString = await reverseDisguiseLetters(decryptedString, key)
        }

        document.getElementById('decryptedStingDisplay').textContent = uncoveredString
    }
}

//Easy etsting on page reload
const testLetter = 'I'
const testString = '"Radial Binding"'
// console.log(ruleBased(testString, testLetter))
// console.log(reverseRuleBased(ruleBased(testString, testLetter), testLetter))
// console.log(disguiseLetters(testString, testLetter))
// console.log(reverseDisguiseLetters(disguiseLetters(testString, testLetter), testLetter))
// console.log(blender(testString, testLetter))
// console.log(reverseBlender(blender(testString, testLetter), testLetter))

// console.log(buildKey(25, 'random'))

//nding""R---------------adial Bi

// setTimeout(() => {
//     console.log('x', buildKey(10, 'fixed'))
// }, 100);

//Key probabilities
// for (let i = 0; i< 11; i++) {
//     const posibleKeys = 52 ** i
//     const timePerTry = 1
//     console.log(
//         `
//         Key Length: ${i}
//         Combos: ${posibleKeys}
//         Years to Crack: ${
//             Math.round((posibleKeys * timePerTry) / 1000 / 60 / 60 / 24 / 365)
//         }
//         Time per attempt: ${timePerTry}ms
//         `
//     )
// }

// console.log(144555105949057020 - 141167095653376)