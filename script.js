// Plain-English 10-Room Quiz Database with custom flavor quotes for the banner hook
const gameLevels = [
    {
        id: 1,
        name: "Password Room",
        threat: "Guessing Secrets",
        quote: "An ancient digital dungeon chamber. Crack the encryption runic locks before bad actors brute-force entry.",
        questions: [
            { q: "Someone wants to try guessing your password to look at your pictures. What makes it impossible for them?", a: ["Using a long phrase with letters, numbers, and symbols", "Using the name of your pet animal", "Using your favorite food name with a '1' at the end"], correct: 0 },
            { q: "How fast can a computer guess a simple, short password made of just 6 lowercase letters?", a: ["It takes many years", "It takes about a week", "Almost instantly"], correct: 2 },
            { q: "Where is the best place to keep track of multiple different, complicated passwords?", a: ["Written inside a hidden app built for storing passwords securely", "Saved inside a blank text document on your computer home screen", "Written on a sticky note attached to the side of your monitor"], correct: 0 }
        ]
    },
    {
        id: 2,
        name: "Fake Links",
        threat: "Deceptive Messages",
        quote: "Mirage mirrors line the walls. Dissect hidden file parameters to separate safety scrolls from phishing illusions.",
        questions: [
            { q: "You receive a text saying your online account is blocked. It tells you to click 'http://log-in-verify-now.net'. What do you do?", a: ["Trust it if the official company logo color looks correct", "Do not click it; go check the real official website directly instead", "Type your password quickly to fix the block"], correct: 1 },
            { q: "Why do scammers send urgent messages claiming you won a free prize or owe money?", a: ["They want to clean your screen data maps", "They want to scare or trick you into giving away personal details", "They want to give you a genuine website discount coupon"], correct: 1 },
            { q: "An unknown file arrives in an email labeled 'homework_grades.pdf.exe'. What is the danger?", a: ["It is a regular safe reading paper document", "It looks like a text file but is actually a hidden app that could infect your device", "It automatically calculates your school scores"], correct: 1 }
        ]
    },
    {
        id: 3,
        name: "Oversharing",
        threat: "Public Profiles",
        quote: "Every echo here is broadcast to the world outside the academy walls. Guard your true identifiers carefully.",
        questions: [
            { q: "You post a clear picture of your plane ticket online showing your full name, barcode, and flight time. Why is this bad?", a: ["Strangers can see your information to change or cancel your trip", "Nothing bad can happen, it's just a travel picture", "Your phone camera will lose resolution metrics"], correct: 0 },
            { q: "What can a stranger online do if they collect small public details about you from your social media feed?", a: ["They can change your internet browser colors", "They can design a custom scam message that looks perfectly real to you", "They can clean your temporary files folder remotely"], correct: 1 },
            { q: "Which piece of information is perfectly safe to post publicly on an online bio page?", a: ["Your home street address and phone number", "Your favorite cartoon character or mythical creature", "The map of your classroom seat locations"], correct: 1 }
        ]
    },
    {
        id: 4,
        name: "Device Lockouts",
        threat: "Held for Ransom",
        quote: "A room frozen in data-encrypting crystalline ice. Defuse ransomware traps before memory systems lock up.",
        questions: [
            { q: "A screen pops up saying all your personal pictures are locked, and you must pay $200 to get them back. What happened?", a: ["Your computer is running a regular system cleanup task", "Your device caught a virus that holds files for ransom", "Your internet connection is temporarily running slow"], correct: 1 },
            { q: "How do you protect your favorite memories from being permanently locked by a device virus?", a: ["Keep copies stored on a separate backup drive that isn't always plugged in", "Manually rename your picture titles with random numbers", "Turn your screen brightness settings down low"], correct: 0 },
            { q: "If your computer catches a file-locking virus, what should you do right away?", a: ["Pay the stranger immediately without telling anyone", "Unplug your device from the internet or home network to stop it from spreading", "Turn your machine on and off 50 times in a row"], correct: 1 }
        ]
    },
    {
        id: 5,
        name: "Public Wi-Fi",
        threat: "Unsecured Snooping",
        quote: "Whispering cross-currents stream through this hall. Construct secure VPN paths before transmitting codes.",
        questions: [
            { q: "You connect to a free public Wi-Fi network at a local shop. Who might be able to watch what you type?", a: ["Anyone else connected to that same public network using snooping tools", "Nobody, all public networks are perfectly guarded automatically", "Only your wireless router company manager"], correct: 0 },
            { q: "What simple app helps wrap your internet data in a protective tunnel when using public Wi-Fi?", a: ["A secure tunnel network called a VPN", "A standard spreadsheet calculation tool", "A browser cookies cleaning window tool"], correct: 0 },
            { q: "How can you tell if a website encrypts your connection so people on public networks can't read it?", a: ["The web page background color turns a dark green layout shade", "The website link address starts with HTTPS and shows a tiny closed padlock icon", "The page features a lot of flashing image banners"], correct: 1 }
        ]
    },
    {
        id: 6,
        name: "Phone Scams",
        threat: "Text Message Tricks",
        quote: "A swarm of carrier owls carrying forged missives. Spot the simulated notifications before opening them.",
        questions: [
            { q: "You get a random text saying a package delivery failed and you need to pay $2 to fix it via a link. This trick is called:", a: ["A text phishing scam (Smishing)", "A simple device hardware breakdown error", "An automatic wireless upgrade notice"], correct: 0 },
            { q: "Why do scammers prefer sending text messages directly to personal phones instead of emails?", a: ["People check their phone texts much faster and trust them more easily", "Phone messages can't hold text links", "Cellular networks are completely free for global wizarding channels"], correct: 0 },
            { q: "What should you do if an unknown number sends you a text asking you to verify a delivery link?", a: ["Forward the message to everyone in your contact list matrix", "Ignore it and block the sender without clicking any links", "Click the web link to see what the delivery box looks like"], correct: 1 }
        ]
    },
    {
        id: 7,
        name: "Open Doors",
        threat: "Unprotected Ports",
        quote: "Cracked castle gates expose deep framework internals. Summon custom firewall barriers to secure the entry vectors.",
        questions: [
            { q: "If a network engineer leaves a connection channel open and unmonitored to the public internet, what happens?", a: ["Bad actors can scan for it to sneak into the system files", "The device battery charges up much faster than normal", "The website fonts load at an accelerated speed rate"], correct: 0 },
            { q: "What standard shield software monitors and blocks unwanted traffic coming into a device?", a: ["A system Firewall barrier", "An image layout styling element", "A basic text box component code script"], correct: 0 },
            { q: "What does a scanning tool search for when looking at a network terminal setup?", a: ["Broken links on common web pages", "Open communication channels that are unprotected and vulnerable to entry", "The total amount of electricity running through the computer cords"], correct: 1 }
        ]
    },
    {
        id: 8,
        name: "Fake Faces",
        threat: "AI & Deepfakes",
        quote: "Shape-shifting shadows attempt to mimic your close allies. Trust your internal verification mechanisms.",
        questions: [
            { q: "A friend calls you on video chat asking for money, but their voice sounds like a robot and their mouth moves weirdly. This could be:", a: ["A computer-generated fake face video (Deepfake) trap", "A simple standard low internet signal drop", "An automatic sound card notification update alert"], correct: 0 },
            { q: "How do you protect yourself if a message from a family member sounds weird or asks for a strange favor?", a: ["Just do what they ask immediately to prevent any issues", "Call or contact them through a different trusted channel to double-check", "Delete your computer's internet browser program maps"], correct: 1 },
            { q: "What are social engineering and trickster spells trying to exploit?", a: ["Normal human emotions like trust, fear, or urgency", "The central graphics memory card storage unit directly", "The structural font styles inside a web sheet application"], correct: 0 }
        ]
    },
    {
        id: 9,
        name: "Secret Downloads",
        threat: "Background Injections",
        quote: "Ghost scripts hidden behind standard imagery portals. Block background code before it targets system drives.",
        questions: [
            { q: "You browse onto a sketchy gaming forum site and a download suddenly starts in the background without you clicking anything. This is:", a: ["An automated hidden download attack", "A completely standard image folder save task", "A routine computer operating system optimization run"], correct: 0 },
            { q: "How do you protect your device apps from being tricked by hidden background web scripts?", a: ["Keep your device browser and security tools fully updated to fix system gaps", "Set your computer monitor screen to a lower frame refresh rate", "Never clear your search history cookies folder logs"], correct: 0 },
            { q: "What does an antivirus shield do when a malicious web link tries to save an unsafe file?", a: ["It matches the font colors to your desktop layout options", "It identifies the bad file pattern signature and blocks it immediately", "It counts the margins of the page blocks"], correct: 1 }
        ]
    },
    {
        id: 10,
        name: "Double Locks",
        threat: "Multi-Factor Protection",
        quote: "The final vault room. Bind structural authorization parameters to build an impenetrable terminal matrix.",
        questions: [
            { q: "An attacker somehow steals your password string accurately. What stops them from logging into your account?", a: ["Having a second lock code sent to your phone (Two-Factor Logins)", "A hidden text code label rule script inside the app layout", "A bright high-contrast monitor color setting adjustment"], correct: 0 },
            { q: "Which secondary lock choice provides the absolute best defense structure?", a: ["A plain text SMS mobile message notification line", "A physical security key token or a dedicated authenticator app code", "An email notification update copy link chain"], correct: 1 },
            { q: "An app notification pops up asking 'Are you trying to log in right now?' from another country when you are at school. What do you do?", a: ["Click 'Yes' just to get the annoying alert off your screen layout window", "Click 'No' instantly to block them and change your master password key", "Leave the alert sitting on your screen forever"], correct: 1 }
        ]
    }
];

