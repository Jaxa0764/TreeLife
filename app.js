// Initialize Telegram WebApp
const tg = window.Telegram.WebApp;
tg.expand();
tg.ready();

// Lucide Icons
lucide.createIcons();

// Particles background
particlesJS("particles-js", {
    "particles": {
        "number": { "value": 80, "density": { "enable": true, "value_area": 800 } },
        "color": { "value": "#00d4ff" },
        "shape": { "type": "circle" },
        "opacity": { "value": 0.5, "random": false },
        "size": { "value": 3, "random": true },
        "line_linked": { "enable": true, "distance": 150, "color": "#00d4ff", "opacity": 0.2, "width": 1 },
        "move": { "enable": true, "speed": 2, "direction": "none", "random": false, "straight": false, "out_mode": "out", "bounce": false }
    },
    "interactivity": {
        "detect_on": "canvas",
        "events": { "onhover": { "enable": true, "mode": "grab" }, "onclick": { "enable": true, "mode": "push" }, "resize": true },
        "modes": { "grab": { "distance": 140, "line_linked": { "opacity": 1 } }, "push": { "particles_nb": 4 } }
    },
    "retina_detect": true
});

// Navigation Logic
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    
    document.getElementById(pageId + '-page').classList.add('active');
    event.currentTarget.classList.add('active');

    if (pageId === 'scanner') {
        startScanner();
    } else {
        stopScanner();
    }

    // Haptic feedback
    if (tg.HapticFeedback) {
        tg.HapticFeedback.impactOccurred('light');
    }
}

// Scanner Logic
let html5QrCode;

function startScanner() {
    html5QrCode = new Html5Qrcode("reader");
    const config = { fps: 10, qrbox: { width: 250, height: 250 } };

    html5QrCode.start(
        { facingMode: "environment" },
        config,
        onScanSuccess
    ).catch(err => {
        console.error("Scanner error:", err);
    });
}

function stopScanner() {
    if (html5QrCode && html5QrCode.isScanning) {
        html5QrCode.stop().then(() => {
            html5QrCode.clear();
        });
    }
}

function onScanSuccess(decodedText, decodedResult) {
    console.log(`Scan result: ${decodedText}`);
    stopScanner();
    
    // Haptic feedback
    if (tg.HapticFeedback) {
        tg.HapticFeedback.notificationOccurred('success');
    }

    showTreeDetail(decodedText);
}

// Tree Data & Detail Logic
const mockTrees = {
    "TL-001": {
        name: "Sharq Chinori",
        sci: "Platanus Orientalis",
        age: "120 yil",
        height: "25 metr",
        desc: "Bu daraxt mintaqamizning eng qadimiy va mahobatli namunalaridan biridir. U nafaqat soya beradi, balki havoni tozalashda ham muhim rol o'ynaydi.",
        loc: "Amir Temur xiyoboni, Toshkent",
        id: "TL-001-X",
        date: "2026-05-07"
    },
    "TL-002": {
        name: "Eman (Dub)",
        sci: "Quercus Robur",
        age: "85 yil",
        height: "18 metr",
        desc: "Eman daraxti o'zining mustahkamligi va uzoq umr ko'rishi bilan mashhur. Bu daraxt mahalliy bioxilma-xillikni qo'llab-quvvatlaydi.",
        loc: "Mustaqillik maydoni, Toshkent",
        id: "TL-002-Y",
        date: "2026-05-07"
    }
};

function showTreeDetail(qrData) {
    // For demo, we show the first mock tree if QR doesn't match
    const tree = mockTrees[qrData] || mockTrees["TL-001"];
    
    document.getElementById('tree-name').innerText = tree.name;
    document.getElementById('tree-sci-name').innerText = tree.sci;
    document.getElementById('tree-age').innerText = tree.age;
    document.getElementById('tree-height').innerText = tree.height;
    document.getElementById('tree-desc').innerText = tree.desc;
    document.getElementById('tree-loc').innerText = tree.loc;
    document.getElementById('tree-qr-id').innerText = tree.id;
    document.getElementById('tree-date').innerText = tree.date;

    document.getElementById('tree-detail').classList.add('open');
}

function closeDetail() {
    document.getElementById('tree-detail').classList.remove('open');
    showPage('scanner'); // Go back to scanner
}

// Handle Telegram BackButton
tg.BackButton.onClick(() => {
    if (document.getElementById('tree-detail').classList.contains('open')) {
        closeDetail();
    } else if (document.getElementById('scanner-page').classList.contains('active')) {
        showPage('home');
    }
});

// Update BackButton visibility
function updateBackButton() {
    if (document.getElementById('tree-detail').classList.contains('open') || 
        document.getElementById('scanner-page').classList.contains('active')) {
        tg.BackButton.show();
    } else {
        tg.BackButton.hide();
    }
}

// Watch for visibility changes
const observer = new MutationObserver(updateBackButton);
observer.observe(document.getElementById('app'), { attributes: true, subtree: true, childList: true });
observer.observe(document.getElementById('tree-detail'), { attributes: true });
