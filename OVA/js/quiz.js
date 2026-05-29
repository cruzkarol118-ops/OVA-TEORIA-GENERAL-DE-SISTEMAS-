const quizQuestions = [
    {
        question: "Según Bertalanffy, ¿qué es la entrada en un sistema?",
        options: [
            "El resultado final del sistema",
            "El conjunto de recursos que el sistema recibe del entorno externo",
            "El proceso de transformación interno",
            "La información que regresa al sistema"
        ],
        correct: 1,
        explanation: "La entrada es el conjunto de recursos, información, energía o materia que un sistema recibe del entorno externo para iniciar o mantener su funcionamiento."
    },
    {
        question: "¿Cuál de las siguientes NO es una característica del proceso en un sistema?",
        options: [
            "Transforma las entradas en salidas",
            "Consume recursos y tiempo",
            "Proviene del entorno externo",
            "Está orientado a objetivos"
        ],
        correct: 2,
        explanation: "El proceso es interno al sistema y transforma las entradas. Lo que proviene del entorno externo son las entradas, no el proceso."
    },
    {
        question: "En un sistema educativo, ¿qué representa la evaluación de los estudiantes?",
        options: [
            "Entrada",
            "Proceso",
            "Salida",
            "Retroalimentación"
        ],
        correct: 3,
        explanation: "La evaluación proporciona información sobre el desempeño que permite ajustar métodos de enseñanza, siendo un mecanismo de retroalimentación."
    },
    {
        question: "La retroalimentación negativa en un sistema tiene como función principal:",
        options: [
            "Amplificar las desviaciones del sistema",
            "Mantener la estabilidad y equilibrio del sistema",
            "Eliminar las entradas del sistema",
            "Acelerar el crecimiento exponencial"
        ],
        correct: 1,
        explanation: "La retroalimentación negativa contrarresta las desviaciones y mantiene el sistema en equilibrio, como un termostato que regula la temperatura."
    },
    {
        question: "¿Cuál es un ejemplo de retroalimentación positiva?",
        options: [
            "Un termostato que regula la temperatura",
            "El control de crucero de un automóvil",
            "El efecto viral en redes sociales",
            "La regulación de glucosa en sangre"
        ],
        correct: 2,
        explanation: "El efecto viral amplifica el comportamiento: más compartidos generan más visualizaciones, que generan más compartidos, en un ciclo de amplificación."
    },
    {
        question: "En un sistema de manufactura, las materias primas representan:",
        options: [
            "El proceso de transformación",
            "Las entradas del sistema",
            "Las salidas del sistema",
            "La retroalimentación del sistema"
        ],
        correct: 1,
        explanation: "Las materias primas son recursos que ingresan al sistema desde el exterior, por lo tanto son entradas."
    },
    {
        question: "¿Qué característica distingue a una salida de un sistema?",
        options: [
            "Proviene del entorno externo",
            "Es el proceso de transformación",
            "Tiene valor agregado respecto a las entradas",
            "Regula el comportamiento del sistema"
        ],
        correct: 2,
        explanation: "La salida es el resultado del proceso de transformación y debe tener mayor utilidad o valor agregado que las entradas originales."
    },
    {
        question: "Según Wiener en su obra sobre Cibernética, la retroalimentación es esencial para:",
        options: [
            "Eliminar las entradas del sistema",
            "El control y la comunicación en sistemas",
            "Detener el funcionamiento del sistema",
            "Aumentar el caos en el sistema"
        ],
        correct: 1,
        explanation: "Wiener estableció que la retroalimentación es fundamental para el control y la comunicación tanto en máquinas como en organismos vivos."
    },
    {
        question: "En un sistema de software, ¿qué representa el procesamiento algorítmico de datos?",
        options: [
            "Entrada",
            "Proceso",
            "Salida",
            "Retroalimentación"
        ],
        correct: 1,
        explanation: "El procesamiento algorítmico es la transformación que el sistema realiza sobre los datos de entrada para generar resultados."
    },
    {
        question: "¿Cuál de los siguientes es un tipo de entrada informacional?",
        options: [
            "Materias primas",
            "Energía eléctrica",
            "Datos y señales",
            "Productos terminados"
        ],
        correct: 2,
        explanation: "Los datos y señales son entradas de tipo informacional, a diferencia de las entradas materiales o energéticas."
    }
];

