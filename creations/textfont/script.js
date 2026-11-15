// String Constants
const NUMBERS = "0123456789"
const ALPHALOWERUPPER = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
const ALPHALOWERUPPERGOTHIC = Array.from("𝖆𝖇𝖈𝖉𝖊𝖋𝖌𝖍𝖎𝖏𝖐𝖑𝖒𝖓𝖔𝖕𝖖𝖗𝖘𝖙𝖚𝖛𝖜𝖝𝖞𝖟𝕬𝕭𝕮𝕯𝕰𝕱𝕲𝕳𝕴𝕵𝕶𝕷𝕸𝕹𝕺𝕻𝕼𝕽𝕾𝕿𝖀𝖁𝖂𝖃𝖄𝖅")
const ALPHALOWERUPPERCURSIVE = Array.from("𝒶𝒷𝒸𝒹𝑒𝒻𝑔𝒽𝒾𝒿𝓀𝓁𝓂𝓃𝑜𝓅𝓆𝓇𝓈𝓉𝓊𝓋𝓌𝓍𝓎𝓏𝒜𝐵𝒞𝒟𝐸𝐹𝒢𝐻𝐼𝒥𝒦𝐿𝑀𝒩𝒪𝒫𝒬𝑅𝒮𝒯𝒰𝒱𝒲𝒳𝒴𝒵")

// HTML Form
let optionlist = document.getElementById("type")
let submitbtn = document.getElementById("submit")
let errorel = document.getElementById("error")
let outputel = document.getElementById("output")
let inputel = document.getElementById("input")

function replaceIfInStr(lookupstr, comparestr, truestr) {
    if(lookupstr.includes(comparestr)) {
        return truestr
    } 
    return null
}

// alternative takes an array for unicode reasons
function indexIntoAlternative(inputchar, basestr, alternativestr) {
    if(basestr.includes(inputchar)) {
        return alternativestr[basestr.indexOf(inputchar)]
    } 
    return null
}

function consumeChar(char, consume) {
    if (char == consume) {
        return consume
    }
    return null
}

function matchAll(filterArrayBuilder, input) {
let text = ""
        for(let i=0;i<input.length;i++){
            // run all the checks, null if failed
            // if its null then remove from the list of candidates
            // grab the first item of the candidates (should be only one)
            // then finally, add it to the final output
            let matched = filterArrayBuilder(input[i]).filter((value) => {return value != null})[0]
            if(!matched) {
                errorel.textContent = `Invalid character in input: ${input[i]}.`
                return ""
            } else {
                text += matched
            }
        }
        return text
}

let handlers = {
    "regind": (input) => {
        return matchAll((char) => {
            return [
                replaceIfInStr(NUMBERS, char, `:number_${char}: `),
                replaceIfInStr(ALPHALOWERUPPER, char, `:regional_indicator_${char}: `),
                replaceIfInStr(" ", char, "   "),
                replaceIfInStr("?", char, ":question: "),
                replaceIfInStr("!", char, ":exclamation: ")
            ]
        }, input)
    },
    "gothic": (input) => {
        return matchAll((char) => {
            return [
                consumeChar(char, " "),
                indexIntoAlternative(char, ALPHALOWERUPPER, ALPHALOWERUPPERGOTHIC)
            ]
        }, input)
    },
    "cursive": (input) => {
        return matchAll((char) => {
            return [
                consumeChar(char, " "),
                indexIntoAlternative(char, ALPHALOWERUPPER, ALPHALOWERUPPERCURSIVE)
            ]
        }, input)
    }
}


submitbtn.addEventListener("click", ()=>{
    if(!handlers[optionlist.value]) {
        errorel.textContent = "Invalid option selected."
        return
    }

    errorel.textContent = ""
    outputel.value = handlers[optionlist.value](inputel.value)
    
})