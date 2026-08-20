let userName = "";

function checkAccess() {
    const input = document.getElementById('nameInput');
    const gate = document.getElementById('gatekeeper');
    const container = document.getElementById('mainContainer');
    const title = document.getElementById('dynamicTitle');
    const subText = document.getElementById('dynamicSub');
    const music = document.getElementById('bgMusic');
    
    if (input.value.trim() !== "") {
        userName = input.value.trim();
        
        music.play().catch(e => console.log("Audio play blocked"));
        
        gate.classList.add('fade-out');
        container.classList.add('show');
        
        title.innerHTML = `Happy Birthday, ${userName}! 🎂✨`;
        subText.innerHTML = `Hari ini semesta ikut tersenyum bahagia merayakan pertambahan usiamu yang ke-spesial ini.`;
        
        // Mulai memunculkan kembang api berkala dari bawah ke atas
        setInterval(createFirework, 400);
    } else {
        alert("Namanya diisi dulu dong, tidak boleh kosong! 🥺❤️");
    }
}

function openLetter() {
    const letter = document.getElementById('secretLetter');
    const btn = document.getElementById('triggerBtn');
    
    letter.classList.add('open');
    btn.innerHTML = "Dibuat dengan cinta untukmu sayangkuu ❤️";
    btn.disabled = true;
    btn.style.background = "#8e9aaf";
    btn.style.boxShadow = "none";
    
    // Ledakan kembang api cepat pas tombol ditekan
    for(let i = 0; i < 30; i++) {
        setTimeout(createFirework, i * 40);
    }

    // Kalimat santai romantis terbaru
    const isiSurat = `Hai ${userName} Sayanggkuu

Selamat ulang tahun ya, Cantikuuuu❤️

Makasih banyak udah lahir ke dunia ini, dan makasih juga udah mau nemenin aku sampai detik ini. Aku bersyukur banget bisa punya kamu yang selalu jadi penyemangat dan alasan aku buat tersenyum setiap hari.

Di hari spesial kamu ini, ini doa tulus yang aku rakit khusus buat kamu:
🌸 Semoga kamu selalu dikasih kesehatan, umur panjang, dan kebahagiaan yang gak pernah putus.
🌸 Semoga senyum manis kamu tetap selalu ada, gak boleh pudar ya walau hari-hari lagi capek.
🌸 Semoga semua impian besar yang lagi kamu semogakan bisa secepatnya terwujud nyata.

Jangan pernah bosen buat terus tumbuh, belajar, dan lewatin banyak hal bareng aku ke depannya, ya. Kebahagiaan kamu itu selalu jadi prioritas nomor satu buat aku.

Sekali lagi, selamat ulang tahun kesayangan aku! I love you so much! 🥰❤️✨`;

    typeWriter(isiSurat, 'typing-text', 45);
}

function typeWriter(text, elementId, speed) {
    let i = 0;
    const element = document.getElementById(elementId);
    element.innerHTML = "";
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Logika kembang api ringan menggunakan kumpulan emoji
function createFirework() {
    const symbols = ['🎆', '✨', '🎉', '💥', '💖', '❤️', '🌟'];
    const particle = document.createElement('div');
    
    particle.classList.add('firework-particle');
    particle.innerHTML = symbols[Math.floor(Math.random() * symbols.length)];
    
    // Posisi acak horizontal
    particle.style.left = Math.random() * 100 + 'vw';
    
    // Kecepatan meluncur ke atas bervariasi biar estetik
    const duration = Math.random() * 2 + 2.5;
    particle.style.animationDuration = duration + 's';
    
    document.body.appendChild(particle);
    
    // Hapus dari memori biar HP cewek lu gak nge-lag
    setTimeout(() => {
        particle.remove();
    }, duration * 1000);
}
