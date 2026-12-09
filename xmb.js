function showMessage(title, message) {
    document.getElementById("dlgtxt").textContent = message
    document.getElementById("dlgheader").textContent = title
    document.getElementById("dlg").show()
}

XMB = [
    {
        "name": "Home",
        "icon": "Home.png",
        "items": [
            {"name": "Use Arrow keys and Enter to navagate\nMousewheel is also supported", "icon": "Controller.png"},
            {"name": "Guestbook", "icon": "Guestbook.png", "action": ()=>{window.location="./guestbook.html"}}
        ]
    },
    {
        "name": "Things",
        "icon": "Controller.png",
        "items": [
            {"name": "Checker", "action": ()=>{window.location="./creations/checker/index.html"}, "desc": "A checkerboard", "icon": "Controller.png"},
            {"name": "Emergency Checkatrade", "action": ()=>{window.location="./creations/emmergencycheckatrade/index.html"}, "desc": "An emergency checkatrade button for when you need to check your trades", "icon": "Controller.png"},
            {"name": "Evil Spotify", "action": ()=>{window.location="./creations/evilspotify/index.html"}, "desc": "It's evil!", "icon": "Controller.png"},
            {"name": "Premium", "action": ()=>{window.location="./creations/premium/index.html"}, "desc": "Pay for premium ui?", "icon": "Controller.png"},
            {"name": "Shop bing bong simulator", "action": ()=>{window.location="./creations/shopbingbong/index.html"}, "desc": "Every bing bong 2¢", "icon": "Controller.png"},
            {"name": "Spring Field Police Dept", "action": ()=>{window.location="./creations/springfieldpolicedepartment/index.html"}, "desc": "Simpsons", "icon": "Controller.png"},
            {"name": "Zooming Text Maker", "action": ()=>{window.location="./creations/zoommaker/index.html"}, "desc": "YTMND throwback", "icon": "Controller.png"},
            {"name": "Text font generator", "action": ()=>{window.location="./creations/textfont/index.html"}, "desc": "Turn text into different fonts", "icon": "Controller.png"},
        ]
    },
    {
        "name": "Buttons",
        "icon": "HandCursor.png",
        "items": [
            {"name": "Web rating: PG", "icon": "../buttons/Censor_PGc.gif", "action": ()=>{window.location="https://www.mabsland.com/Adoption.html"}},
            {"name": "Say no to web 3; keep the web free!", "icon": "../buttons/roly-saynotoweb3.gif", "action": ()=>{window.location="https://yesterweb.org/no-to-web3/"}},
            {"name": "Internet Explorer is EVIL", "icon": "../buttons/EvilExplorer.gif", "action": ()=>{window.location="http://toastytech.com/evil/"}},
            {"name": "Are you tired of this new Internet yet? Time to Get TheOldNet!", "icon": "../buttons/theoldnetanimblur2.gif", "action": ()=>{window.location="http://www.theoldnet.com/#frombadge"}},
            {"name": "The Onion", "icon": "../buttons/theonion.gif", "action": ()=>{window.location="https://theonion.com"}},
            {"name": "Steam", "icon": "../buttons/steam.gif", "action": ()=>{window.location="https://store.steampowered.com"}},
            {"name": "Get Firefox", "icon": "../buttons/firefoxget.gif", "action": ()=>{window.location="https://www.firefox.com/"}},
            {"name": "uBlock NOW", "icon": "../buttons/ubonow.gif", "action": ()=>{window.location="https://github.com/gorhill/uBlock"}},
            {"name": "Wiby Search", "icon": "../buttons/wiby.gif", "action": ()=>{window.location="https://www.wiby.me"}},
            {"name": "Powered by Dr. Pepper", "icon": "../buttons/drpepper.gif", "action": ()=>{window.location="https://www.drpepper.com/"}},
            {"name": "Internet Archive", "icon": "../buttons/netarchive.gif", "action": ()=>{window.location="https://www.archive.org/"}}
        ]
    }
]




