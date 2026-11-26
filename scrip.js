const questions = [
    {
        type: "CHOISIS",
        question: "Quelle est la première étape pour trouver la médiane d'une série de données ?",
        options: [
            "Ranger les données dans l'ordre croissant",
            "Calculer la moyenne",
            "Trouver le maximum"
        ],
        answer: "Ranger les données dans l'ordre croissant",
        acceptable: ["ordre croissant", "croissant", "ranger dans l ordre croissant", "ranger les donnees"],
        supportHint: "Regarde la définition de la médiane : on doit d'abord classer les nombres du plus petit au plus grand.",
        mmarkAdvice: "Astuce M.MARK : C'est une question de règle (CHOISIS). Élimine les calculs complexes, on commence toujours par trier les chiffres !",
        explanation: "On range toujours les données dans l'ordre croissant (ou décroissant) avant de chercher le centre."
    },
    {
        type: "COMPLETE",
        question: "Complète : La valeur qui divise les données ordonnées en deux moitiés égales s'appelle la ________.",
        answer: "médiane",
        acceptable: ["mediane", "la mediane", "la médiane", "q2", "le quartile 2", "deuxieme quartile"],
        supportHint: "Ce mot commence par 'm' et correspond au trait vertical à l'intérieur de la boîte (Q2).",
        mmarkAdvice: "Astuce M.MARK : Pour une question COMPLETE, écris le mot clé comme 'médiane' (ou Q2).",
        explanation: "La médiane se trouve exactement au centre de la série de données."
    },
    {
        type: "CHOISIS",
        question: "Voici les valeurs : 11 ; 7 ; 6 ; 4 ; 9. Quelle est la médiane ?",
        options: ["6", "7", "9"],
        answer: "7",
        acceptable: ["7", "sept", "3eme", "3e", "troisieme"],
        supportHint: "Range dans l'ordre : 4 ; 6 ; 7 ; 9 ; 11. Il y a 5 valeurs (impair), prends celle du milieu.",
        mmarkAdvice: "Astuce M.MARK : Il y a 5 nombres. Le 3ème nombre après le classement est la réponse !",
        explanation: "Ordre croissant : 4 ; 6 ; [7] ; 9 ; 11. La valeur centrale (3ème rang) est 7."
    },
    {
        type: "COMPLETE",
        question: "Données : 12 ; 20 ; 10 ; 6 ; 8 ; 14. Calcule la médiane (écris le nombre).",
        answer: "11",
        acceptable: ["11", "onze", "22/2", "10+12/2", "(10+12)/2"],
        supportHint: "Ordre croissant : 6 ; 8 ; 10 ; 12 ; 14 ; 20. Le nombre de valeurs est pair (6). Calcule (10 + 12) ÷ 2.",
        mmarkAdvice: "Astuce M.MARK : Quand il y a 6 nombres, prends les deux du milieu (10 et 12) et trouve le nombre juste entre les deux.",
        explanation: "(10 + 12) / 2 = 22 / 2 = 11."
    },
    {
        type: "CHOISIS",
        question: "Pour la série : 5 ; 7 ; 8 ; 12 ; 15 ; 18 ; 21. Quel est le premier quartile (Q1) ?",
        options: ["5", "7", "8"],
        answer: "7",
        acceptable: ["7", "sept", "q1", "premier quartile"],
        supportHint: "La médiane est 12. La moitié inférieure est (5 ; 7 ; 8). Q1 est la médiane de cette moitié inférieure.",
        mmarkAdvice: "Astuce M.MARK : Ne prends pas le minimum (5). Regarde les trois premiers nombres : 5, 7, 8. Le milieu est Q1.",
        explanation: "La moitié inférieure est 5 ; 7 ; 8. La valeur du milieu est 7 (Q1)."
    },
    {
        type: "COMPLETE",
        question: "Dans un diagramme en boîte, le trait tout à gauche de la moustache indique le ________.",
        answer: "minimum",
        acceptable: ["minimum", "le minimum", "min", "valeur minimale", "la plus petite valeur"],
        supportHint: "C'est le contraire du 'maximum' (la plus petite valeur).",
        mmarkAdvice: "Astuce M.MARK : Le mot ressemble beaucoup à l'anglais/arabe 'minimum'.",
        explanation: "L'extrémité gauche de la moustache représente toujours la plus petite valeur : le minimum."
    },
    {
        type: "CHOISIS",
        question: "Observe le schéma ci-dessous. Quelle est la valeur de la médiane ?",
        visual: "Min=10 --- [ Q1=12 | Médiane=18 | Q3=21 ] --- Max=24",
        options: ["12", "18", "21"],
        answer: "18",
        acceptable: ["18", "dix-huit", "dix huit", "mediane=18", "médiane=18"],
        supportHint: "Regarde la ligne verticale à l'intérieur du rectangle (la boîte).",
        mmarkAdvice: "Astuce M.MARK : Lis directement le schéma ! Q1 est à gauche de la boîte, Q3 à droite, la médiane est au milieu.",
        explanation: "Sur ce diagramme en boîte : Min=10, Q1=12, Médiane=18, Q3=21, Max=24."
    },
    {
        type: "COMPLETE",
        question: "Série : 2 ; 3 ; 5 ; 6 ; 7 ; 8 ; 8 ; 9. Quel est le troisième quartile (Q3) ?",
        answer: "8",
        acceptable: ["8", "huit", "q3", "troisieme quartile", "troisième quartile", "16/2", "(8+8)/2"],
        supportHint: "La moitié supérieure est (7 ; 8 ; 8 ; 9). Calcule la moyenne des deux nombres du milieu : (8 + 8) ÷ 2.",
        mmarkAdvice: "Astuce M.MARK : Regarde les 4 derniers chiffres : 7, 8, 8, 9. Les deux du centre sont 8 et 8 !",
        explanation: "Moitié supérieure : 7 ; 8 ; 8 ; 9. Q3 = (8 + 8) / 2 = 8."
    }
];