// Active State Variables
let playerProgress = 1; 
let points = 0;
let selectedLvl = null;
let currentQIndex = 0;

// Element Target Hooks
const mapContainer = document.getElementById('map-nodes-container');
const mapView = document.getElementById('map-view');
const quizView = document.getElementById('quiz-view');
const victoryView = document.getElementById('victory-view');
const quoteBanner = document.getElementById('dynamic-academy-quote');

const quizTitle = document.getElementById('quiz-title');
const quizSubtitle = document.getElementById('quiz-subtitle');
const questionText = document.getElementById('question-text');
const questionCounter = document.getElementById('question-counter');
const answersContainer = document.getElementById('answers-container');

const rankBadge = document.getElementById('wizard-rank');
const pointsBadge = document.getElementById('house-points');
const stageProgressBadge = document.getElementById('stage-progress');
const toastElement = document.getElementById('spell-toast');
const starfieldContainer = document.getElementById('starfield-container');

// Random Location Twinkling Star Generator Layout Function
function generateRandomStars() {
    starfieldContainer.innerHTML = "";
    const totalStarsCount = 75; 
    for(let i = 0; i < totalStarsCount; i++) {
        const starNode = document.createElement('div');
        starNode.className = "magical-star";
        
        const dimensionSize = Math.floor(Math.random() * 4) + 2; 
        const randomTopPosition = Math.random() * 100;
        const randomLeftPosition = Math.random() * 100;
        const staggeredDelayOffset = Math.random() * 4; 

        starNode.style.width = `${dimensionSize}px`;
        starNode.style.height = `${dimensionSize}px`;
        starNode.style.top = `${randomTopPosition}%`;
        starNode.style.left = `${randomLeftPosition}%`;
        starNode.style.animationDelay = `${staggeredDelayOffset}s`;

        starfieldContainer.appendChild(starNode);
    }
}