let catItemEls = []

function makeCatBar(xmb) {
    let barel = document.createElement("header")
    for(let i=0;i<xmb.length;i++) {
        let cntel = document.createElement("div")
        let el = document.createElement("img")
        el.src = `icons/${xmb[i]["icon"]}`
        let txt = document.createElement("span")
        txt.textContent = xmb[i]["name"]
        txt.className = "catlabel"
        cntel.appendChild(el)
        cntel.appendChild(txt)
        cntel.className = "caticoncnt"
        barel.appendChild(cntel)
    }
    return barel
}

function makeSubcatsBar(cat) {
    let barel = document.createElement("section")
    for(let i=0;i<cat["items"].length;i++) {
        let cntel = document.createElement("div")
        let el = document.createElement("img")
        el.src = `icons/${cat["items"][i]["icon"]}`
        let txt = document.createElement("span")
        txt.innerText = cat["items"][i]["name"]
        txt.className = "itemlabel"
        cntel.appendChild(el)
        cntel.appendChild(txt)
        cntel.className = "subcaticoncnt"
        barel.appendChild(cntel)
    }
    return barel
}

let activecat = 0;
let activesubcat = 0;

let container = document.createElement("div")
let catbar = makeCatBar(XMB)
let subcatsbart = document.createElement("div")
subcatsbart.className = "subcatbar"
container.className = "container"

container.appendChild(catbar)
    for(let i=0;i<XMB.length;i++) {
        let el = makeSubcatsBar(XMB[i])
        catItemEls.push(el)
        subcatsbart.appendChild(el)
    }
container.appendChild(subcatsbart)

function renderSubs() {
    for(let i=0;i<XMB.length;i++) {
        if(i==activecat) {
            catItemEls[i].style = `opacity: 1;top: ${-0.5+-4*activesubcat}rem`
        } else {
            catItemEls[i].style = "opacity: 0;"
        }
    }
}

function renderSubItems() {
    for(let i=0;i<XMB[activecat]["items"].length;i++) {
        if(i<activesubcat) {
            catItemEls[activecat].childNodes[i].classList = "subcaticoncnt fade"
        } else if (i==activesubcat) {
            catItemEls[activecat].childNodes[i].classList = "subcaticoncnt active"
        } else {
            catItemEls[activecat].childNodes[i].classList = "subcaticoncnt"
        }
      }
}

function setCatbarPos() {
    catbar.style.left = `${16 + -4*activecat}rem`
}

window.addEventListener("keydown", (event) => {
    switch (event.key) {
        case "ArrowLeft":
            if(activecat > 0) {
                activecat--
                activesubcat = 0;
            }
            break;
        case "ArrowRight":  
            if(activecat < XMB.length-1) {
                activesubcat = 0;
                activecat++
            }
            break;
        case "ArrowUp":
            if(activesubcat > 0) {
                activesubcat--
            }
            break;
        case "ArrowDown":
            if(activesubcat < XMB[activecat]["items"].length-1) {
                activesubcat++
            }
            break;
        case "Enter":
            let act = XMB[activecat]["items"][activesubcat].action
            if (act != undefined) {
                act()
            }
            break
    }
    setCatbarPos()
    renderSubs()
    renderSubItems()
})


window.addEventListener('wheel', (e) => {
    if (e.deltaY < 0) {
                    if(activesubcat > 0) {
                activesubcat--
            }
    } else {
            if(activesubcat < XMB[activecat]["items"].length-1) {
                activesubcat++
            }
    }
    if (e.deltaX < 0) {
            if(activecat > 0) {
                activecat--
                activesubcat = 0;
            }
    } else if (e.deltaX> 0) {
            if(activecat < XMB.length-1) {
                activesubcat = 0;
                activecat++
            }
    }
    setCatbarPos()
    renderSubs()
    renderSubItems()
})

setCatbarPos()
renderSubs()
renderSubItems()
document.body.appendChild(container)