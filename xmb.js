function showMessage(title, message) {
	document.getElementById("dlgtxt").textContent = message;
	document.getElementById("dlgheader").textContent = title;
	document.getElementById("dlg").show();
}

XMB = [
	{
		name: "Home",
		icon: "Home.png",
		items: [
			{
				name: "Use Arrow keys and Enter to navagate<br>Mousewheel is also supported",
				icon: "Controller.png",
			},
			{
				name: "Guestbook",
				icon: "Guestbook.png",
				action: () => {
					window.location = "./guestbook.html";
				},
			},
		],
	},
	{
		name: "Music",
		icon: "Music.png",
		items: [
			{
				name: "Stop Music",
				icon: "Setting.png",
				action: () => {
					pauseVid()
				},
			},
			{
				name: "Quazar - Hybrid Song",
				icon: "Music.png",
				action: () => {
					playVidById("Cn3zPyLAqhU")
				},
			},
			{
				name: "Sin Project - Drugs",
				icon: "music/Sin Project - Drugs.jpg",
				action: () => {
					playVidById("arj2HWaiQvw")
				},
			},
			{
				name: "DST - Blam",
				icon: "music/DST - Blam.png",
				action: () => {
					playVidById("XS4EDx-eiZc")
				},
			},
			{
				name: "Pokémon OST - Driftveil City",
				icon: "music/Pokémon OST - Driftveil City.jpg",
				action: () => {
					playVidById("REJJxymwUa4")
				},
			},
			{
				name: "LazyTown - We Are Number One",
				icon: "music/LazyTown - We Are Number One.png",
				action: () => {
					playVidById("PfYnvDL0Qcw")
				},
			},
			{
				name: "NeomatrixCLT & Feedroise - We Didn't Start This Website",
				icon: "music/NeomatrixCLT & Feedroise - We Didn't Start This Website.png",
				action: () => {
					playVidById("mnU6xi5Xqlg")
				},
			},
			{
				name: "Tatsh & NAOKI - RED ZONE (Long Version)",
				icon: "music/Tatsh & NAOKI - RED ZONE (Long Version).jpg",
				action: () => {
					playVidById("svcwONrLRdQ")
				},
			},
			{
				name: "DJ Freak - DJ Eban",
				icon: "Music.png",
				action: () => {
					playVidById("fo0A31MayT8")
				},
			},
			{
				name: "NIGHTkilla - Nine Circles",
				icon: "music/NIGHTkilla - Nine Circles.jpg",
				action: () => {
					playVidById("2ftEN3CzbuE")
				},
			},
			{
				name: "Karsten Koch - Aryx",
				icon: "Music.png",
				action: () => {
					playVidById("u35crz9xZG4")
				},
			},
		],
	},
	{
		name: "Things",
		icon: "Controller.png",
		items: [
			{
				name: "Checker",
				action: () => {
					window.location = "./creations/checker/index.html";
				},
				desc: "A checkerboard",
				icon: "things/Checker.png",
			},
			{
				name: "Emergency Checkatrade",
				action: () => {
					window.location =
						"./creations/emmergencycheckatrade/index.html";
				},
				desc: "An emergency checkatrade button for when you need to check your trades",
				icon: "things/Emergency Checkatrade.png",
			},
			{
				name: "Evil Spotify",
				action: () => {
					window.location = "./creations/evilspotify/index.html";
				},
				desc: "It's evil!",
				icon: "things/Evil Spotify.png",
			},
			{
				name: "Premium",
				action: () => {
					window.location = "./creations/premium/index.html";
				},
				desc: "Pay for premium ui?",
				icon: "things/Premium.png",
			},
			{
				name: "Shop bing bong simulator",
				action: () => {
					window.location = "./creations/shopbingbong/index.html";
				},
				desc: "Every bing bong 2¢",
				icon: "things/Shop bing bong simulator.png",
			},
			{
				name: "Spring Field Police Dept",
				action: () => {
					window.location =
						"./creations/springfieldpolicedepartment/index.html";
				},
				desc: "Simpsons",
				icon: "things/Spring Field Police Dept.png",
			},
			{
				name: "Zooming Text Maker",
				action: () => {
					window.location = "./creations/zoommaker/index.html";
				},
				desc: "YTMND throwback",
				icon: "things/3D Text Maker.png",
			},
			{
				name: "Text font generator",
				action: () => {
					window.location = "./creations/textfont/index.html";
				},
				desc: "Turn text into different fonts",
				icon: "Controller.png",
			},
		],
	},
	{
		name: "Buttons",
		icon: "HandCursor.png",
		items: [
			{
				name: "Web rating: PG",
				icon: "../buttons/Censor_PGc.gif",
				action: () => {
					window.location = "https://www.mabsland.com/Adoption.html";
				},
			},
			{
				name: "Say no to web 3; keep the web free!",
				icon: "../buttons/roly-saynotoweb3.gif",
				action: () => {
					window.location = "https://yesterweb.org/no-to-web3/";
				},
			},
			{
				name: "Internet Explorer is EVIL",
				icon: "../buttons/EvilExplorer.gif",
				action: () => {
					window.location = "http://toastytech.com/evil/";
				},
			},
			{
				name: "Are you tired of this new Internet yet? Time to Get TheOldNet!",
				icon: "../buttons/theoldnetanimblur2.gif",
				action: () => {
					window.location = "http://www.theoldnet.com/#frombadge";
				},
			},
			{
				name: "The Onion",
				icon: "../buttons/theonion.gif",
				action: () => {
					window.location = "https://theonion.com";
				},
			},
			{
				name: "Steam",
				icon: "../buttons/steam.gif",
				action: () => {
					window.location = "https://store.steampowered.com";
				},
			},
			{
				name: "Get Firefox",
				icon: "../buttons/firefoxget.gif",
				action: () => {
					window.location = "https://www.firefox.com/";
				},
			},
			{
				name: "uBlock NOW",
				icon: "../buttons/ubonow.gif",
				action: () => {
					window.location = "https://github.com/gorhill/uBlock";
				},
			},
			{
				name: "Wiby Search",
				icon: "../buttons/wiby.gif",
				action: () => {
					window.location = "https://www.wiby.me";
				},
			},
			{
				name: "Powered by Dr. Pepper",
				icon: "../buttons/drpepper.gif",
				action: () => {
					window.location = "https://www.drpepper.com/";
				},
			},
			{
				name: "Internet Archive",
				icon: "../buttons/netarchive.gif",
				action: () => {
					window.location = "https://www.archive.org/";
				},
			},
		],
	},
	{
		name: "Links",
		icon: "Link.png",
		items: [
			{
				name: "WebXash",
				action: () => {
					window.location = "https://x8bitrain.github.io/webXash";
				},
				desc: "Half - Life and CS:1.6 on web. You need to buy Half - Life to play the full thing. \nBut you can play uplink and the demo.",
				icon: "links/WebXash.png",
			},
			{
				name: "SMB 1 scratch",
				action: () => {
					window.location =
						"https://scratch.mit.edu/projects/425822460";
				},
				desc: "Super Mario Bros 1 on Scratch. Very impressive port!",
				icon: "links/SMB 1 Scratch.png",
			},
			{
				name: "Classicube",
				action: () => {
					window.location = "https://www.classicube.net";
				},
				desc: "Minecraft Classic reverse engineered. What do I even need to say?",
				icon: "links/Classicube.png",
			},
			{
				name: "Happy Wheels",
				action: () => {
					window.location =
						"https://totaljerkface.com/happy_wheels.tjf";
				},
				desc: "Classic physics obstacle course game. \n (Warning: Cartoony blood and guts)",
				icon: "links/Happy Wheels.png",
			},
			{
				name: "Infinite Craft",
				action: () => {
					window.location = "https://neal.fun/infinite-craft";
				},
				desc: "Craft anything and everything you can think of.",
				icon: "links/Infinite Craft.png",
			},
			{
				name: "Krunker.io",
				action: () => {
					window.location = "https://krunker.io";
				},
				desc: "Blocky FPS game.",
				icon: "links/Krunker.png",
			},
		],
	},
    {
        name: "Rings",
        icon: "WWW.png",
        items: [
            {
                name: ` <span>
<a href="https://baccyflap.com/noai/?prv&s=hgh" target="_top">« prev</a> |
<a href="https://baccyflap.com/noai" target="_blank">no ai webring</a>
<a style="font-size:60%" href="https://baccyflap.com/noai/?rnd" target="_top">(random)</a> |
<a href="https://baccyflap.com/noai/?nxt&s=hgh" target="_top">next »</a>
</span>`,
            icon: "WWW.png",
            },
            {
                name: ` <span>
<a href="https://hotlinewebring.club/home-gihub/next" target="_top">« prev</a> |
<a href="https://hotlinewebring.club/" target="_blank">Hotline Webring</a> |
<a href="https://hotlinewebring.club/home-gihub/previous" target="_top">next »</a>
</span>`,
                icon: "WWW.png"
            },
            {
                name: `<!-- CDRING START -->
<div id='cdr'>
<script type="text/javascript" src="https://cdring.neocities.org/cdring/onionring-variables.js"></script>
<script type="text/javascript" src="https://cdring.neocities.org/cdring/onionring-widget.js"></script>
    </div>
<!-- CDRING END -->`,
                icon: "WWW.png"
            }
        ]
    }
];

