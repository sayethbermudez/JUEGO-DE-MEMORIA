const NIVELES = {
    1: { NIVEL: "Motos Deportivas", imgs: ["https://i.pinimg.com/1200x/15/8a/50/158a50a255f34fdfddcacd83c735fdc7.jpg", "https://images.overdrive.in/wp-content/uploads/2022/09/2023-BMW-S1000RR_2.jpg", "https://images.bikeexif.com/2023/11/2024-ktm-1390-super-duke-r.jpg", "https://images5.1000ps.net/b-f_W3011512-ducati-panigale-v4-racebike-umbau-projekt-638550447441592541.jpg", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6UAm25ZCa1oo6imVX0gRAGTi-jsWSTxzCCw&s", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjbi_aYZ6ngoMMOUEFMKM-YcX7jNfXesaTBA&s", "https://cdn-fastly.motorcycle.com/media/2025/05/18/024631/media.jpg", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjJhJ3wnsIeK4XO5K4fWP81WXpkf1Rl-iK5Q&s"] },
    2: { NIVEL: "Súper Autos", imgs: ["https://www.rutamotor.com/wp-content/uploads/2024/05/BMW_M4cs_018-scaled.jpg", "https://www.rutamotor.com/wp-content/uploads/2022/07/Porsche-911-GT3-RS-Rutamotor.jpeg", "https://acnews.blob.core.windows.net/imgnews/medium/NAZ_50fd0981532840acbac1864b4bfd5a76.webp", "https://hips.hearstapps.com/hmg-prod/images/110-audi-r8-coupe-japan-final-edition-001-l-657acb8995827.jpg", "https://grupomultimarca.com/wp-content/uploads/2022/11/Captura-de-Pantalla-2022-11-21-a-las-6.50.59-p.-m.png", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSx0D43VhBWM5U0nxIiO5otkIQC0KTR8a8CZQ&s", "https://www.infobae.com/new-resizer/TFtKpUa3thXL2_Tr8QHbVocTfyg=/arc-anglerfish-arc2-prod-infobae/public/XJHUJJ6WWNFTHMJIPUCOGXR6GQ.jpg", "https://i0.wp.com/robbreportenespanol.com/wp-content/uploads/2019/09/des-2.jpg"] },
    3: { NIVEL: "Caballos", imgs: ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ22ZvDPOTi1Ym_4P8PxC2NA6f8pqWBlNUoQw&s", "https://i.pinimg.com/originals/91/87/f8/9187f8c8f910d16dd66edfdce6b61b52.jpg", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4P5Ozio5YluJNNJXY8-q65nH7yh7SUC-mVQ&s", "https://i.pinimg.com/474x/36/ac/bd/36acbd7ef7c9e0e6f27de5bf982d50ac.jpg", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzBDvc15xk4Y3ay39cFwyqAm7l443OCRAOAQ&s", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEVgTyAAbxPr9CnLKSVYlq6YiUwIevL7euOw&s", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrlGreqRokUoI8u8MzkD4wOJNMrnH1sdai0g&s", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5Bk76mSgO23S116aaM3NDisA0oSNgY5DsWw&s"] },
    4: { NIVEL: "Pitbulls", imgs: ["https://rovinfood.com/cdn/shop/articles/pitbull_88dd5478-13e1-4a92-91c9-3906ad3b1509.jpg", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStQitmY7aF7YaysahuY6bbNDDiy3FH-Q2FFw&s", "https://www.purina.es/sites/default/files/styles/ttt_image_510/public/2025-06/foto-portada-1-sh1408_trident_pitbull_3yr_02_1.png", "https://static.bainet.es/clip/3d4cbfaa-c49a-40a8-80fd-fa1074aed5f5_source-aspect-ratio_1200w_0.jpg", "https://i.pinimg.com/474x/33/39/65/33396543dd4a5c7b50b5e64bf19c6d24.jpg", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBmdJJldgJigxwW_QXpM_HVc9b9K8xAR59Mw&s", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYJwnNyURrLNlJrFldYYxrSClNBjOXRQxt0A&s", "https://static.bainet.es/clip/1f04927f-8abd-486e-a4ee-0de2ea30d352_source-aspect-ratio_1600w_0.jpg"] },
    5: { titNIVEL: "Clásicos", imgs: ["https://content.app-sources.com/s/7922247355803329/uploads/Images/sedan-parked-deserted-area-cloudy-sky-5273777.jpg", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7C3ufVo8NSWKrUmKEmyMiNhU-FCtWxzbxCQ&s", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSI3qDGkw9yyHQPuDjmXF_2vfIN8zaLuOF9vg&s", "https://st2.depositphotos.com/2408667/6606/i/450/depositphotos_66067373-stock-photo-vintage-motorbike.jpg", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXN4hGZRDUXDxGO9EfHA5403V6xreCvZEK8A&s", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSM1ukFosJT5eiLWOIotEG0aAHlKMR0cVEZHw&s", "https://i.ytimg.com/vi/WsVajUjY4RY/hq720.jpg", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwNsPJV3Fy7CddVUy2n5Mz3rpHRejoAnW-PQ&s"] }
};

let elegidas = [], aciertos = 0, tiempo = 0, cronometro = null, juegoIniciado = false, nivelActual = 1;

function mostrarPantalla(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
    document.getElementById(id).classList.remove('hidden');
}

function irANiveles() {
    const user = document.getElementById('username').value;
    if (!user.trim()) return alert("Ingresa tu nombre");
    document.getElementById('display-name').innerText = user;
    mostrarPantalla('vista-niveles');
}

function cambiarNivel(num) {
    nivelActual = num;
    document.getElementById('nivel-titulo').innerText = NIVELES[num].titulo;
    document.getElementById('mensaje-victoria').classList.add('hidden'); // Ocultar victoria anterior
    mostrarPantalla('vista-juego');
    reiniciarJuego();
}

function pasarSiguienteNivel() {
    if (nivelActual < 5) {
        cambiarNivel(nivelActual + 1);
    } else {
        alert("¡Felicidades! Has completado todos los niveles.");
        volverANiveles();
    }
}

function volverANiveles() {
    detenerJuego();
    document.getElementById('mensaje-victoria').classList.add('hidden');
    mostrarPantalla('vista-niveles');
}

function renderizarTablero() {
    const data = NIVELES[nivelActual];
    const mazo = [...data.imgs, ...data.imgs].sort(() => Math.random() - 0.5);
    const grid = document.getElementById('game-board');
    grid.innerHTML = '';
    grid.classList.add('disabled-grid');
    document.getElementById('total-matches').innerText = `/${data.imgs.length}`;

    mazo.forEach(url => {
        const card = document.createElement('div');
        card.className = 'card';
        card.dataset.url = url;
        card.innerHTML = `<div class="card-inner"><div class="card-front"><span>SENA</span></div><div class="card-back"><img src="${url}"></div></div>`;
        card.onclick = flip;
        grid.appendChild(card);
    });
}

function iniciarJuego() {
    if (juegoIniciado) return;
    juegoIniciado = true;
    document.getElementById('game-board').classList.remove('disabled-grid');
    document.getElementById('btn-start').disabled = true;
    document.getElementById('mensaje-victoria').classList.add('hidden');
    
    cronometro = setInterval(() => {
        tiempo++;
        let m = Math.floor(tiempo / 60).toString().padStart(2, '0');
        let s = (tiempo % 60).toString().padStart(2, '0');
        document.getElementById('timer').innerText = `${m}:${s}`;
    }, 1000);
}

function detenerJuego() {
    juegoIniciado = false;
    clearInterval(cronometro);
    document.getElementById('game-board').classList.add('disabled-grid');
    document.getElementById('btn-start').disabled = false;
}

function reiniciarJuego() {
    detenerJuego();
    tiempo = 0; aciertos = 0;
    document.getElementById('timer').innerText = "00:00";
    document.getElementById('matches').innerText = "0";
    document.getElementById('timer').style.color = "white";
    renderizarTablero();
}

function flip() {
    if (!juegoIniciado || elegidas.length >= 2 || this.classList.contains('flipped')) return;
    this.classList.add('flipped');
    elegidas.push(this);
    if (elegidas.length === 2) setTimeout(check, 800);
}

function check() {
    const [c1, c2] = elegidas;
    if (c1.dataset.url === c2.dataset.url) {
        aciertos++;
        document.getElementById('matches').innerText = aciertos;
        if (aciertos === NIVELES[nivelActual].imgs.length) {
            finalizarNivel();
        }
    } else {
        c1.classList.remove('flipped');
        c2.classList.remove('flipped');
    }
    elegidas = [];
}

function finalizarNivel() {
    clearInterval(cronometro);
    juegoIniciado = false;
    document.getElementById('timer').style.color = "#39A900";
    document.getElementById('mensaje-victoria').classList.remove('hidden');
    
    // Si es el último nivel, cambiamos el texto del botón
    if (nivelActual === 5) {
        document.getElementById('btn-siguiente').innerText = "¡Terminar Juego!";
    } else {
        document.getElementById('btn-siguiente').innerText = "Siguiente Nivel →";
    }
}

document.getElementById('btn-start').onclick = iniciarJuego;
document.getElementById('btn-stop').onclick = detenerJuego;
document.getElementById('btn-restart').onclick = reiniciarJuego;