// Browser Sound Synthesizer Node
function playAudioTone(isCorrect) {
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        oscillator.connect(gainNode); gainNode.connect(audioCtx.destination);
        
        oscillator.frequency.setValueAtTime(isCorrect ? 580 : 180, audioCtx.currentTime);
        if(!isCorrect) oscillator.frequency.linearRampToValueAtTime(80, audioCtx.currentTime + 0.2);
        gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);
        gainNode.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.2);
        oscillator.start(); oscillator.stop(audioCtx.currentTime + 0.2);
    } catch(e) {}
}

function castToast(msg) {
    toastElement.innerText = msg;
    toastElement.classList.replace('opacity-0', 'opacity-100');
    toastElement.classList.replace('translate-y-10', 'translate-y-0');
    setTimeout(() => {
        toastElement.classList.replace('opacity-100', 'opacity-0');
        toastElement.classList.replace('translate-y-0', 'translate-y-10');
    }, 1800);
}

function determineRank() {
    if (points >= 270) return "CyberWitch / Wizard 🧙✨";
    if (points >= 210) return "Castle Auror 🦅";
    if (points >= 150) return "Prefect Protector 🎖️";
    if (points >= 90) return "Third-Year Student 🔮";
    if (points >= 30) return "Squib Survivor 🧹";
    return "Muggle 🎒";
}

