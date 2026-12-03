import { getBackgroundCharacters } from "./background.js"

const letters = ['a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z']
const numbers = [1,2,3,4,5,6,7,8,9]

export function ruleBased(string, key) {
    //console.log(string, key)

    const iterableKey = Array.from(key.toLowerCase())
    //console.log(iterableKey)

    let encryptedString = Array.from(string)

    for (const letter of iterableKey) {
        switch(letter) {
            case 'a': //a - every tenth letter becomes ! and pushes other letters right
                for (let i = 0; i < encryptedString.length; i++) {
                    if (i % 10 === 0) {
                        encryptedString.splice(i, 0, '!')
                    }
                }
            break;
            case 'b': //b - double the message
                encryptedString.forEach((letter) => {
                    encryptedString.push(letter)
                })
            break;
            case 'c': //c - first ten characters go to the end
                if (encryptedString.length < 10) {break;}
                const startBit = []
                for (let i = 0; i < 10; i++) {
                    startBit.push(encryptedString[i])
                }
                encryptedString = encryptedString.slice(10)
                startBit.forEach((letter) => {
                    encryptedString.push(letter)
                })
            break;
            case 'd': //d - last ten characters go to the start
                const done = encryptedString.slice(encryptedString.length - 10, encryptedString.length)
                const dtwo = encryptedString.slice(0, encryptedString.length - 10)
                dtwo.forEach((letter) => {
                    done.push(letter)
                })
                encryptedString = done
            break;
            case 'e': //e - add 20 characters of noise 5 characters in
                const one11 = encryptedString.slice(0, 5)
                const etwo = encryptedString.slice(5, encryptedString.length)
                let ethree = Array.from(buildKey(20, 'random'))
                ethree.forEach((letter) => {
                    one11.push(letter)
                })
                etwo.forEach((letter) => {
                    one11.push(letter)
                })
                encryptedString = one11
            break;
            case 'f': //f - flip the message
                const flippedMSG = []
                for (let i = 0; i < encryptedString.length; i++) {
                    flippedMSG.push(encryptedString[(encryptedString.length - 1) - i])
                }
                encryptedString = flippedMSG
            break;
            case 'g': //g - every third character becomes 7
                for (let i = 0; i < encryptedString.length; i++) {
                    if (i % 3 === 0) {
                        encryptedString.splice(i, 0, '7')
                    }
                }
            break;
            case 'h': //h - 5 characters of noise every 6 characters
                for (let i = 0; i < encryptedString.length; i++) {
                    if (i % 6 === 0) {
                        for (let y = 0; y < 5; y++) {
                            const hrandletter = letters[Math.floor(Math.random() * letters.length)]
                            encryptedString.splice(i, 0, hrandletter)
                        }
                    }
                }
            break;
            case 'i': //i - ten -'s in the middle
                const ihalf = encryptedString.length / 2
                const ione = encryptedString.slice(0, ihalf)
                const itwo = encryptedString.slice(ihalf, encryptedString.length)

                for (let i = 0; i < 10; i++) {
                    ione.push('-')
                }

                itwo.forEach((letter) => {
                    ione.push(letter)
                })

                encryptedString = ione
            break;
            case 'j': //j - add a random letter every other character
                const jone = []
                encryptedString.forEach((letter) => {
                    jone.push(letter)
                    jone.push(letters[Math.floor(Math.random() * letters.length)])
                })
                encryptedString = jone
            break;
            case 'k': //k - add a random number every other character
                const kone = []
                encryptedString.forEach((letter) => {
                    kone.push(letter)
                    kone.push(numbers[Math.floor(Math.random() * numbers.length)])
                })
                encryptedString = kone
            break;
            case 'l': //l - every second character is seperated and sent to the end
                const lone = []
                const ltwo = []
                let lloops = 0;
                encryptedString.forEach((letter) => {
                    if (lloops % 2) {
                        lone.push(letter)
                    } else {
                        ltwo.push(letter)
                    }
                    lloops++
                })
                lone.forEach((letter) => {
                    ltwo.push(letter)
                })
                encryptedString = ltwo
            break;
            case 'm': //m - every first character is seperated and sent to the end
                const mone = []
                const mtwo = []
                let mloops = 0;
                encryptedString.forEach((letter) => {
                    if (mloops % 2) {
                        mone.push(letter)
                    } else {
                        mtwo.push(letter)
                    }
                    mloops++
                })
                mtwo.forEach((letter) => {
                    mone.push(letter)
                })
                encryptedString = mone
            break;
            case 'n': //n - cut the phrase in two and braid them together
            const nhalf = encryptedString.length / 2
            const none = encryptedString.slice(0, nhalf)
            const ntwo = encryptedString.slice(nhalf, encryptedString.length)
            const nthree = []

            for (let i = 0; i < nhalf; i++) {
                if (none[i]) {nthree.push(none[i])}
                if (ntwo[i]) {nthree.push(ntwo[i])}
            }
            encryptedString = nthree
            break;
            case 'o': //o - every second letter becomes # and pushes other letters right
                for (let i = 0; i < encryptedString.length; i++) {
                    if (i % 2 === 0) {
                        encryptedString.splice(i, 0, '#')
                    }
                }
            break;
            case 'p': //p - add the 5th character 10 times at the end
                const pone = encryptedString[4] ?? "!"
                for(let i = 0; i < 10; i++) {
                    encryptedString.push(pone)
                }
            break;
            case 'q': //q - add the last character 5 times at the start
                const qone = encryptedString.slice(encryptedString.length - 1, encryptedString.length)
                const qtwo = []
                for(let i = 0; i < 10; i++) {
                    qtwo.push(qone[0])
                }
                encryptedString.forEach((letter) => {
                    qtwo.push(letter)
                })
                encryptedString = qtwo
            break;
            case 'r': //r - add 10 !'s at the satrt and end
                for(let i = 0; i < 10; i++) {
                    encryptedString.push('!')
                }
                const rone = []
                for(let i = 0; i < 10; i++) {
                    rone.push('!')
                }
                encryptedString.forEach((letter) => {
                    rone.push(letter)
                })
                encryptedString = rone
            break;
            case 's': //s - add - every other letter
                for (let i = 0; i < encryptedString.length; i++) {
                    if (i % 2 === 0) {
                        encryptedString.splice(i, 0, '-')
                    }
                }
            break;
            case 't': //t - add 5 # in the center
                const thalf = encryptedString.length / 2
                const tone = encryptedString.slice(0, thalf) //unintentional t1 ref
                const ttwo = encryptedString.slice(thalf, encryptedString.length)

                for (let i = 0; i < 5; i++) {
                    tone.push('-')
                }

                ttwo.forEach((letter) => {
                    tone.push(letter)
                })

                encryptedString = tone
            break;
            case 'u': //u - flip the first half of the massage
                const uhalf = encryptedString.length / 2
                const uone = encryptedString.slice(0, uhalf)
                const utwo = encryptedString.slice(uhalf, encryptedString.length)
                const uthree = []
                for (let i = uone.length; i > 0; i--) {
                    uthree.push(uone[i - 1])
                }
                utwo.forEach((letter) => {
                    uthree.push(letter)
                })
                encryptedString = uthree
            break;
            case 'v': //v - flip the last half of the message
                const vhalf = encryptedString.length / 2
                const vone = encryptedString.slice(0, vhalf)
                const vtwo = encryptedString.slice(vhalf, encryptedString.length)
                const vthree = []
                for (let i = vtwo.length; i > 0; i--) {
                    vthree.push(vtwo[i - 1])
                }
                vthree.forEach((letter) => {
                    vone.push(letter)
                })
                encryptedString = vone
            break;
            case 'w': //w - copy the first letter 10 times at the end
                const wone = encryptedString.slice(0, 1)
                for (let i = 0; i< 10; i++) {
                    encryptedString.push(wone[0])
                }
            break;
            case 'x': //x - copy the last letter 10 times at the start
                const xone = encryptedString.slice(encryptedString.length - 1, encryptedString.length)
                const xtwo = []
                for (let i = 0; i< 10; i++) {
                    xtwo.push(xone[0])
                }
                encryptedString.forEach((letter) => {
                    xtwo.push(letter)
                })
                encryptedString = xtwo
            break;
            case 'y': //y - double every letter
                const yone = [] //yet another league ref by accident
                encryptedString.forEach((letter) => {
                    yone.push(letter)
                    yone.push(letter)
                })
                encryptedString = yone
            break;
            case 'z': //z - tripple every letter yes this is lazy and I DONT CARE
                const zone = []
                encryptedString.forEach((letter) => {
                    zone.push(letter)
                    zone.push(letter)
                    zone.push(letter)
                })
                encryptedString = zone//agario
            break;
            
        }
    }

    return(encryptedString.join(""))
}

