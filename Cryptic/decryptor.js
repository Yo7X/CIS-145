const letters = ['a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z']
const numbers = [1,2,3,4,5,6,7,8,9]

export function reverseRuleBased(string, key) {
    const iterableKey = Array.from(key.toLowerCase()).reverse()

    let decryptedString = Array.from(string)

    for (const letter of iterableKey) {
        switch (letter) {
            case 'a':
                decryptedString = decryptedString.filter(
                    (_, i) => i % 10 !== 0
                )
            break;

            case 'b':
                decryptedString = decryptedString.slice(
                    0, decryptedString.length / 2
                )
            break;

            case 'c':
                decryptedString = [
                    ...decryptedString.slice(-10),
                    ...decryptedString.slice(0, -10)
                ]
            break;

            case 'd': {
                const length = decryptedString.length
                const shift = length - Math.max(length - 10 < 0
                    ? 2 * length - 10
                    : length - 10, 0)

                decryptedString = [
                    ...decryptedString.slice(shift),
                    ...decryptedString.slice(0, shift)
                ]
            }
            break;

            case 'e':
                decryptedString.splice(
                    Math.min(5, decryptedString.length - 20), 20
                )
            break;

            case 'f':
                decryptedString.reverse()
            break;

            case 'g':
                decryptedString = decryptedString.filter(
                    (_, i) => i % 3 !== 0
                )
            break;

            case 'h':
                decryptedString = decryptedString.filter(
                    (_, i) => i % 6 === 5
                )
            break;

            case 'i': {
                const half = Math.floor(
                    (decryptedString.length - 10) / 2
                )
                decryptedString.splice(half, 10)
            }
            break;

            case 'j':
            case 'k':
                decryptedString = decryptedString.filter(
                    (_, i) => i % 2 === 0
                )
            break;

            case 'l': {
                const half = Math.ceil(decryptedString.length / 2)
                const first = decryptedString.slice(0, half)
                const second = decryptedString.slice(half)
                const combined = []

                for (let i = 0; i < first.length; i++) {
                    combined.push(first[i])

                    if (i < second.length) {
                        combined.push(second[i])
                    }
                }

                decryptedString = combined
            }
            break;

            case 'm': {
                const half = Math.floor(decryptedString.length / 2)
                const first = decryptedString.slice(0, half)
                const second = decryptedString.slice(half)
                const combined = []

                for (let i = 0; i < second.length; i++) {
                    combined.push(second[i])

                    if (i < first.length) {
                        combined.push(first[i])
                    }
                }

                decryptedString = combined
            }
            break;

            case 'n': {
                const first = []
                const second = []
                const half = Math.floor(decryptedString.length / 2)

                for (let i = 0; i < half; i++) {
                    first.push(decryptedString[i * 2])
                    second.push(decryptedString[i * 2 + 1])
                }

                if (decryptedString.length % 2 !== 0) {
                    second.push(decryptedString[decryptedString.length - 1])
                }

                decryptedString = [...first, ...second]
            }
            break;

            case 'o':
                decryptedString = decryptedString.filter(
                    (_, i) => i % 2 !== 0
                )
            break;

            case 'p':
                decryptedString = decryptedString.slice(0, -10)
            break;

            case 'q':
                decryptedString = decryptedString.slice(10)
            break;

            case 'r':
                decryptedString = decryptedString.slice(10, -10)
            break;

            case 's':
                decryptedString = decryptedString.filter(
                    (_, i) => i % 2 !== 0
                )
            break;

            case 't': {
                const half = Math.floor(
                    (decryptedString.length - 5) / 2
                )
                decryptedString.splice(half, 5)
            }
            break;

            case 'u': {
                const half = Math.floor(decryptedString.length / 2)

                decryptedString = [
                    ...decryptedString.slice(0, half).reverse(),
                    ...decryptedString.slice(half)
                ]
            }
            break;

            case 'v': {
                const half = Math.floor(decryptedString.length / 2)

                decryptedString = [
                    ...decryptedString.slice(0, half),
                    ...decryptedString.slice(half).reverse()
                ]
            }
            break;

            case 'w':
                decryptedString = decryptedString.slice(0, -10)
            break;

            case 'x':
                decryptedString = decryptedString.slice(10)
            break;

            case 'y':
                decryptedString = decryptedString.filter(
                    (_, i) => i % 2 === 0
                )
            break;

            case 'z':
                decryptedString = decryptedString.filter(
                    (_, i) => i % 3 === 0
                )
            break;
        }
    }

    return decryptedString.join("")
}