// Draw 10 Card Matrix Elements Across the Window View with distinct high-contrast lock states
function renderMaraudersMap() {
    mapContainer.innerHTML = "";
    
    // Dynamically update the banner message based on the highest unlocked current level
    const currentActiveLevel = gameLevels.find(l => l.id === playerProgress);
    if (currentActiveLevel) {
        quoteBanner.innerText = `"${currentActiveLevel.quote}" Select an unlocked Castle Room to clear out the malicious dark hexes.`;
    } else {
        quoteBanner.innerText = `"I solemnly swear that I am up to no digital good." Select an unlocked Castle Room to clear out the malicious dark hexes.`;
    }

    gameLevels.forEach(lvl => {
        const isUnlocked = lvl.id <= playerProgress;
        const isBeaten = lvl.id < playerProgress;
        
        let cardDesignStyles = "";
        let shieldStatus = "🔒 LOCKED";
        
        if (isBeaten) {
            cardDesignStyles = "bg-emerald-950/60 border-2 border-emerald-500/80 text-emerald-200 cursor-pointer shadow-lg shadow-emerald-950/40";
            shieldStatus = "⭐ CLEAR";
        } else if (isUnlocked) {
            cardDesignStyles = "bg-amber-900/20 border-2 border-amber-500 text-white cursor-pointer hover:bg-amber-800/30 shadow-md shadow-amber-900/30";
            shieldStatus = "⚡ UNLOCKED";
        } else {
            cardDesignStyles = "bg-slate-900/80 text-slate-500 border-2 border-slate-800/90 cursor-not-allowed opacity-60 shadow-inner";
        }

        const cardMarkup = `
            <button ${isUnlocked ? `onclick="startLevel(${lvl.id})"` : 'disabled'} class="p-5 rounded-2xl flex flex-col justify-between text-left transition-all duration-150 active:scale-[0.98] min-h-[150px] w-full group ${cardDesignStyles}">
                <div class="w-full">
                    <div class="flex justify-between items-center w-full mb-2">
                        <span class="text-[10px] uppercase font-mono tracking-widest opacity-60">Room 0${lvl.id}</span>
                        <span class="text-[9px] font-mono px-2 py-0.5 rounded-md bg-black/50 border border-slate-800/50 font-bold">${shieldStatus}</span>
                    </div>
                    <h3 class="text-base font-black tracking-wide group-hover:text-amber-300 transition-colors break-words">${lvl.name}</h3>
                </div>
                <span class="text-[11px] font-medium opacity-80 italic mt-3 block truncate w-full">Target: ${lvl.threat}</span>
            </button>
        `;
        mapContainer.insertAdjacentHTML('beforeend', cardMarkup);
    });

    rankBadge.innerText = determineRank();
    pointsBadge.innerText = `${points} XP`;
    stageProgressBadge.innerText = `${playerProgress} / 10`;
}

window.startLevel = function(lvlID) {
    selectedLvl = gameLevels.find(l => l.id === lvlID);
    currentQIndex = 0;
    
    mapView.classList.add('hidden');
    victoryView.classList.add('hidden');
    quizView.classList.remove('hidden');

    quizTitle.innerText = `Room ${selectedLvl.id}: ${selectedLvl.name}`;
    quizSubtitle.innerText = `Threat Vector: ${selectedLvl.threat}`;
    
    renderQuestion();
};

window.showMapView = function() {
    quizView.classList.add('hidden');
    victoryView.classList.add('hidden');
    mapView.classList.remove('hidden');
    renderMaraudersMap();
};

function renderQuestion() {
    answersContainer.innerHTML = "";
    const activeQuestion = selectedLvl.questions[currentQIndex];
    
    questionCounter.innerText = `Challenge Task ${currentQIndex + 1} of 3`;
    questionText.innerText = activeQuestion.q;

    activeQuestion.a.forEach((choiceText, idx) => {
        const itemMarkup = `
            <button onclick="submitAnswer(${idx})" class="w-full text-left bg-slate-950 hover:bg-amber-950/30 border border-slate-800 hover:border-amber-500/60 p-3 rounded-xl text-xs font-medium text-amber-100/90 transition-all duration-100">
                ${idx + 1}. ${choiceText}
            </button>
        `;
        answersContainer.insertAdjacentHTML('beforeend', itemMarkup);
    });
}

window.submitAnswer = function(chosenIdx) {
    const activeQuestion = selectedLvl.questions[currentQIndex];
    
    if (chosenIdx === activeQuestion.correct) {
        points += 10;
        playAudioTone(true);
        castToast("✨ Hex Displaced! +10 Magic Points.");
    } else {
        playAudioTone(false);
        castToast("❌ Shield Broken! System Compromised.");
    }

    currentQIndex++;
    
    if (currentQIndex < selectedLvl.questions.length) {
        renderQuestion();
    } else {
        if (selectedLvl.id === playerProgress && playerProgress < 10) {
            playerProgress++;
        }
        
        if (selectedLvl.id === 10 && currentQIndex === 3) {
            showVictoryScreen();
        } else {
            showMapView();
        }
    }
};

function showVictoryScreen() {
    quizView.classList.add('hidden');
    mapView.classList.add('hidden');
    victoryView.classList.remove('hidden');

    document.getElementById('final-rank-card').innerText = determineRank();
    document.getElementById('final-score-card').innerText = `Total Score: ${points} / 300 Points`;
}

window.customUnlockAllRooms = function() {
    playerProgress = 10;
    renderMaraudersMap();
};

window.restartAcademy = function() {
    playerProgress = 1;
    points = 0;
    showMapView();
};

// Core Setup Boot Execution Loops
generateRandomStars();
renderMaraudersMap();