let currentQuestionIndex = 0;
let userAnswers = [];
let quizScore = 0;
let quizTimer;
let timeRemaining = 900;

function initQuiz() {
    currentQuestionIndex = 0;
    userAnswers = [];
    quizScore = 0;
    timeRemaining = 900;
    
    document.getElementById('quiz-content').style.display = 'block';
    document.getElementById('quiz-result').style.display = 'none';
    
    loadQuestion();
    startQuizTimer();
}

function loadQuestion() {
    if (currentQuestionIndex >= quizQuestions.length) {
        finishQuiz();
        return;
    }
    
    const question = quizQuestions[currentQuestionIndex];
    
    document.getElementById('question-count').textContent = `Pregunta ${currentQuestionIndex + 1} de ${quizQuestions.length}`;
    document.getElementById('question-text').textContent = question.question;
    
    const optionsContainer = document.getElementById('quiz-options');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'quiz-option';
        optionDiv.textContent = option;
        optionDiv.onclick = () => selectQuizOption(index);
        
        if (userAnswers[currentQuestionIndex] === index) {
            optionDiv.classList.add('selected');
        }
        
        optionsContainer.appendChild(optionDiv);
    });
    
    updateNavigationButtons();
}

function selectQuizOption(optionIndex) {
    userAnswers[currentQuestionIndex] = optionIndex;
    
    const options = document.querySelectorAll('.quiz-option');
    options.forEach((opt, idx) => {
        if (idx === optionIndex) {
            opt.classList.add('selected');
        } else {
            opt.classList.remove('selected');
        }
    });
}

function updateNavigationButtons() {
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const submitBtn = document.getElementById('submit-btn');
    
    prevBtn.disabled = currentQuestionIndex === 0;
    
    if (currentQuestionIndex === quizQuestions.length - 1) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'inline-block';
    } else {
        nextBtn.style.display = 'inline-block';
        submitBtn.style.display = 'none';
    }
}

function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion();
    }
}

function nextQuestion() {
    if (currentQuestionIndex < quizQuestions.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    }
}

