function nextPage() {
    document.getElementById('page1').classList.add('hidden');
    document.getElementById('page2').classList.remove('hidden');
}

function showGift(giftId) {
    document.getElementById('page2').classList.add('hidden');
    document.getElementById(giftId).classList.remove('hidden');
}

function backToGifts(currentId) {
    document.getElementById(currentId).classList.add('hidden');
    document.getElementById('page2').classList.remove('hidden');
}

// This makes the "No" button jump away so they can't click it!
function moveNo() {
    const btn = document.getElementById('noBtn');
    const x = Math.random() * (window.innerWidth - btn.offsetWidth);
    const y = Math.random() * (window.innerHeight - btn.offsetHeight);
    btn.style.position = 'absolute';
    btn.style.left = x + 'px';
    btn.style.top = y + 'px';
}