// First idea that destroys the original message though
// each letter has a number assignment
// add them together subtract 26 each time it goas above
// = starting number somewhere in the alphabet determined by the key
// export function disguiseLetters(string, key) {
//     const iterableKey = Array.from(key)
//     let startingPoint = 0;
//     iterableKey.forEach((letter) => {
//         startingPoint += letters.indexOf(letter)
//         if (startingPoint >= (letters.length -1)) {
//             startingPoint -= (letters.length -1)
//         }
//     })

//     const iterableString = Array.from(string)
//     let disguiseString = ''
//     iterableString.forEach((letter) => {
//         disguiseString += letters[startingPoint]
//         startingPoint++
//         if (startingPoint >= letters.length) {
//             startingPoint = 0
//         }
//     })

//     return(disguiseString)
// }

export function disguiseLetters(string, key) {
    const iterableKey = Array.from(key)
    let startingPoint = 0;
    iterableKey.forEach((letter) => {
        startingPoint += letters.indexOf(letter)
        if (startingPoint >= (letters.length -1)) {
            startingPoint -= (letters.length -1)
        }
    })

    const iterableString = Array.from(string)
    let disguisedString = ''
    iterableString.forEach((letter) => {
        let flipToUpper = false;
        if (letter.toUpperCase() === letter) { //ty James on stack overflow
            flipToUpper = true
        }

        letter = letter.toLowerCase()

        if (letters.indexOf(letter) === -1) {
            disguisedString += letter
        } else {
            //let jumpAmount = letters.indexOf(letter) + letters.indexOf(letter) + startingPoint
            let jumpAmount = (letters.indexOf(letter) * 3) + startingPoint
            
            function cutNum() {
                if (jumpAmount > letters.length - 1) {
                    jumpAmount -= 26
                    cutNum()
                }
            }
            cutNum()

            //console.log(`${jumpAmount} | ${letter} > ${letters[jumpAmount]}`)

            if (flipToUpper) {
                disguisedString += letters[jumpAmount].toUpperCase()
            } else {
                disguisedString += letters[jumpAmount]
            }
        }
    })

    return(disguisedString)
}