export function reverseDisguiseLetters(string, key) {
    const iterableKey = Array.from(key)
    let startingPoint = 0;

    iterableKey.forEach((letter) => {
        startingPoint += letters.indexOf(letter)
        if (startingPoint >= (letters.length - 1)) {
            startingPoint -= (letters.length - 1)
        }
    })

    let originalString = ''

    Array.from(string).forEach((letter) => {
        let flipToUpper = letter.toUpperCase() === letter

        letter = letter.toLowerCase()

        if (letters.indexOf(letter) === -1) {
            originalString += letter
        } else {
            let index = letters.indexOf(letter)

            let originalIndex = ((index - startingPoint) * 9) % 26

            if (originalIndex < 0) {
                originalIndex += 26
            }

            if (flipToUpper) {
                originalString += letters[originalIndex].toUpperCase()
            } else {
                originalString += letters[originalIndex]
            }
        }
    })

    return originalString
}

export function reverseBlender(string, key) {
    let decryptedString = Array.from(string)
    const iterableKey = Array.from(key)

    const splitHalf = (arr) => {
        const mid = Math.floor(arr.length / 2)
        return [arr.slice(0, mid), arr.slice(mid)]
    }

    const braid = (first, second) => {
        const result = []

        for (let i = 0; i < Math.max(first.length, second.length); i++) {
            if (i < first.length) result.push(first[i])
            if (i < second.length) result.push(second[i])
        }

        return result
    }

    const keyNoiseAmount = (loop, offset) => {
        const index = (loop + offset + iterableKey.length)
            % iterableKey.length

        return Math.max(0, letters.indexOf(iterableKey[index]))
    }

    const reverseAlternating = (parity) => {
        const selected = decryptedString.filter(
            (_, i) => i % 2 === parity
        )

        decryptedString = decryptedString.map(
            (letter, i) => i % 2 === parity
                ? selected.pop()
                : letter
        )
    }

    const restoreThirds = (fromStart) => {
        const amount = Math.floor(decryptedString.length / 3)

        const split = fromStart
            ? amount
            : decryptedString.length - amount

        const selected = (
            fromStart
                ? decryptedString.slice(0, split)
                : decryptedString.slice(split)
        ).reverse()

        const remaining = fromStart
            ? decryptedString.slice(split)
            : decryptedString.slice(0, split)

        let selectedIndex = 0
        let remainingIndex = 0

        decryptedString = decryptedString.map((_, i) =>
            i % 3 === 2
                ? selected[selectedIndex++]
                : remaining[remainingIndex++]
        )
    }

    const rules = {
        a: () => {
            decryptedString = decryptedString.filter(
                (_, i) => i % 2 !== 0
            )
        },

        b: () => {
            decryptedString = decryptedString.filter(
                (_, i) => i % 2 === 0
            )
        },

        c: () => {
            decryptedString = decryptedString.filter(
                (_, i) => i % 5 !== 4
            )
        },

        d: () => {
            const [odd, even] = splitHalf(decryptedString)

            decryptedString = braid(even, odd)
        },

        e: () => {
            const mid = Math.ceil(decryptedString.length / 2)

            const even = decryptedString.slice(0, mid)
            const odd = decryptedString.slice(mid)

            decryptedString = braid(even, odd)
        },

        f: () => {
            decryptedString.reverse()
        },

        g: () => {
            const [first, second] = splitHalf(decryptedString)

            decryptedString = first.reverse().concat(second)
        },

        h: () => {
            const [first, second] = splitHalf(decryptedString)

            decryptedString = first.concat(second.reverse())
        },

        i: () => {
            const mid = Math.floor(decryptedString.length / 2)

            const paired = decryptedString.slice(0, mid * 2)
            const leftover = decryptedString.slice(mid * 2)

            const first = paired.filter((_, i) => i % 2 === 0)
            const second = paired.filter((_, i) => i % 2 !== 0)

            decryptedString = first.concat(second, leftover)
        },

        j: () => {
            const first = decryptedString.filter(
                (_, i) => i % 2 !== 0
            )

            const second = decryptedString.filter(
                (_, i) => i % 2 === 0
            )

            decryptedString = first.concat(second)
        },

        k: () => {
            const [first, second] = splitHalf(decryptedString)

            decryptedString = first.reverse().concat(second.reverse())
        },

        l: (loop) => {
            decryptedString.splice(0, keyNoiseAmount(loop, 1))
        },

        m: (loop) => {
            const amount = keyNoiseAmount(loop, 1)

            decryptedString.splice(
                decryptedString.length - amount,
                amount
            )
        },

        n: (loop) => {
            decryptedString.splice(0, keyNoiseAmount(loop, -1))
        },

        o: (loop) => {
            const amount = keyNoiseAmount(loop, -1)

            decryptedString.splice(
                decryptedString.length - amount,
                amount
            )
        },

        p: () => {
            restoreThirds(false)
        },

        q: () => {
            restoreThirds(true)
        },

        r: () => {
            reverseAlternating(1)
        },

        s: () => {
            reverseAlternating(0)
        },

        t: () => {
            const last = decryptedString.length - 1

            ;[decryptedString[0], decryptedString[last]] = [decryptedString[last], decryptedString[0]]
        },

        u: () => {
            if (decryptedString.length < 4) return

            decryptedString = decryptedString.slice(-2)
                .concat(decryptedString.slice(2, -2))
                .concat(decryptedString.slice(0, 2))
        },

        v: () => {
            if (decryptedString.length < 4) return

            decryptedString = decryptedString.slice(-2).reverse()
                .concat(decryptedString.slice(2, -2))
                .concat(decryptedString.slice(0, 2).reverse())
        },

        w: () => {
            const sum = iterableKey.reduce(
                (total, letter) => total + letters.indexOf(letter),
                1
            )

            const length = decryptedString.length

            const split = sum % 2 === 0
                ? length - Math.floor(length / 3)
                : Math.ceil(length / 3)

            decryptedString = decryptedString.slice(split)
                .concat(decryptedString.slice(0, split))
        },

        x: () => {
            const originalLength = decryptedString.length - 2
            const mid = Math.floor(originalLength / 2)

            if (originalLength === 0) {
                decryptedString = []
            } else if (originalLength % 2 === 0) {
                decryptedString.splice(mid + 2, 1)
                decryptedString.splice(mid - 1, 1)
            } else {
                decryptedString.splice(mid + 2, 1)
                decryptedString.splice(mid, 1)
            }
        },

        y: () => {
            decryptedString.shift()
            decryptedString.pop()
        },

        z: () => {
            decryptedString.splice(-2, 1)
            decryptedString.splice(1, 1)
        }
    }

    let shiftAmount = 0

    for (const letter of iterableKey) {
        shiftAmount += letters.indexOf(letter.toLowerCase())

        if (shiftAmount > letters.length) {
            shiftAmount -= letters.length
        }
    }

    for (let i = iterableKey.length - 1; i >= 0; i--) {
        const letter = iterableKey[i]

        if (letter === letter.toUpperCase()) {
            let shiftedRule = letters.indexOf(letter.toLowerCase()) + shiftAmount

            if (shiftedRule > letters.length - 1) {
                shiftedRule -= letters.length - 1
            }

            rules[letters[shiftedRule]]?.(i)
        } else {
            rules[letter]?.(i)
        }
    }

    return reverseDisguiseLetters(decryptedString.join(""), key)
}