let currentQuestionIndex = 0;
let score = 0;

// عناصر DOM
const lessonScreen = document.getElementById("lesson-screen");
const quizScreen = document.getElementById("quiz-screen");
const endScreen = document.getElementById("end-screen");

const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const nextBtn = document.getElementById("next-btn");

const questionCounter = document.getElementById("question-counter");
const scoreDisplay = document.getElementById("score-display");
const qTypeBadge = document.getElementById("q-type");
const questionText = document.getElementById("question-text");
const visualAid = document.getElementById("visual-aid");

const optionsContainer = document.getElementById("options-container");
const inputContainer = document.getElementById("input-container");
const completeInput = document.getElementById("complete-input");
const submitCompleteBtn = document.getElementById("submit-complete-btn");

const supportBtn = document.getElementById("support-btn");
const mmarkBtn = document.getElementById("mmark-btn");
const helpBox = document.getElementById("help-box");

const feedbackOverlay = document.getElementById("feedback-overlay");
const teamBadge = document.getElementById("team-badge");
const feedbackTitle = document.getElementById("feedback-title");
const feedbackExplanation = document.getElementById("feedback-explanation");
const finalScoreText = document.getElementById("final-score-text");

// شعارات الأندية الرسمية + بديل SVG مدمج يعمل بدون إنترنت
const clubLogos = {
    manUtdUrl: "https://upload.wikimedia.org/wikipedia/en/7/7a/Manchester_United_FC_crest.svg",
    manCityUrl: "https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg",
    manUtdFallback: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="46" fill="#DA291C" stroke="#FBE122" stroke-width="5"/>
        <path d="M30 32 L70 32 L65 72 L50 82 L35 72 Z" fill="#FBE122" stroke="#111" stroke-width="2"/>
        <text x="50" y="24" font-size="9" font-weight="bold" fill="#FBE122" text-anchor="middle">MANCHESTER</text>
        <text x="50" y="57" font-size="14" font-weight="900" fill="#DA291C" text-anchor="middle">MUFC</text>
        <text x="50" y="92" font-size="9" font-weight="bold" fill="#FBE122" text-anchor="middle">UNITED</text>
    </svg>`,
    manCityFallback: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="46" fill="#6CABDD" stroke="#1C2C5B" stroke-width="5"/>
        <circle cx="50" cy="50" r="34" fill="#FFFFFF" stroke="#1C2C5B" stroke-width="2"/>
        <path d="M36 42 L64 42 L60 66 L50 73 L40 66 Z" fill="#6CABDD" stroke="#1C2C5B" stroke-width="2"/>
        <text x="50" y="23" font-size="8.5" font-weight="bold" fill="#1C2C5B" text-anchor="middle">MANCHESTER</text>
        <text x="50" y="58" font-size="11" font-weight="900" fill="#1C2C5B" text-anchor="middle">MCFC</text>
        <text x="50" y="92" font-size="9" font-weight="bold" fill="#1C2C5B" text-anchor="middle">CITY</text>
    </svg>`
};

// دالة لعرض الشعار بشكل سليم بدون أي أخطاء برمجية
function renderClubLogo(isManUtd) {
    teamBadge.innerHTML = "";
    const img = document.createElement("img");
    img.src = isManUtd ? clubLogos.manUtdUrl : clubLogos.manCityUrl;
    img.alt = isManUtd ? "Manchester United" : "Manchester City";
    img.onerror = function () {
        teamBadge.innerHTML = isManUtd ? clubLogos.manUtdFallback : clubLogos.manCityFallback;
    };
    teamBadge.appendChild(img);
}

// بدء اللعبة
startBtn.addEventListener("click", () => {
    lessonScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    currentQuestionIndex = 0;
    score = 0;
    loadQuestion();
});