export function blender(string, key) {
    const disguisedString = disguiseLetters(string, key)
    let encryptedString = Array.from(disguisedString)
    const iterableKey = Array.from(key)

    let temp1;
    let temp2;
    let temp3;
    const rules = {
        a: () => { //add a random character of noise every even character
            // for (let i = 0; i < encryptedString.length; i++) {
            //     if (i % 2 !== 0) {
            //         encryptedString.splice(i, 0, buildKey(1, 'random'))
            //     }
            // }

            //
            // temp1 = []
            // for (let i = 0; i < encryptedString.length; i++) {
            //     temp1.push(letters[Math.floor(Math.random() * letters.length)])
            //     temp1.push(encryptedString[i])
            // }
            // encryptedString = temp1


            temp1 = []
            for (const letter of encryptedString) {
                temp1.push(
                    letters[Math.floor(Math.random() * letters.length)],
                    letter
                )
            }
            encryptedString = temp1
        },
        b: () => { //add a random character of noise every odd character
            temp1 = []
            for (const letter of encryptedString) {
                temp1.push(
                    letter,
                    letters[Math.floor(Math.random() * letters.length)]
                )
            }
            encryptedString = temp1
        },
        c: () => { //add a random character of noise replaces every fifth character
            //supposedly this is still less efficient than using push() but I'm keeping it like this for simplicity
            for (let i = 4; i < encryptedString.length; i+= 5) {
                encryptedString.splice(i, 0, letters[Math.floor(Math.random() * letters.length)])
            }
        },
        d: () => { //every first character is separated and sent to the end
            // temp1 = []
            // temp2 = []
            // for (let i = 0; i < encryptedString.length; i++) {
            //     if (i % 2 === 0) {
            //         temp1.push(encryptedString[i])
            //     } else {
            //         temp2.push(encryptedString[i])
            //     }
            // }

            // temp1.forEach((letter) => {
            //     temp2.push(letter)
            // })

            // encryptedString = temp2

            encryptedString = encryptedString //concat my new fav thing <3
                .filter((_, i) => i % 2 !== 0)
                .concat(encryptedString.filter((_, i) => i % 2 === 0))
        },
        e:() => { //every second character is separated and sent to the end
            encryptedString = encryptedString
                .filter((_, i) => i % 2 === 0)
                .concat(encryptedString.filter((_, i) => i % 2 !== 0))
        },
        f: () => { //flip the message
            temp1 = []
            for(let i = encryptedString.length - 1; i > -1; i--) {
                temp1.push(encryptedString[i])
            }
            encryptedString = temp1
        },
        g: () => { //flip the first half of the message
            temp1 = encryptedString.splice(0, encryptedString.length / 2)
            temp2 = []
            for(let i = temp1.length - 1; i > -1; i--) {
                temp2.push(temp1[i])
            }
            temp2 = temp2.concat(encryptedString)
            encryptedString = temp2
        },
        h: () => { //flip the second half of the message
            temp1 = encryptedString.splice(encryptedString.length / 2, encryptedString.length)
            temp2 = []
            for(let i = temp1.length - 1; i > -1; i--) {
                temp2.push(temp1[i])
            }
            encryptedString = encryptedString.concat(temp2)
        },
        i: () => { //split the message in two and braid the last into the first
            temp1 = encryptedString.slice(0, encryptedString.length / 2)
            temp2 = encryptedString.slice(encryptedString.length / 2, encryptedString.length)
            temp3 = []

            for (let i = 0; i < encryptedString.length; i++) {
                if (temp1[i]) temp3.push(temp1[i]);
                if (temp2[i]) temp3.push(temp2[i]);
                if (!temp1[i] && temp2[i]) break;
            }

            encryptedString = temp3
        },
        j: () => { //split the message in two and braid the first into the last
            temp1 = encryptedString.slice(0, encryptedString.length / 2)
            temp2 = encryptedString.slice(encryptedString.length / 2, encryptedString.length)
            temp3 = []

            for (let i = 0; i < encryptedString.length; i++) {
                if (temp2[i]) temp3.push(temp2[i]);
                if (temp1[i]) temp3.push(temp1[i]);
                if (!temp1[i] && temp2[i]) break;
            }

            encryptedString = temp3
        },
        k: () => { //split the message in two and flip the strings
            temp1 = encryptedString.slice(0, encryptedString.length / 2)
            temp2 = encryptedString.slice(encryptedString.length / 2, encryptedString.length)
            temp3 = []

            for(let i = temp1.length - 1; i > -1; i--) {
                temp3.push(temp1[i])
            }
            for(let i = temp2.length - 1; i > -1; i--) {
                temp3.push(temp2[i])
            }

            encryptedString = temp3
        },
        l: (loop) => { //create a number of characters of noise corresponding to the index of the next number in the key at the start
            if (iterableKey[loop + 1]) {
                temp1 = letters.indexOf(iterableKey[loop + 1])
            } else {
                temp1 = letters.indexOf(iterableKey[0])
            }

            temp2 = []
            for (let i = 0; i < temp1; i++) {
                temp2.push(letters[Math.floor(Math.random() * letters.length)])
            }

            encryptedString = temp2.concat(encryptedString)
        },
        m: (loop) => { //create a number of characters of noise corresponding to the index of the next number in the key at the end
            if (iterableKey[loop + 1]) {
                temp1 = letters.indexOf(iterableKey[loop + 1])
            } else {
                temp1 = letters.indexOf(iterableKey[0])
            }

            temp2 = []
            for (let i = 0; i < temp1; i++) {
                temp2.push(letters[Math.floor(Math.random() * letters.length)])
            }

            encryptedString = encryptedString.concat(temp2)
        },
        n: (loop) => { //create a number of characters of noise corresponding to the index of the previous number in the key at the start
            if (iterableKey[loop - 1]) {
                temp1 = letters.indexOf(iterableKey[loop - 1])
            } else {
                temp1 = letters.indexOf(iterableKey[iterableKey.length - 1])
            }

            temp2 = []
            for (let i = 0; i < temp1; i++) {
                temp2.push(letters[Math.floor(Math.random() * letters.length)])
            }

            encryptedString = temp2.concat(encryptedString)
        },
        o: (loop) => { //create a number of characters of noise corresponding to the index of the previous number in the key at the end
            if (iterableKey[loop - 1]) {
                temp1 = letters.indexOf(iterableKey[loop - 1])
            } else {
                temp1 = letters.indexOf(iterableKey[iterableKey.length - 1])
            }

            temp2 = []
            for (let i = 0; i < temp1; i++) {
                temp2.push(letters[Math.floor(Math.random() * letters.length)])
            }

            encryptedString = encryptedString.concat(temp2)
        },
        p: () => { //every third character is sent to the end and flipped
            temp1 = []
            for (let i = 2; i < encryptedString.length; i += 3) {
                temp1.push(encryptedString[i])
                encryptedString.splice(i, 1)
                i--
            }

            encryptedString = encryptedString.concat(temp1.reverse())
        },
        q: () => { //every third character is sent to the start and flipped 
            temp1 = []
            for (let i = 2; i < encryptedString.length; i += 3) {
                temp1.push(encryptedString[i])
                encryptedString.splice(i, 1)
                i--
            }

            encryptedString = temp1.reverse().concat(encryptedString)
        },
        r: () => { //every second character is separated flipped and returned
            temp1 = []
            for (let i = 1; i < encryptedString.length; i += 2) {
                temp1.push(encryptedString[i])
                encryptedString.splice(i, 1)
                i--
            }
            temp1 = temp1.reverse()
            temp2 = 1
            temp1.forEach((letter) => {
                encryptedString.splice(temp2,0, letter)
                temp2 += 2
            })
        },
        s: () => { //every first character is separated flipped and returned
            temp1 = []
            for (let i = 0; i < encryptedString.length; i += 2) {
                temp1.push(encryptedString[i])
                encryptedString.splice(i, 1)
                i--
            }
            temp1 = temp1.reverse()
            temp2 = 0
            temp1.forEach((letter) => {
                encryptedString.splice(temp2,0, letter)
                temp2 += 2
            })
        },
        t: () => { //switch the first and last character
            temp1 = encryptedString.splice(0, 1)
            temp2 = encryptedString.splice(encryptedString.length - 1, encryptedString.length)

            encryptedString = temp2
                .concat(encryptedString)
                .concat(temp1)
        },
        u: () => { //switch the first two and last two characters
            if (encryptedString.length > 3) {
                temp1 = encryptedString.splice(0, 2)
                temp2 = encryptedString.splice(encryptedString.length - 2, encryptedString.length)

                encryptedString = temp2
                    .concat(encryptedString)
                    .concat(temp1)
            }
        },
        v: () => { //switch the first two and last two characters and flip them
            if (encryptedString.length > 3) {
                temp1 = encryptedString.splice(0, 2)
                temp2 = encryptedString.splice(encryptedString.length - 2, encryptedString.length)

                encryptedString = temp2.reverse()
                    .concat(encryptedString)
                    .concat(temp1.reverse())
            }
        },
        w: () => { //bring the first third to the end or last third to the start based on if the keys cumulative number is even or odd 
            temp1 = 1;
            for( let i = 0; i < iterableKey.length; i++) {
                temp1 += letters.indexOf(iterableKey[i])
            }

            if (temp1 % 2 === 0) {
                temp2 = encryptedString.splice(0, encryptedString.length / 3)
                encryptedString = encryptedString.concat(temp2)
            } else {
                temp2 = encryptedString.splice(encryptedString.length - encryptedString.length / 3, encryptedString.length)
                encryptedString = temp2.concat(encryptedString)
            }
        },
        x: () => { //bookend the center character with one character of noise
            if (encryptedString.length % 2 === 0) {
                encryptedString.splice(encryptedString.length / 2 - 1, 0, letters[Math.floor(Math.random() * letters.length)])
                encryptedString.splice(encryptedString.length / 2 + 2, 0, letters[Math.floor(Math.random() * letters.length)])
            } else {
                encryptedString.splice(encryptedString.length / 2, 0, letters[Math.floor(Math.random() * letters.length)])
                encryptedString.splice(encryptedString.length / 2 + 1, 0, letters[Math.floor(Math.random() * letters.length)])
            }
        },
        y: () => { //bookend the massage with one character of noise
            encryptedString.splice(0, 0, letters[Math.floor(Math.random() * letters.length)])
            encryptedString.push(letters[Math.floor(Math.random() * letters.length)])
        },
        z: () => { //add a character of noise one character in and one character before the end
            encryptedString.splice(1, 0, letters[Math.floor(Math.random() * letters.length)])
            encryptedString.splice(encryptedString.length - 1, 0, letters[Math.floor(Math.random() * letters.length)])
        },
    }

    let shiftAmount = 0;
    for (let i = 0; i < key.length; i++) {
        shiftAmount += letters.indexOf(iterableKey[i].toLowerCase())
        if (shiftAmount > letters.length) {shiftAmount -= letters.length}
    }

    let loopNum = 0;
    for (const letter of key) {
        if (letter === letter.toUpperCase()) {
            let shiftedRule = letters.indexOf(letter.toLowerCase()) + shiftAmount
            if (shiftedRule > letters.length -1) {
                shiftedRule -= letters.length -1
            }
            rules[letters[shiftedRule]]?.(loopNum)
        } else {
            rules[letter]?.(loopNum)
        }
        
        loopNum++
    }

    return(encryptedString.join(""))
}

