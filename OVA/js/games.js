let currentGame = null;

function startGame1() {
    const modal = document.getElementById('game-modal');
    const container = document.getElementById('game-container');
    
    container.innerHTML = `
        <h2 style="text-align: center; margin-bottom: 2rem;">Juego 1: Conecta el Sistema</h2>
        <p style="text-align: center; margin-bottom: 2rem;">Arrastra cada elemento a la categoría correcta del sistema</p>
        
        <div id="game1-score" style="text-align: center; font-size: 1.2rem; margin-bottom: 1rem; font-weight: bold;">
            Puntaje: <span id="score1">0</span> / 10
        </div>
        
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 2rem;">
            <div class="drop-zone" data-category="entrada" style="background: #dbeafe; padding: 1.5rem; border-radius: 8px; min-height: 150px; border: 3px dashed #3b82f6;">
                <h3 style="text-align: center; color: #1e40af; margin-bottom: 1rem;">📥 ENTRADA</h3>
                <div class="drop-items"></div>
            </div>
            <div class="drop-zone" data-category="proceso" style="background: #ede9fe; padding: 1.5rem; border-radius: 8px; min-height: 150px; border: 3px dashed #8b5cf6;">
                <h3 style="text-align: center; color: #5b21b6; margin-bottom: 1rem;">⚙️ PROCESO</h3>
                <div class="drop-items"></div>
            </div>
            <div class="drop-zone" data-category="salida" style="background: #d1fae5; padding: 1.5rem; border-radius: 8px; min-height: 150px; border: 3px dashed #10b981;">
                <h3 style="text-align: center; color: #065f46; margin-bottom: 1rem;">📤 SALIDA</h3>
                <div class="drop-items"></div>
            </div>
            <div class="drop-zone" data-category="retroalimentacion" style="background: #fef3c7; padding: 1.5rem; border-radius: 8px; min-height: 150px; border: 3px dashed #f59e0b;">
                <h3 style="text-align: center; color: #92400e; margin-bottom: 1rem;">🔄 RETROALIMENTACIÓN</h3>
                <div class="drop-items"></div>
            </div>
        </div>
        
        <div id="draggable-items" style="display: flex; flex-wrap: wrap; gap: 1rem; justify-content: center; padding: 2rem; background: #f8fafc; border-radius: 8px;">
            <div class="draggable-item" draggable="true" data-category="entrada">Materias primas</div>
            <div class="draggable-item" draggable="true" data-category="proceso">Ensamblaje</div>
            <div class="draggable-item" draggable="true" data-category="salida">Producto terminado</div>
            <div class="draggable-item" draggable="true" data-category="retroalimentacion">Control de calidad</div>
            <div class="draggable-item" draggable="true" data-category="entrada">Datos del usuario</div>
            <div class="draggable-item" draggable="true" data-category="proceso">Análisis de información</div>
            <div class="draggable-item" draggable="true" data-category="salida">Reporte generado</div>
            <div class="draggable-item" draggable="true" data-category="retroalimentacion">Evaluación de resultados</div>
            <div class="draggable-item" draggable="true" data-category="entrada">Energía eléctrica</div>
            <div class="draggable-item" draggable="true" data-category="proceso">Transformación</div>
        </div>
        
        <div style="text-align: center; margin-top: 2rem;">
            <button onclick="checkGame1()" class="btn-primary">Verificar Respuestas</button>
            <button onclick="resetGame1()" class="btn-secondary" style="margin-left: 1rem;">Reiniciar</button>
        </div>
        
        <div id="game1-feedback" style="margin-top: 2rem; padding: 1rem; border-radius: 8px; display: none;"></div>
    `;
    
    modal.style.display = 'block';
    initDragAndDrop();
}