let tickSound = document.getElementById("tick")
let catItemEls = [];

function makeCatBar(xmb) {
	let barel = document.createElement("header");
	for (let i = 0; i < xmb.length; i++) {
		let cntel = document.createElement("div");
		let el = document.createElement("img");
		el.src = `icons/${xmb[i]["icon"]}`;
		let txt = document.createElement("span");
		txt.textContent = xmb[i]["name"];
		txt.className = "catlabel";
		cntel.appendChild(el);
		cntel.appendChild(txt);
		cntel.className = "caticoncnt";
		barel.appendChild(cntel);
	}
	return barel;
}

function makeSubcatsBar(cat) {
	let barel = document.createElement("section");
	for (let i = 0; i < cat["items"].length; i++) {
		let cntel = document.createElement("div");
		let el = document.createElement("img");
		el.src = `icons/${cat["items"][i]["icon"]}`;
		let txtc = document.createElement("span");
		let txt = document.createElement("span");
		txt.innerHTML = cat["items"][i]["name"];
		txtc.className = "itemlabel";
		txtc.appendChild(txt)
		if (cat["items"][i]["desc"]) {
			let desc = document.createElement("span");
			desc.className = "itemdesc";
			desc.innerText = `\n${cat["items"][i]["desc"]}`;
			txtc.appendChild(desc);
		}
		cntel.appendChild(el);
		cntel.appendChild(txtc);
		cntel.className = "subcaticoncnt";
		barel.appendChild(cntel);
	}
	return barel;
}