// تحميل السؤال
function loadQuestion() {
    const q = questions[currentQuestionIndex];
    
    questionCounter.textContent = `Question ${currentQuestionIndex + 1} / ${questions.length}`;
    scoreDisplay.textContent = `Score : ${score}`;
    qTypeBadge.textContent = q.type;
    questionText.textContent = q.question;

    helpBox.classList.add("hidden");
    feedbackOverlay.classList.add("hidden");

    if (q.visual) {
        visualAid.textContent = q.visual;
        visualAid.classList.remove("hidden");
    } else {
        visualAid.classList.add("hidden");
    }

    if (q.type === "CHOISIS") {
        optionsContainer.classList.remove("hidden");
        inputContainer.classList.add("hidden");
        optionsContainer.innerHTML = "";

        q.options.forEach(opt => {
            const btn = document.createElement("button");
            btn.className = "option-btn";
            btn.textContent = opt;
            btn.addEventListener("click", () => checkAnswer(opt));
            optionsContainer.appendChild(btn);
        });
    } else if (q.type === "COMPLETE") {
        optionsContainer.classList.add("hidden");
        inputContainer.classList.remove("hidden");
        completeInput.value = "";
        completeInput.focus();
    }
}

// التحقق من إجابة COMPLETE
submitCompleteBtn.addEventListener("click", () => {
    const userVal = completeInput.value.trim();
    if (userVal !== "") {
        checkAnswer(userVal);
    }
});

completeInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        submitCompleteBtn.click();
    }
});

// زر SUPPORT
supportBtn.addEventListener("click", () => {
    const q = questions[currentQuestionIndex];
    helpBox.innerHTML = `<strong>🆘 SUPPORT :</strong> ${q.supportHint}`;
    helpBox.classList.remove("hidden");
});

// زر الاستشارة M.MARK
mmarkBtn.addEventListener("click", () => {
    const q = questions[currentQuestionIndex];
    helpBox.innerHTML = `<strong>🧠 الاستشارة M.MARK :</strong> ${q.mmarkAdvice}`;
    helpBox.classList.remove("hidden");
});

// تنظيف النص وتوحيده للمقارنة المتساهلة
function normalizeText(str) {
    return str
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/^(le|la|les|l'|un|une|des)\s+/i, "")
        .replace(/\s+/g, " ")
        .trim();
}

// حساب مسافة التشابه لتسامح الأخطاء الإملائية البسيطة
function levenshteinDistance(a, b) {
    const matrix = Array.from({ length: a.length + 1 }, () => []);
    for (let i = 0; i <= a.length; i++) matrix[i][0] = i;
    for (let j = 0; j <= b.length; j++) matrix[0][j] = j;

    for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
            const cost = a[i - 1] === b[j - 1] ? 0 : 1;
            matrix[i][j] = Math.min(
                matrix[i - 1][j] + 1,
                matrix[i][j - 1] + 1,
                matrix[i - 1][j - 1] + cost
            );
        }
    }
    return matrix[a.length][b.length];
}

// تقييم هل الإجابة تنفع أم لا
function evaluateAnswer(userAnswer, q) {
    const userNorm = normalizeText(userAnswer);
    const mainNorm = normalizeText(q.answer);
    const acceptableList = [mainNorm, ...(q.acceptable || []).map(normalizeText)];

    if (acceptableList.includes(userNorm)) {
        return { status: "exact" };
    }

    for (const acc of acceptableList) {
        if (acc.length >= 3 && (userNorm.includes(acc) || acc.includes(userNorm))) {
            return { status: "acceptable_note" };
        }
        const maxAllowedTypos = acc.length <= 4 ? 1 : 2;
        if (levenshteinDistance(userNorm, acc) <= maxAllowedTypos) {
            return { status: "acceptable_note" };
        }
    }

    return { status: "incorrect" };
}

// عرض النتيجة مع شعار مانشستر يونايتد أو مانشستر سيتي
function checkAnswer(userAnswer) {
    const q = questions[currentQuestionIndex];
    const result = evaluateAnswer(userAnswer, q);

    feedbackOverlay.classList.remove("hidden");

    if (result.status === "exact" || result.status === "acceptable_note") {
        score++;
        scoreDisplay.textContent = `Score : ${score}`;

        teamBadge.className = "team-badge man-utd";
        renderClubLogo(true);

        feedbackTitle.textContent = "CORRECT RÉPONSE";
        feedbackTitle.className = "title-correct";

        if (result.status === "acceptable_note") {
            feedbackExplanation.innerHTML = `✅ <strong>Ta réponse ("${userAnswer}") est acceptée / ça marche !</strong><br>${q.explanation}`;
        } else {
            feedbackExplanation.textContent = q.explanation;
        }
    } else {
        teamBadge.className = "team-badge man-city";
        renderClubLogo(false);

        feedbackTitle.textContent = "INCORRECT RÉPONSE";
        feedbackTitle.className = "title-incorrect";
        feedbackExplanation.innerHTML = `❌ <strong>Réponse attendue :</strong> ${q.answer}<br>${q.explanation}`;
    }
}

// الانتقال للسؤال التالي
nextBtn.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        quizScreen.classList.add("hidden");
        endScreen.classList.remove("hidden");
        finalScoreText.textContent = `Bravo ! Ton score final est de ${score} / ${questions.length}`;
    }
});

// إعادة اللعب
restartBtn.addEventListener("click", () => {
    endScreen.classList.add("hidden");
    lessonScreen.classList.remove("hidden");
});
          
