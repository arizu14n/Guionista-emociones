document.addEventListener('DOMContentLoaded', () => {
    // --- ELEMENTOS DEL DOM ---
    const startScreen = document.getElementById('start-screen');
    const startBtn = document.getElementById('start-btn');
    const appWrapper = document.getElementById('app-wrapper');

    const frasesBtn = document.getElementById('frases-btn');
    const emocionesBtn = document.getElementById('emociones-btn');
    const frasesModule = document.getElementById('frases-module');
    const emocionesModule = document.getElementById('emociones-module');

    const starCountEl = document.getElementById('star-count');
    const correctSound = document.getElementById('correct-sound');
    const incorrectSound = document.getElementById('incorrect-sound');

    // Nuevos elementos para guía y música
    const guideVideo = document.getElementById('guide-gif'); // Ahora es un video
    const musicFrases = document.getElementById('music-frases');
    const musicEmociones = document.getElementById('music-emociones');

    // Ajustar volumen de la música de fondo
    musicFrases.volume = 0.3;
    musicEmociones.volume = 0.3;

    // Módulo de Frases
    const frasesTitle = frasesModule.querySelector('.module-title');
    const sentenceDisplay = document.getElementById('sentence-display');
    const wordBank = document.getElementById('word-bank');
    const verifyFraseBtn = document.getElementById('verify-frase-btn');
    const fraseFeedback = document.getElementById('frase-feedback');

    // Módulo de Emociones
    const emocionesTitle = emocionesModule.querySelector('.module-title');
    const scenarioImage = document.getElementById('scenario-image');
    const scenarioText = document.getElementById('scenario-text');
    const optionsContainer = document.getElementById('options-container');
    const emocionFeedback = document.getElementById('emocion-feedback');

    // --- DATOS DE LA APLICACIÓN ---
    let starCount = 0;
    const guideVideos = ['guia.mp4', 'guia1.mp4', 'guia2.mp4', 'guia3.mp4', 'guia4.mp4', 'guia5.mp4'];

    const frases = [
        // Nivel Básico (Sujeto + Verbo + Objeto)
        { words: ['El', 'pájaro', 'azul', 'vuela', 'alto'], correct: 'El pájaro azul vuela alto' },
        { words: ['Los', 'hermanitos', 'comen', 'semillas'], correct: 'Los hermanitos comen semillas' },
        { words: ['Red', 'está', 'muy', 'enfadado'], correct: 'Red está muy enfadado' },
        { words: ['Chuck', 'corre', 'muy', 'rápido'], correct: 'Chuck corre muy rápido' },
        { words: ['Los', 'cerdos', 'robaron', 'los', 'huevos'], correct: 'Los cerdos robaron los huevos' },
        { words: ['El', 'nido', 'está', 'en', 'el', 'árbol'], correct: 'El nido está en el árbol' },
        { words: ['Matilda', 'cuida', 'las', 'plantas'], correct: 'Matilda cuida las plantas' },
        { words: ['Stella', 'hace', 'burbujas', 'rosas'], correct: 'Stella hace burbujas rosas' },
        { words: ['La', 'honda', 'es', 'muy', 'grande'], correct: 'La honda es muy grande' },
        { words: ['Bomb', 'va', 'a', 'explotar'], correct: 'Bomb va a explotar' },
        // Nivel Intermedio (Más detalles y preposiciones)
        { words: ['El', 'Rey', 'Cerdo', 'mira', 'desde', 'su', 'castillo'], correct: 'El Rey Cerdo mira desde su castillo' },
        { words: ['Los', 'pájaros', 'trabajan', 'juntos', 'en', 'equipo'], correct: 'Los pájaros trabajan juntos en equipo' },
        { words: ['Terence', 'es', 'grande', 'y', 'muy', 'fuerte'], correct: 'Terence es grande y muy fuerte' },
        { words: ['La', 'música', 'suena', 'muy', 'alegre', 'hoy'], correct: 'La música suena muy alegre hoy' },
        { words: ['Mi', 'personaje', 'favorito', 'es', 'el', 'pájaro', 'amarillo'], correct: 'Mi personaje favorito es el pájaro amarillo' },
        { words: ['Nosotros', 'jugamos', 'con', 'la', 'tablet', 'cada', 'día'], correct: 'Nosotros jugamos con la tablet cada día' },
        { words: ['El', 'sol', 'brilla', 'sobre', 'la', 'Isla', 'Cerdito'], correct: 'El sol brilla sobre la Isla Cerdito' },
        { words: ['Yo', 'construyo', 'una', 'torre', 'con', 'bloques'], correct: 'Yo construyo una torre con bloques' },
        { words: ['El', 'águila', 'vuela', 'por', 'encima', 'de', 'las', 'nubes'], correct: 'El águila vuela por encima de las nubes' },
        { words: ['Los', 'huevos', 'dorados', 'son', 'muy', 'especiales'], correct: 'Los huevos dorados son muy especiales' },
        // Nivel Avanzado (Oraciones más complejas)
        { words: ['Cuando', 'los', 'cerdos', 'llegan', 'los', 'pájaros', 'se', 'preparan'], correct: 'Cuando los cerdos llegan los pájaros se preparan' },
        { words: ['Si', 'termino', 'la', 'misión', 'ganaré', 'una', 'estrella'], correct: 'Si termino la misión ganaré una estrella' },
        { words: ['Aunque', 'parece', 'difícil', 'lo', 'voy', 'a', 'intentar'], correct: 'Aunque parece difícil lo voy a intentar' },
        { words: ['El', 'pájaro', 'negro', 'explota', 'porque', 'se', 'activa'], correct: 'El pájaro negro explota porque se activa' },
        { words: ['Me', 'gusta', 'escuchar', 'música', 'mientras', 'juego'], correct: 'Me gusta escuchar música mientras juego' },
        { words: ['Los', 'hermanitos', 'azules', 'se', 'dividen', 'en', 'tres'], correct: 'Los hermanitos azules se dividen en tres' },
        { words: ['El', 'castillo', 'de', 'los', 'cerdos', 'tiene', 'muchos', 'pisos'], correct: 'El castillo de los cerdos tiene muchos pisos' },
        { words: ['Para', 'ganar', 'hay', 'que', 'derribar', 'a', 'todos', 'los', 'cerdos'], correct: 'Para ganar hay que derribar a todos los cerdos' },
        { words: ['La', 'pájara', 'blanca', 'lanza', 'huevos', 'explosivos', 'hacia', 'abajo'], correct: 'La pájara blanca lanza huevos explosivos hacia abajo' },
        { words: ['Después', 'de', 'jugar', 'me', 'siento', 'muy', 'contento'], correct: 'Después de jugar me siento muy contento' },
        // Frases adicionales
        { words: ['El', 'cerdo', 'con', 'bigote', 'es', 'el', 'capataz'], correct: 'El cerdo con bigote es el capataz' },
        { words: ['Los', 'pájaros', 'viven', 'felices', 'en', 'su', 'isla'], correct: 'Los pájaros viven felices en su isla' },
        { words: ['Me', 'encanta', 'armar', 'oraciones', 'correctamente'], correct: 'Me encanta armar oraciones correctamente' },
        { words: ['Cada', 'pájaro', 'tiene', 'un', 'poder', 'diferente'], correct: 'Cada pájaro tiene un poder diferente' },
        { words: ['El', 'agua', 'del', 'mar', 'es', 'azul', 'y', 'brillante'], correct: 'El agua del mar es azul y brillante' },
        { words: ['Las', 'nubes', 'blancas', 'flotan', 'en', 'el', 'cielo'], correct: 'Las nubes blancas flotan en el cielo' },
        { words: ['Los', 'árboles', 'altos', 'tienen', 'hojas', 'verdes'], correct: 'Los árboles altos tienen hojas verdes' },
        { words: ['Podemos', 'pedir', 'ayuda', 'si', 'no', 'sabemos', 'algo'], correct: 'Podemos pedir ayuda si no sabemos algo' },
        { words: ['La', 'paciencia', 'es', 'importante', 'para', 'aprender'], correct: 'La paciencia es importante para aprender' },
        { words: ['Compartir', 'los', 'juguetes', 'es', 'muy', 'divertido'], correct: 'Compartir los juguetes es muy divertido' },
        { words: ['Hoy', 'es', 'un', 'día', 'perfecto', 'para', 'jugar', 'afuera'], correct: 'Hoy es un día perfecto para jugar afuera' },
        { words: ['El', 'cerdo', 'pequeño', 'usa', 'un', 'casco'], correct: 'El cerdo pequeño usa un casco' },
        { words: ['Las', 'estrellas', 'brillan', 'mucho', 'por', 'la', 'noche'], correct: 'Las estrellas brillan mucho por la noche' },
        { words: ['El', 'juego', 'tiene', 'muchos', 'niveles', 'diferentes'], correct: 'El juego tiene muchos niveles diferentes' },
        { words: ['A', 'veces', 'se', 'gana', 'y', 'a', 'veces', 'se', 'aprende'], correct: 'A veces se gana y a veces se aprende' },
        { words: ['La', 'fruta', 'fresca', 'es', 'un', 'alimento', 'saludable'], correct: 'La fruta fresca es un alimento saludable' },
        { words: ['Los', 'hermanos', 'se', 'ayudan', 'entre', 'ellos'], correct: 'Los hermanos se ayudan entre ellos' },
        { words: ['Leer', 'un', 'libro', 'abre', 'la', 'imaginación'], correct: 'Leer un libro abre la imaginación' },
        { words: ['El', 'pájaro', 'boomerang', 'regresa', 'cuando', 'lo', 'lanzas'], correct: 'El pájaro boomerang regresa cuando lo lanzas' },
        { words: ['Respirar', 'hondo', 'nos', 'ayuda', 'a', 'estar', 'tranquilos'], correct: 'Respirar hondo nos ayuda a estar tranquilos' }
    ];

    const escenarios = [
        {
            id: 1,
            text: 'Los hermanitos Blue no pueden lanzar la piedra con la honda porque se rompió.',
            image: 'assets/images/scenario1.svg',
            options: [
                { id: 'A', text: 'Enojarse y gritar', correct: false, icon: 'assets/images/option_angry.svg' },
                { id: 'B', text: 'Respirar hondo y buscar otra solución', correct: true, icon: 'assets/images/option_breathe.svg' },
                { id: 'C', text: 'Rendirse y llorar', correct: false, icon: 'assets/images/option_giveup.svg' }
            ]
        },
        {
            id: 2,
            text: 'Un cerdito se burla de los hermanitos porque no pueden volar muy alto.',
            image: 'assets/images/scenario2.svg',
            options: [
                { id: 'A', text: 'Ignorar al cerdito y seguir practicando', correct: true, icon: 'assets/images/option_practice.svg' },
                { id: 'B', text: 'Pelear con el cerdito', correct: false, icon: 'assets/images/option_fight.svg' },
                { id: 'C', text: 'Sentirse triste y no volver a intentarlo', correct: false, icon: 'assets/images/option_sad.svg' }
            ]
        },
        {
            id: 3,
            text: 'La torre de bloques que construyeron se cayó por accidente.',
            image: 'assets/images/scenario3.svg',
            options: [
                { id: 'A', text: 'Culpar a otro hermanito', correct: false, icon: 'assets/images/option_blame.svg' },
                { id: 'B', text: 'Enojarse y destruir los bloques restantes', correct: false, icon: 'assets/images/option_destroy.svg' },
                { id: 'C', text: 'Trabajar juntos para construirla de nuevo', correct: true, icon: 'assets/images/option_rebuild.svg' }
            ]
        },
        {
            id: 4,
            text: 'Solo queda una galleta y dos hermanitos la quieren.',
            image: 'assets/images/scenario4.svg',
            options: [
                { id: 'A', text: 'Compartir la galleta en dos mitades', correct: true, icon: 'assets/images/option_share.svg' },
                { id: 'B', text: 'Comerla rápido antes que el otro', correct: false, icon: 'assets/images/option_eat_fast.svg' },
                { id: 'C', text: 'Esconder la galleta para más tarde', correct: false, icon: 'assets/images/option_hide.svg' }
            ]
        },
        {
            id: 5,
            text: 'Están jugando una carrera y uno de los hermanitos va perdiendo.',
            image: 'assets/images/scenario5.svg',
            options: [
                { id: 'A', text: 'Abandonar la carrera y enfadarse', correct: false, icon: 'assets/images/option_giveup.svg' },
                { id: 'B', text: 'Seguir esforzándose y felicitar al ganador', correct: true, icon: 'assets/images/option_continue.svg' },
                { id: 'C', text: 'Hacer trampa para poder ganar', correct: false, icon: 'assets/images/option_cheat.svg' }
            ]
        },
        {
            id: 6,
            text: 'Uno de los hermanitos no sabe cómo armar un rompecabezas.',
            image: 'assets/images/scenario6.svg',
            options: [
                { id: 'A', text: 'Tirar las piezas con frustración', correct: false, icon: 'assets/images/option_throw.svg' },
                { id: 'B', text: 'Decir "no puedo" y no intentarlo más', correct: false, icon: 'assets/images/option_sad.svg' },
                { id: 'C', text: 'Pedirle ayuda a un amigo o a un adulto', correct: true, icon: 'assets/images/option_ask_help.svg' }
            ]
        },
        {
            id: 7,
            text: 'Mamá pájaro dice que es hora de dejar de jugar y ordenar los juguetes.',
            image: 'assets/images/scenario7.svg',
            options: [
                { id: 'A', text: 'Obedecer y guardar los juguetes alegremente', correct: true, icon: 'assets/images/option_tidy_up.svg' },
                { id: 'B', text: 'Ignorarla y seguir jugando', correct: false, icon: 'assets/images/option_ignore.svg' },
                { id: 'C', text: 'Quejarse y hacerlo de mala gana', correct: false, icon: 'assets/images/option_complain.svg' }
            ]
        },
        {
            id: 8,
            text: 'Sin querer, uno de los hermanitos ha roto el dibujo de otro.',
            image: 'assets/images/scenario8.svg',
            options: [
                { id: 'A', text: 'Esconder el dibujo roto y no decir nada', correct: false, icon: 'assets/images/option_hide.svg' },
                { id: 'B', text: 'Decir "lo siento" y ofrecer ayuda para arreglarlo', correct: true, icon: 'assets/images/option_apologize.svg' },
                { id: 'C', text: 'Echarle la culpa a un cerdo que pasaba por ahí', correct: false, icon: 'assets/images/option_blame.svg' }
            ]
        },
        {
            id: 9,
            text: 'Es hora de probar una fruta nueva que nunca antes habían comido.',
            image: 'assets/images/scenario9.svg',
            options: [
                { id: 'A', text: 'Negarse a probarla porque se ve rara', correct: false, icon: 'assets/images/option_refuse.svg' },
                { id: 'B', text: 'Ser valiente y probar un trocito pequeño', correct: true, icon: 'assets/images/option_try_new.svg' },
                { id: 'C', text: 'Tirar la fruta cuando nadie está mirando', correct: false, icon: 'assets/images/option_throw.svg' }
            ]
        },
        {
            id: 10,
            text: 'Están esperando en la fila para subirse a un juego, pero tarda mucho.',
            image: 'assets/images/scenario10.svg',
            options: [
                { id: 'A', text: 'Ponerse a gritar porque están aburridos', correct: false, icon: 'assets/images/option_angry.svg' },
                { id: 'B', text: 'Intentar colarse para llegar antes', correct: false, icon: 'assets/images/option_cheat.svg' },
                { id: 'C', text: 'Esperar con paciencia y hablar con los demás', correct: true, icon: 'assets/images/option_wait.svg' }
            ]
        }
    ];

    let currentFraseIndex = 0;
    let currentEscenarioIndex = 0;
    let currentMusic = null;

    // --- LÓGICA DE INICIO ---
    startBtn.addEventListener('click', () => {
        startScreen.classList.add('hidden');
        appWrapper.classList.remove('hidden');
        initializeApp();
    });

    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    function initializeApp() {
        // Barajar los arrays al iniciar
        shuffleArray(frases);
        shuffleArray(escenarios);

        setRandomGuide();
        switchModule(frasesModule, frasesBtn, musicFrases);
        loadFrase();
    }

    // --- LÓGICA DE NAVEGACIÓN Y MÚSICA ---
    frasesBtn.addEventListener('click', () => {
        switchModule(frasesModule, frasesBtn, musicFrases);
        loadFrase();
    });

    emocionesBtn.addEventListener('click', () => {
        switchModule(emocionesModule, emocionesBtn, musicEmociones);
        loadEscenario();
    });

    function switchModule(moduleToShow, buttonToActivate, musicToPlay) {
        // Ocultar todos los módulos y desactivar botones
        frasesModule.classList.add('hidden');
        emocionesModule.classList.add('hidden');
        frasesBtn.classList.remove('active');
        emocionesBtn.classList.remove('active');

        // Mostrar el módulo y activar el botón correctos
        moduleToShow.classList.remove('hidden');
        buttonToActivate.classList.add('active');

        // Gestionar la música
        if (currentMusic) {
            currentMusic.pause();
        }
        musicToPlay.play().catch(e => console.log("Error al reproducir música:", e));
        currentMusic = musicToPlay;
    }

    // --- LÓGICA DE VOZ (Web Speech API) ---
    function speak(text) {
        // Detener cualquier locución anterior
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'es-ES'; // Español de España
        utterance.volume = 1; // 1 es el máximo volumen
        utterance.rate = 0.9;
        window.speechSynthesis.speak(utterance);
    }

    // --- LÓGICA GENERAL ---
    function updateStars(amount) {
        starCount += amount;
        starCountEl.textContent = starCount;
    }

    function playSound(sound) {
        sound.currentTime = 0;
        sound.play();
    }

    function setRandomGuide() {
        const randomIndex = Math.floor(Math.random() * guideVideos.length);
        guideVideo.src = `assets/images/${guideVideos[randomIndex]}`;
        guideVideo.load(); // Cargar el nuevo video
    }

    // --- LÓGICA EDITOR DE FRASES ---
    new Sortable(wordBank, { group: 'shared', animation: 150 });
    new Sortable(sentenceDisplay, { group: 'shared', animation: 150 });

    function loadFrase() {
        fraseFeedback.textContent = '';
        sentenceDisplay.innerHTML = '';
        wordBank.innerHTML = '';

        const frase = frases[currentFraseIndex];
        const shuffledWords = [...frase.words].sort(() => Math.random() - 0.5);

        shuffledWords.forEach(word => {
            const wordEl = document.createElement('div');
            wordEl.className = 'word-block';
            wordEl.textContent = word;
            wordBank.appendChild(wordEl);
        });

        speak(frasesTitle.textContent);
    }

    verifyFraseBtn.addEventListener('click', () => {
        const wordsInDisplay = [...sentenceDisplay.children].map(el => el.textContent);
        const formedSentence = wordsInDisplay.join(' ');
        const correctSentence = frases[currentFraseIndex].correct;

        if (formedSentence === correctSentence) {
            fraseFeedback.textContent = '¡Excelente! ¡Oración correcta!';
            fraseFeedback.style.color = 'var(--correct-color)';
            speak('¡Muy bien!');
            playSound(correctSound);
            updateStars(1);
            currentFraseIndex = (currentFraseIndex + 1) % frases.length;
            setTimeout(loadFrase, 2500);
        } else {
            fraseFeedback.textContent = 'Casi... Inténtalo de nuevo.';
            fraseFeedback.style.color = 'var(--incorrect-color)';
            speak('Inténtalo de nuevo.');
            playSound(incorrectSound);
        }
    });

    // --- LÓGICA DIRECTOR DE ESCENAS ---
    function loadEscenario() {
        emocionFeedback.textContent = '';
        optionsContainer.innerHTML = '';

        const escenario = escenarios[currentEscenarioIndex];
        scenarioText.textContent = escenario.text;
        scenarioImage.src = escenario.image;
        scenarioImage.alt = escenario.text;

        escenario.options.forEach(option => {
            const button = document.createElement('button');
            button.className = 'option-btn';
            button.innerHTML = `<img src="${option.icon}" alt="${option.text}">`;
            button.onclick = () => handleOptionClick(option.correct, option.text);
            optionsContainer.appendChild(button);
        });

        speak(emocionesTitle.textContent + '. ' + escenario.text);
    }

    function handleOptionClick(isCorrect, optionText) {
        if (isCorrect) {
            emocionFeedback.textContent = '¡Muy bien! ¡Esa es una gran solución!';
            emocionFeedback.style.color = 'var(--correct-color)';
            speak('¡Correcto! ' + optionText + ' es una excelente idea.');
            playSound(correctSound);
            updateStars(1);
            currentEscenarioIndex = (currentEscenarioIndex + 1) % escenarios.length;
            setTimeout(loadEscenario, 3000);
        } else {
            emocionFeedback.textContent = 'Oh, eso no parece ayudar. ¿Probamos otra idea?';
            emocionFeedback.style.color = 'var(--incorrect-color)';
            speak('Esa no es la mejor solución. Intenta otra vez.');
            playSound(incorrectSound);
        }
    }

    // --- INICIALIZACIÓN (AHORA VACÍA, SE LLAMA DESDE EL BOTÓN) ---
});