let activecat = 0;
let activesubcat = 0;
let shiftheld = false;
let container = document.createElement("div");
let catbar = makeCatBar(XMB);
let subcatChangeDiff = 0;
let subcatsbart = document.createElement("div");
subcatsbart.className = "subcatbar";
container.className = "container";

container.appendChild(catbar);
for (let i = 0; i < XMB.length; i++) {
	let el = makeSubcatsBar(XMB[i]);
	catItemEls.push(el);
	subcatsbart.appendChild(el);
}
container.appendChild(subcatsbart);

function renderSubs() {
	for (let i = 0; i < XMB.length; i++) {
		if (i == activecat) {
			catItemEls[i].style =
				`top: ${-1.5 + -5 * activesubcat}rem;`;
			catItemEls[i].classList = "active"
		} else {
			catItemEls[i].classList = ""
		}
	}
}

function renderSubItems() {
	for (let i = 0; i < XMB[activecat]["items"].length; i++) {
		if (i < activesubcat) {
			catItemEls[activecat].childNodes[i].classList =
				"subcaticoncnt fade";
		} else if (i == activesubcat) {
			catItemEls[activecat].childNodes[i].classList =
				"subcaticoncnt active";
		}else if (i == activesubcat + 1) {
			catItemEls[activecat].childNodes[i].classList = "subcaticoncnt afteractive";
		} else {
			catItemEls[activecat].childNodes[i].classList = "subcaticoncnt";
		}
	}
}

function setCatbarPos() {
	catbar.style.left = `${16 + -8 * activecat}rem`;
	catbar.childNodes[activecat].className = "caticoncnt active"
}

window.addEventListener("keyup", (e)=> {
    if (e.key == "Shift") {
        shiftheld = false
    }
})

window.addEventListener("keydown", (event) => {
	let success = false
	catbar.childNodes[activecat].className = "caticoncnt"
	switch (event.key) {
        case "Shift":
            shiftheld = true
            break
		case "ArrowLeft":
			if (activecat > 0) {
				activesubcat = 0;
				activecat--;
				success = true
			}
			break;
		case "ArrowRight":
			if (activecat < XMB.length - 1) {
				activesubcat = 0;
				activecat++;
				success = true
			}
			break;
		case "ArrowUp":
			if (activesubcat > 0) {
				activesubcat--;
				success = true
			}
			break;
		case "ArrowDown":
			if (activesubcat < XMB[activecat]["items"].length - 1) {
				activesubcat++;
				success = true
			}
			break;
		case "Enter":
			let act = XMB[activecat]["items"][activesubcat].action;
			if (act != undefined) {
				act();
			}
			break;
	}

	if (success) {
		tickSound.currentTime = 0
		tickSound.play()
	}
	setCatbarPos();
	renderSubs();
	renderSubItems();
});

window.addEventListener("wheel", (e) => {
	
	if (e.deltaY < 0) {
		if (activesubcat > 0) {
			activesubcat--;
		}
	} else {
		if (activesubcat < XMB[activecat]["items"].length - 1) {
			activesubcat++;
		}
	}
	if (e.deltaX < 0 ||( (shiftheld && e.deltaY) < 0 && e.deltaY!=0)) {
		catbar.childNodes[activecat].className = "caticoncnt"
		if (activecat > 0) {
			activecat--;
			activesubcat = 0;
		}
	} else if (e.deltaX > 0 || shiftheld && e.deltaY > 0) {
		catbar.childNodes[activecat].className = "caticoncnt"
		if (activecat < XMB.length - 1) {
			
			activesubcat = 0;
			activecat++;
		}
	}
	setCatbarPos();
	renderSubs();
	renderSubItems();
});

setCatbarPos();
renderSubs();
renderSubItems();
document.body.appendChild(container);