function initDragAndDrop() {
    const draggables = document.querySelectorAll('.draggable-item');
    const dropZones = document.querySelectorAll('.drop-zone');
    
    draggables.forEach(draggable => {
        draggable.style.cssText = 'padding: 0.75rem 1.5rem; background: white; border: 2px solid #e2e8f0; border-radius: 8px; cursor: move; user-select: none; transition: all 0.3s;';
        
        draggable.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', draggable.dataset.category);
            draggable.style.opacity = '0.5';
        });
        
        draggable.addEventListener('dragend', (e) => {
            draggable.style.opacity = '1';
        });
    });
    
    dropZones.forEach(zone => {
        zone.addEventListener('dragover', (e) => {
            e.preventDefault();
            zone.style.borderStyle = 'solid';
        });
        
        zone.addEventListener('dragleave', (e) => {
            zone.style.borderStyle = 'dashed';
        });
        
        zone.addEventListener('drop', (e) => {
            e.preventDefault();
            zone.style.borderStyle = 'dashed';
            
            const draggedElement = document.querySelector('.draggable-item[style*="opacity: 0.5"]');
            if (draggedElement) {
                const dropItems = zone.querySelector('.drop-items');
                dropItems.appendChild(draggedElement);
            }
        });
    });
}

function checkGame1() {
    const dropZones = document.querySelectorAll('.drop-zone');
    let correct = 0;
    let total = 0;
    
    dropZones.forEach(zone => {
        const category = zone.dataset.category;
        const items = zone.querySelectorAll('.draggable-item');
        
        items.forEach(item => {
            total++;
            if (item.dataset.category === category) {
                correct++;
                item.style.background = '#d1fae5';
                item.style.borderColor = '#10b981';
            } else {
                item.style.background = '#fee2e2';
                item.style.borderColor = '#ef4444';
            }
        });
    });
    
    document.getElementById('score1').textContent = correct;
    
    const feedback = document.getElementById('game1-feedback');
    const percentage = (correct / total) * 100;
    
    if (percentage === 100) {
        feedback.style.cssText = 'display: block; background: #d1fae5; border-left: 4px solid #10b981; color: #065f46;';
        feedback.innerHTML = '<strong>¡Perfecto!</strong> Has clasificado correctamente todos los elementos del sistema. 🎉';
    } else if (percentage >= 70) {
        feedback.style.cssText = 'display: block; background: #fef3c7; border-left: 4px solid #f59e0b; color: #92400e;';
        feedback.innerHTML = `<strong>¡Bien!</strong> Has acertado ${correct} de ${total} elementos (${percentage.toFixed(0)}%). Revisa los elementos en rojo.`;
    } else {
        feedback.style.cssText = 'display: block; background: #fee2e2; border-left: 4px solid #ef4444; color: #991b1b;';
        feedback.innerHTML = `<strong>Sigue intentando.</strong> Has acertado ${correct} de ${total} elementos (${percentage.toFixed(0)}%). Revisa los conceptos y vuelve a intentar.`;
    }
}

function resetGame1() {
    const draggableContainer = document.getElementById('draggable-items');
    const allItems = document.querySelectorAll('.draggable-item');
    
    allItems.forEach(item => {
        item.style.background = 'white';
        item.style.borderColor = '#e2e8f0';
        draggableContainer.appendChild(item);
    });
    
    document.getElementById('score1').textContent = '0';
    document.getElementById('game1-feedback').style.display = 'none';
}