function startQuizTimer() {
    updateTimerDisplay();
    
    quizTimer = setInterval(() => {
        timeRemaining--;
        updateTimerDisplay();
        
        if (timeRemaining <= 0) {
            clearInterval(quizTimer);
            finishQuiz();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    document.getElementById('timer').textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    
    if (timeRemaining <= 60) {
        document.getElementById('timer').style.color = '#ef4444';
    }
}

function submitQuiz() {
    if (userAnswers.length < quizQuestions.length) {
        const unanswered = quizQuestions.length - userAnswers.filter(a => a !== undefined).length;
        if (!confirm(`Tienes ${unanswered} pregunta(s) sin responder. ¿Deseas enviar el quiz de todas formas?`)) {
            return;
        }
    }
    
    finishQuiz();
}

function finishQuiz() {
    clearInterval(quizTimer);
    
    quizScore = 0;
    const results = [];
    
    quizQuestions.forEach((question, index) => {
        const userAnswer = userAnswers[index];
        const isCorrect = userAnswer === question.correct;
        
        if (isCorrect) {
            quizScore += 10;
        }
        
        results.push({
            question: question.question,
            userAnswer: userAnswer !== undefined ? question.options[userAnswer] : 'Sin responder',
            correctAnswer: question.options[question.correct],
            isCorrect: isCorrect,
            explanation: question.explanation
        });
    });
    
    displayResults(results);
}

function displayResults(results) {
    document.getElementById('quiz-content').style.display = 'none';
    
    const resultDiv = document.getElementById('quiz-result');
    resultDiv.style.display = 'block';
    
    const percentage = (quizScore / (quizQuestions.length * 10)) * 100;
    let resultClass = '';
    let resultMessage = '';
    let emoji = '';
    
    if (percentage >= 90) {
        resultClass = 'excellent';
        resultMessage = '¡Excelente! Dominas completamente los conceptos de TGS.';
        emoji = '🏆';
    } else if (percentage >= 70) {
        resultClass = 'good';
        resultMessage = '¡Muy bien! Tienes un buen conocimiento de los conceptos.';
        emoji = '🌟';
    } else if (percentage >= 50) {
        resultClass = 'pass';
        resultMessage = 'Aprobado. Considera repasar algunos conceptos.';
        emoji = '✓';
    } else {
        resultClass = 'fail';
        resultMessage = 'Necesitas estudiar más. Repasa el contenido teórico.';
        emoji = '📚';
    }
    
    let detailsHTML = '<div style="text-align: left; margin-top: 2rem;">';
    results.forEach((result, index) => {
        const statusIcon = result.isCorrect ? '✓' : '✗';
        const statusColor = result.isCorrect ? '#10b981' : '#ef4444';
        
        detailsHTML += `
            <div style="background: white; padding: 1.5rem; margin-bottom: 1rem; border-radius: 8px; border-left: 4px solid ${statusColor};">
                <div style="display: flex; align-items: start; gap: 1rem;">
                    <div style="font-size: 1.5rem; color: ${statusColor};">${statusIcon}</div>
                    <div style="flex: 1;">
                        <h4 style="margin-bottom: 0.5rem; color: #1e293b;">Pregunta ${index + 1}</h4>
                        <p style="margin-bottom: 0.5rem; color: #64748b;">${result.question}</p>
                        <p style="margin-bottom: 0.25rem;"><strong>Tu respuesta:</strong> <span style="color: ${result.isCorrect ? '#10b981' : '#ef4444'};">${result.userAnswer}</span></p>
                        ${!result.isCorrect ? `<p style="margin-bottom: 0.5rem;"><strong>Respuesta correcta:</strong> <span style="color: #10b981;">${result.correctAnswer}</span></p>` : ''}
                        <p style="font-size: 0.9rem; color: #64748b; font-style: italic; margin-top: 0.5rem;">${result.explanation}</p>
                    </div>
                </div>
            </div>
        `;
    });
    detailsHTML += '</div>';
    
    resultDiv.innerHTML = `
        <div style="text-align: center;">
            <div style="font-size: 4rem; margin-bottom: 1rem;">${emoji}</div>
            <h3>Resultados del Quiz</h3>
            <div class="result-score">${quizScore} / ${quizQuestions.length * 10}</div>
            <div class="result-message">${resultMessage}</div>
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; max-width: 500px; margin: 2rem auto;">
                <div style="background: #f8fafc; padding: 1rem; border-radius: 8px;">
                    <div style="font-size: 0.9rem; color: #64748b;">Porcentaje</div>
                    <div style="font-size: 1.5rem; font-weight: bold; color: #2563eb;">${percentage.toFixed(0)}%</div>
                </div>
                <div style="background: #f8fafc; padding: 1rem; border-radius: 8px;">
                    <div style="font-size: 0.9rem; color: #64748b;">Correctas</div>
                    <div style="font-size: 1.5rem; font-weight: bold; color: #10b981;">${results.filter(r => r.isCorrect).length}</div>
                </div>
                <div style="background: #f8fafc; padding: 1rem; border-radius: 8px;">
                    <div style="font-size: 0.9rem; color: #64748b;">Incorrectas</div>
                    <div style="font-size: 1.5rem; font-weight: bold; color: #ef4444;">${results.filter(r => !r.isCorrect).length}</div>
                </div>
            </div>
            <button onclick="retakeQuiz()" class="btn-primary" style="margin-top: 1rem;">Reintentar Quiz</button>
        </div>
        ${detailsHTML}
    `;
}

function retakeQuiz() {
    initQuiz();
}

document.addEventListener('DOMContentLoaded', function() {
    const quizSection = document.getElementById('quiz');
    if (quizSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && currentQuestionIndex === 0 && userAnswers.length === 0) {
                    initQuiz();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(quizSection);
    }
});
