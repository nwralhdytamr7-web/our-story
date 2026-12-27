
const messages = [
  "ميجو قلب بنوتو ❤️",
  "قلب ماما يا ميجو 💗",
  "ميجو أبو نور 🥹",
  "مجاميجو عمر نور وحياتها ❤️",
  "متتغيرش عليا 🙄😂",
  "بحبك يا مجاميجو 💕",
  "معصبني دايمًا بس ماليش غيرك 😂❤️",
  "بحبك بقى 💗",
  "كمل كمل بحبك برضو 😂",
  "يا حتة من قلبي يا ميجو ❤️",
  "ميجو بتاع نور وبس 😂",
  "يا أجمل صدفة في حياتي 💍",
  "نور اختارت ميجو ومش ندمانة ❤️",
  "أنت الحكاية وأحلى تفاصيلها 💕",
  "يا رب أفضل أشوفك مبسوط دايمًا",
  "قلبي اختار أمجد ومش عايز غيره ❤️",
  "يا رخم يا حبيبي 😂",
  "متعصبنيش بقى يا مجاميجو 🙄",
  "حتى وأنت رخم بحبك 😂",
  "كفاية شقاوة يا ميجو",
  "أنت وجع دماغي المفضل ❤️",
  "زعلك ممنوع وضحكتك مطلوبة 💗",
  "هتجنني بس بحبك برضو 😂",
  "أمجد سند نور ❤️",
  "وجودك فارق معايا أكتر ما تتخيل",
  "نفسي نفضل نحكي لبعض كل حاجة 💌",
  "كل يوم معاك ذكرى جديدة",
  "مهما اتخانقنا نرجع نضحك تاني 😂",
  "ربنا يديم وجودك في حياتي ❤️",
  "لسه عندي معاك ذكريات كتير نفسي أعيشها 💍"
];

let currentMessage = 0;
let lastScroll = 0;
let lastPopup = 0;

function nextMemory() {
    const messageBox = document.getElementById("surprise-message");
    if (!messageBox) return;

    messageBox.style.opacity = "0";

    setTimeout(() => {
        messageBox.textContent = messages[currentMessage];
        messageBox.style.opacity = "1";
        currentMessage = (currentMessage + 1) % messages.length;
    }, 250);
}

// نبضتان هاديتان وناعمتان
function playHeartbeat() {
    const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) return;

    const audio = new AudioContextClass();

    audio.resume().then(() => {
        const master = audio.createGain();
        master.gain.value = 1.5;
        master.connect(audio.destination);

        function beat(time, volume) {
            const osc = audio.createOscillator();
            const gain = audio.createGain();

            osc.type = "sine";
            osc.frequency.setValueAtTime(65, time);
            osc.frequency.exponentialRampToValueAtTime(42, time + 0.18);

            gain.gain.setValueAtTime(0.001, time);
            gain.gain.quadraticRampToValueAtTime(volume, time + 0.07);
            gain.gain.exponentialRampToValueAtTime(0.001, time + 0.38);

            osc.connect(gain);
            gain.connect(master);

            osc.start(time);
            osc.stop(time + 0.4);
        }

        const now = audio.currentTime;

        beat(now, 0.8);
        beat(now + 0.24, 0.9);

        setTimeout(() => {
            audio.close();
        }, 1200);

    }).catch(error => {
        console.log("تعذر تشغيل الصوت:", error);
    });
}

function showLoveMessage() {
    const now = Date.now();

    if (now - lastPopup < 1800) return;
    lastPopup = now;

    const message = document.createElement("div");
    message.className = "love-pop";
    message.textContent =
        messages[Math.floor(Math.random() * messages.length)];

    message.style.left = (10 + Math.random() * 55) + "vw";
    message.style.top = (15 + Math.random() * 60) + "vh";

    document.body.appendChild(message);

    playHeartbeat();

    setTimeout(() => message.remove(), 3000);
}

document.addEventListener("click", (event) => {
    if (
        event.target.closest("button") ||
        event.target.closest("a") ||
        event.target.closest(".photo-placeholder") ||
        event.target.closest(".chat-photo")
    ) {
        showLoveMessage();
    }
});

window.addEventListener("scroll", () => {
    const currentScroll = window.scrollY;

    if (Math.abs(currentScroll - lastScroll) > 350) {
        showLoveMessage();
        lastScroll = currentScroll;
    }
});

function createFloatingHeart() {
    const heart = document.createElement("div");
    heart.className = "floating-heart";

    const hearts = ["❤️", "💕", "💗", "💖", "💓"];
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];

    heart.style.left = Math.random() * 95 + "vw";
    heart.style.animationDuration = (4 + Math.random() * 3) + "s";

    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 7500);
}

function openLetter() {
    const letter = document.getElementById("letter-content");

    if (letter) {
        letter.style.display = "block";

        letter.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                const heart = document.createElement("div");
                heart.className = "floating-heart";
                heart.textContent =
                    ["❤️", "💕", "💗", "💖"][Math.floor(Math.random() * 4)];

                heart.style.left = (20 + Math.random() * 60) + "vw";
                heart.style.top = (20 + Math.random() * 60) + "vh";

                document.body.appendChild(heart);
                setTimeout(() => heart.remove(), 5000);
            }, i * 180);
        }
    }
}

function updateEngagementCounter() {
    const engagementDate = new Date(2026, 3, 4, 0, 0, 0);
    const now = new Date();

    let difference = now - engagementDate;
    if (difference < 0) difference = 0;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}

updateEngagementCounter();
setInterval(updateEngagementCounter, 1000);