function startGame2() {
    const modal = document.getElementById('game-modal');
    const container = document.getElementById('game-container');
    
    container.innerHTML = `
        <h2 style="text-align: center; margin-bottom: 2rem;">Juego 2: Simulador de Sistema</h2>
        <p style="text-align: center; margin-bottom: 2rem;">Controla un sistema de temperatura y observa cómo la retroalimentación mantiene el equilibrio</p>
        
        <div style="max-width: 600px; margin: 0 auto;">
            <div style="background: white; padding: 2rem; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                <div style="text-align: center; margin-bottom: 2rem;">
                    <h3>Sistema de Control de Temperatura</h3>
                    <div style="font-size: 3rem; font-weight: bold; color: #2563eb; margin: 1rem 0;">
                        <span id="current-temp">20</span>°C
                    </div>
                    <div style="font-size: 1.2rem; color: #64748b;">
                        Objetivo: <span id="target-temp">20</span>°C
                    </div>
                </div>
                
                <div style="background: #f8fafc; padding: 1.5rem; border-radius: 8px; margin-bottom: 1.5rem;">
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Temperatura Objetivo:</label>
                    <input type="range" id="temp-slider" min="15" max="30" value="20" style="width: 100%;">
                    <div style="display: flex; justify-content: space-between; font-size: 0.9rem; color: #64748b;">
                        <span>15°C</span>
                        <span>30°C</span>
                    </div>
                </div>
                
                <div style="background: #f8fafc; padding: 1.5rem; border-radius: 8px; margin-bottom: 1.5rem;">
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Tipo de Retroalimentación:</label>
                    <select id="feedback-type" style="width: 100%; padding: 0.75rem; border: 2px solid #e2e8f0; border-radius: 8px; font-size: 1rem;">
                        <option value="negative">Negativa (Estabilizadora)</option>
                        <option value="positive">Positiva (Amplificadora)</option>
                        <option value="none">Sin Retroalimentación</option>
                    </select>
                </div>
                
                <div style="text-align: center;">
                    <button onclick="startSimulation()" class="btn-primary" id="sim-btn">Iniciar Simulación</button>
                    <button onclick="stopSimulation()" class="btn-secondary" style="margin-left: 1rem;">Detener</button>
                </div>
                
                <div id="sim-status" style="margin-top: 1.5rem; padding: 1rem; border-radius: 8px; background: #dbeafe; text-align: center; font-weight: 600;"></div>
            </div>
            
            <div style="margin-top: 2rem; padding: 1.5rem; background: #f8fafc; border-radius: 8px;">
                <h4 style="margin-bottom: 1rem;">📊 Observaciones:</h4>
                <ul style="list-style: none; padding: 0;">
                    <li style="padding: 0.5rem 0;">🔵 <strong>Retroalimentación Negativa:</strong> El sistema se ajusta automáticamente para alcanzar y mantener la temperatura objetivo.</li>
                    <li style="padding: 0.5rem 0;">🔴 <strong>Retroalimentación Positiva:</strong> Las desviaciones se amplifican, alejándose cada vez más del objetivo.</li>
                    <li style="padding: 0.5rem 0;">⚪ <strong>Sin Retroalimentación:</strong> El sistema no se ajusta, la temperatura fluctúa aleatoriamente.</li>
                </ul>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
    setupSimulation();
}

let simulationInterval = null;

function setupSimulation() {
    const slider = document.getElementById('temp-slider');
    const targetDisplay = document.getElementById('target-temp');
    
    slider.addEventListener('input', (e) => {
        targetDisplay.textContent = e.target.value;
    });
}

function startSimulation() {
    if (simulationInterval) {
        clearInterval(simulationInterval);
    }
    
    const targetTemp = parseInt(document.getElementById('temp-slider').value);
    const feedbackType = document.getElementById('feedback-type').value;
    let currentTemp = parseInt(document.getElementById('current-temp').textContent);
    const statusDiv = document.getElementById('sim-status');
    
    document.getElementById('sim-btn').disabled = true;
    
    simulationInterval = setInterval(() => {
        const diff = targetTemp - currentTemp;
        
        if (feedbackType === 'negative') {
            if (Math.abs(diff) < 0.5) {
                statusDiv.style.background = '#d1fae5';
                statusDiv.style.color = '#065f46';
                statusDiv.textContent = '✓ Sistema estabilizado - Retroalimentación negativa mantiene el equilibrio';
            } else {
                currentTemp += diff * 0.3;
                statusDiv.style.background = '#dbeafe';
                statusDiv.style.color = '#1e40af';
                statusDiv.textContent = '⚙️ Ajustando temperatura hacia el objetivo...';
            }
        } else if (feedbackType === 'positive') {
            currentTemp += diff * 0.5;
            if (Math.abs(diff) > 5) {
                currentTemp += (diff > 0 ? 1 : -1) * Math.random() * 2;
            }
            statusDiv.style.background = '#fee2e2';
            statusDiv.style.color = '#991b1b';
            statusDiv.textContent = '⚠️ Sistema inestable - Retroalimentación positiva amplifica las desviaciones';
        } else {
            currentTemp += (Math.random() - 0.5) * 2;
            statusDiv.style.background = '#fef3c7';
            statusDiv.style.color = '#92400e';
            statusDiv.textContent = '⚡ Sin control - El sistema fluctúa sin dirección';
        }
        
        document.getElementById('current-temp').textContent = currentTemp.toFixed(1);
    }, 500);
}

function stopSimulation() {
    if (simulationInterval) {
        clearInterval(simulationInterval);
        simulationInterval = null;
        document.getElementById('sim-btn').disabled = false;
        document.getElementById('sim-status').textContent = 'Simulación detenida';
        document.getElementById('sim-status').style.background = '#e2e8f0';
        document.getElementById('sim-status').style.color = '#475569';
    }
}

function startGame3() {
    const modal = document.getElementById('game-modal');
    const container = document.getElementById('game-container');
    
    const questions = [
        {
            question: "¿Cuál es la función principal de la retroalimentación negativa?",
            options: ["Amplificar cambios", "Mantener estabilidad", "Generar caos", "Eliminar entradas"],
            correct: 1
        },
        {
            question: "En un sistema de manufactura, ¿qué representa la materia prima?",
            options: ["Proceso", "Entrada", "Salida", "Retroalimentación"],
            correct: 1
        },
        {
            question: "¿Qué tipo de retroalimentación tiene un efecto viral en redes sociales?",
            options: ["Negativa", "Neutral", "Positiva", "Ninguna"],
            correct: 2
        },
        {
            question: "El proceso de transformación en un sistema convierte:",
            options: ["Salidas en entradas", "Entradas en salidas", "Retroalimentación en proceso", "Proceso en retroalimentación"],
            correct: 1
        },
        {
            question: "Un termostato es ejemplo de retroalimentación:",
            options: ["Positiva", "Negativa", "Neutral", "Inexistente"],
            correct: 1
        }
    ];
    
    let currentQuestion = 0;
    let score = 0;
    let timeLeft = 60;
    let timerInterval;
    
    function renderQuestion() {
        const q = questions[currentQuestion];
        container.innerHTML = `
            <h2 style="text-align: center; margin-bottom: 2rem;">Juego 3: Desafío de Sistemas ⚡</h2>
            
            <div style="max-width: 700px; margin: 0 auto;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 2rem; padding: 1rem; background: #f8fafc; border-radius: 8px;">
                    <div style="font-weight: 600;">
                        Pregunta ${currentQuestion + 1} de ${questions.length}
                    </div>
                    <div style="font-weight: 600; color: #2563eb;">
                        ⏱️ Tiempo: <span id="timer3">${timeLeft}</span>s
                    </div>
                    <div style="font-weight: 600; color: #10b981;">
                        ⭐ Puntaje: <span id="score3">${score}</span>
                    </div>
                </div>
                
                <div style="background: white; padding: 2rem; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); margin-bottom: 2rem;">
                    <h3 style="font-size: 1.3rem; margin-bottom: 2rem; color: #1e293b;">${q.question}</h3>
                    
                    <div id="game3-options" style="display: flex; flex-direction: column; gap: 1rem;">
                        ${q.options.map((opt, idx) => `
                            <button onclick="selectAnswer(${idx})" class="game3-option" style="padding: 1rem; background: white; border: 2px solid #e2e8f0; border-radius: 8px; text-align: left; cursor: pointer; transition: all 0.3s; font-size: 1rem;">
                                ${String.fromCharCode(65 + idx)}. ${opt}
                            </button>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
        
        const optionButtons = document.querySelectorAll('.game3-option');
        optionButtons.forEach(btn => {
            btn.addEventListener('mouseenter', function() {
                this.style.borderColor = '#2563eb';
                this.style.background = '#f8fafc';
            });
            btn.addEventListener('mouseleave', function() {
                if (!this.classList.contains('selected')) {
                    this.style.borderColor = '#e2e8f0';
                    this.style.background = 'white';
                }
            });
        });
        
        startTimer();
    }
    
    function startTimer() {
        if (timerInterval) clearInterval(timerInterval);
        
        timerInterval = setInterval(() => {
            timeLeft--;
            const timerEl = document.getElementById('timer3');
            if (timerEl) {
                timerEl.textContent = timeLeft;
                if (timeLeft <= 10) {
                    timerEl.style.color = '#ef4444';
                }
            }
            
            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                selectAnswer(-1);
            }
        }, 1000);
    }
    
    window.selectAnswer = function(selectedIdx) {
        clearInterval(timerInterval);
        
        const q = questions[currentQuestion];
        const options = document.querySelectorAll('.game3-option');
        
        options.forEach((opt, idx) => {
            opt.disabled = true;
            opt.style.cursor = 'not-allowed';
            
            if (idx === q.correct) {
                opt.style.background = '#d1fae5';
                opt.style.borderColor = '#10b981';
            }
            
            if (idx === selectedIdx && idx !== q.correct) {
                opt.style.background = '#fee2e2';
                opt.style.borderColor = '#ef4444';
            }
        });
        
        if (selectedIdx === q.correct) {
            score += 20;
            document.getElementById('score3').textContent = score;
        }
        
        setTimeout(() => {
            currentQuestion++;
            if (currentQuestion < questions.length) {
                timeLeft = 60;
                renderQuestion();
            } else {
                showGame3Results();
            }
        }, 2000);
    };
    
    function showGame3Results() {
        clearInterval(timerInterval);
        
        const percentage = (score / (questions.length * 20)) * 100;
        let message = '';
        let emoji = '';
        
        if (percentage === 100) {
            message = '¡Perfecto! Dominas completamente los conceptos.';
            emoji = '🏆';
        } else if (percentage >= 80) {
            message = '¡Excelente! Tienes un gran conocimiento.';
            emoji = '🌟';
        } else if (percentage >= 60) {
            message = '¡Bien! Vas por buen camino.';
            emoji = '👍';
        } else {
            message = 'Sigue estudiando, puedes mejorar.';
            emoji = '📚';
        }
        
        container.innerHTML = `
            <div style="text-align: center; max-width: 600px; margin: 0 auto;">
                <div style="font-size: 5rem; margin-bottom: 1rem;">${emoji}</div>
                <h2 style="margin-bottom: 1rem;">¡Juego Completado!</h2>
                <div style="font-size: 3rem; font-weight: bold; color: #2563eb; margin: 1rem 0;">
                    ${score} / ${questions.length * 20}
                </div>
                <p style="font-size: 1.2rem; color: #64748b; margin-bottom: 2rem;">${message}</p>
                <p style="font-size: 1rem; color: #64748b;">Porcentaje: ${percentage.toFixed(0)}%</p>
                <button onclick="startGame3()" class="btn-primary" style="margin-top: 2rem;">Jugar de Nuevo</button>
            </div>
        `;
    }
    
    modal.style.display = 'block';
    renderQuestion();
}

function closeGameModal() {
    const modal = document.getElementById('game-modal');
    modal.style.display = 'none';
    
    if (simulationInterval) {
        clearInterval(simulationInterval);
        simulationInterval = null;
    }
}

window.onclick = function(event) {
    const modal = document.getElementById('game-modal');
    if (event.target === modal) {
        closeGameModal();
    }
}