export function buildKey(keyLength, seedType) {
    keyLength = parseInt(keyLength)
    let key = '';
    switch (seedType) {
        case "random":
            for (let i = 0; i < keyLength; i++) {
                const newKeyLetter = letters[Math.floor(Math.random() * letters.length)]
                if (Math.floor(Math.random() * 2) === 0) {
                    key += newKeyLetter.toUpperCase()
                } else {
                    key += newKeyLetter
                }
            }
            return(key)
        case "bg": 
            //I really wanted to make the background seed the random numebrs becasue cool but FUCK ME this is so ugly
            //might come back and make a more eligant solution
            const xy = JSON.stringify(getBackgroundCharacters())
            const xyz = xy.replace(/[^0-9]/g, '')
            const bgNumArray = Array.from(xyz)
            let num = 0;
            bgNumArray.forEach((number) => {
                num += parseInt(number)
            })
            let startSlice = 0;
            let endSlice = 1;
            for (let i = 0; i < keyLength; i++) {
                const rng = createNumberFromSeed(JSON.stringify(num).slice(startSlice, endSlice))
                startSlice++
                endSlice++
                if (startSlice === JSON.stringify(num).length) {
                    startSlice = 0;
                    endSlice = 1;
                }
                const rngres = JSON.stringify(rng()).replace(/[0,.]/g, '')
                const rngarr = Array.from(rngres)
                let addedrng = 0;
                rngarr.forEach((num) => {
                    addedrng += parseInt(num)
                })
                function cutNum() {
                    if (addedrng > letters.length) {
                        addedrng = addedrng /2
                        cutNum()
                    }
                }
                cutNum()
                key += letters[Math.round(addedrng)]
            }
            return(key)
        case "fixed":
            for (let i = 1; i < keyLength; i++) {
                const rng = createNumberFromSeed(i)
                let fixedRNG = JSON.stringify(rng()).replace(/[0,.]/g, '').slice(0,2)
                function cutNum() {
                    if (fixedRNG > letters.length) {
                        fixedRNG = fixedRNG /2
                        cutNum()
                    }
                }
                cutNum()
                key += letters[Math.round(fixedRNG)]
            }
            
        return(key)
        default:
            console.log('oops')
        return

    }
}

function createNumberFromSeed(seed) {
    const m = 2 ** 35 - 31;
    const a = 185852;
    let s = seed % m;
    return function () {
        return (s = (s * a) % m) / m;
    };
}

// setTimeout(() => {
//     const xy = JSON.stringify(getBackgroundCharacters())
//     const xyz = xy.replace(/[^0-9]/g, '')
//     console.log(xyz, xyz.slice(0, 5))
//     const rng = createNumberFromSeed(143432361)
//     console.log(rng())
// }, 500);