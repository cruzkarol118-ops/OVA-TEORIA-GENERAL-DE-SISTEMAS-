function checkExercise(exerciseNumber) {
    if (exerciseNumber === 1) {
        checkExercise1();
    } else if (exerciseNumber === 2) {
        checkExercise2();
    }
}

function checkExercise1() {
    const selects = document.querySelectorAll('[data-exercise="1"]');
    let correct = 0;
    let total = selects.length;
    let feedback = '';

    selects.forEach(select => {
        const answer = select.dataset.answer;
        const selected = select.value;
        
        if (selected === answer) {
            correct++;
            select.style.borderColor = '#10b981';
        } else {
            select.style.borderColor = '#ef4444';
        }
    });

    const feedbackDiv = document.getElementById('feedback-1');
    const percentage = (correct / total) * 100;

    if (percentage === 100) {
        feedbackDiv.className = 'feedback success show';
        feedback = `<strong>¡Excelente!</strong> Has identificado correctamente todos los componentes del sistema. ✓<br><br>
        <strong>Explicación:</strong><br>
        • <strong>A (Entrada):</strong> Los granos de café, agua y leche son recursos que ingresan al sistema desde el exterior.<br>
        • <strong>B (Proceso):</strong> La preparación de bebidas es la transformación que se realiza sobre las entradas.<br>
        • <strong>C (Salida):</strong> Las bebidas entregadas y el pago son los resultados que salen del sistema.<br>
        • <strong>D (Retroalimentación):</strong> Las encuestas proporcionan información que regresa al sistema para mejorarlo.`;
    } else if (percentage >= 50) {
        feedbackDiv.className = 'feedback partial show';
        feedback = `<strong>Bien!</strong> Has acertado ${correct} de ${total} respuestas (${percentage.toFixed(0)}%). <br><br>
        <strong>Revisa:</strong><br>
        • Las <strong>entradas</strong> son recursos que vienen del exterior<br>
        • Los <strong>procesos</strong> son las transformaciones que se realizan<br>
        • Las <strong>salidas</strong> son los resultados que se entregan<br>
        • La <strong>retroalimentación</strong> es información que regresa para mejorar el sistema`;
    } else {
        feedbackDiv.className = 'feedback error show';
        feedback = `<strong>Necesitas repasar.</strong> Has acertado ${correct} de ${total} respuestas (${percentage.toFixed(0)}%). <br><br>
        <strong>Recuerda:</strong><br>
        • <strong>Entrada:</strong> Recursos, información o materia que ingresa al sistema<br>
        • <strong>Proceso:</strong> Transformación que se realiza sobre las entradas<br>
        • <strong>Salida:</strong> Resultado o producto que genera el sistema<br>
        • <strong>Retroalimentación:</strong> Información sobre las salidas que regresa como entrada para ajustar el sistema`;
    }

    feedbackDiv.innerHTML = feedback;
}

function checkExercise2() {
    const selects = document.querySelectorAll('[data-exercise="2"]');
    let correct = 0;
    let total = selects.length;
    let feedback = '';

    selects.forEach(select => {
        const answer = select.dataset.answer;
        const selected = select.value;
        
        if (selected === answer) {
            correct++;
            select.style.borderColor = '#10b981';
        } else {
            select.style.borderColor = '#ef4444';
        }
    });

    const feedbackDiv = document.getElementById('feedback-2');
    const percentage = (correct / total) * 100;

    if (percentage === 100) {
        feedbackDiv.className = 'feedback success show';
        feedback = `<strong>¡Perfecto!</strong> Dominas los conceptos de retroalimentación positiva y negativa. ✓<br><br>
        <strong>Explicación:</strong><br>
        • <strong>Retroalimentación Negativa (1 y 3):</strong> Busca mantener el equilibrio y estabilidad del sistema, contrarrestando desviaciones.<br>
        • <strong>Retroalimentación Positiva (2 y 4):</strong> Amplifica los cambios, puede llevar a crecimiento exponencial o inestabilidad.`;
    } else if (percentage >= 50) {
        feedbackDiv.className = 'feedback partial show';
        feedback = `<strong>Vas bien!</strong> Has acertado ${correct} de ${total} respuestas (${percentage.toFixed(0)}%). <br><br>
        <strong>Diferencias clave:</strong><br>
        • <strong>Negativa:</strong> Estabiliza, mantiene equilibrio, contrarresta cambios<br>
        • <strong>Positiva:</strong> Amplifica, refuerza cambios, puede generar crecimiento o colapso`;
    } else {
        feedbackDiv.className = 'feedback error show';
        feedback = `<strong>Repasa el concepto.</strong> Has acertado ${correct} de ${total} respuestas (${percentage.toFixed(0)}%). <br><br>
        <strong>Recuerda:</strong><br>
        • <strong>Retroalimentación Negativa:</strong> Como un termostato, busca mantener el sistema estable<br>
        • <strong>Retroalimentación Positiva:</strong> Como un efecto viral, amplifica y refuerza los cambios`;
    }

    feedbackDiv.innerHTML = feedback;
}

function validateSystemDesign() {
    const systemName = document.getElementById('system-name').value.trim();
    const systemInput = document.getElementById('system-input').value.trim();
    const systemProcess = document.getElementById('system-process').value.trim();
    const systemOutput = document.getElementById('system-output').value.trim();
    const systemFeedback = document.getElementById('system-feedback').value.trim();
    
    const feedbackDiv = document.getElementById('feedback-3');
    let feedback = '';
    let score = 0;
    let suggestions = [];

    if (systemName === '') {
        suggestions.push('• Debes proporcionar un nombre para tu sistema');
    } else {
        score += 20;
    }

    if (systemInput === '') {
        suggestions.push('• Describe las entradas de tu sistema (recursos, información, materia)');
    } else if (systemInput.length < 20) {
        suggestions.push('• Las entradas necesitan más detalle (al menos 20 caracteres)');
        score += 10;
    } else {
        score += 20;
    }

    if (systemProcess === '') {
        suggestions.push('• Describe los procesos de transformación de tu sistema');
    } else if (systemProcess.length < 20) {
        suggestions.push('• Los procesos necesitan más detalle (al menos 20 caracteres)');
        score += 10;
    } else {
        score += 20;
    }

    if (systemOutput === '') {
        suggestions.push('• Describe las salidas de tu sistema (productos, resultados)');
    } else if (systemOutput.length < 20) {
        suggestions.push('• Las salidas necesitan más detalle (al menos 20 caracteres)');
        score += 10;
    } else {
        score += 20;
    }

    if (systemFeedback === '') {
        suggestions.push('• Describe la retroalimentación de tu sistema');
    } else if (systemFeedback.length < 20) {
        suggestions.push('• La retroalimentación necesita más detalle (al menos 20 caracteres)');
        score += 10;
    } else {
        score += 20;
    }

    if (score === 100) {
        feedbackDiv.className = 'feedback success show';
        feedback = `<strong>¡Excelente diseño de sistema!</strong> ✓<br><br>
        Has completado todos los componentes del sistema:<br>
        • <strong>Sistema:</strong> ${systemName}<br>
        • <strong>Entrada:</strong> Definida correctamente<br>
        • <strong>Proceso:</strong> Definido correctamente<br>
        • <strong>Salida:</strong> Definida correctamente<br>
        • <strong>Retroalimentación:</strong> Definida correctamente<br><br>
        <strong>Puntaje:</strong> ${score}/100<br><br>
        Tu diseño demuestra comprensión de los conceptos fundamentales de TGS. ¡Bien hecho!`;
    } else if (score >= 60) {
        feedbackDiv.className = 'feedback partial show';
        feedback = `<strong>Buen intento!</strong> Puntaje: ${score}/100<br><br>
        <strong>Sugerencias para mejorar:</strong><br>
        ${suggestions.join('<br>')}`;
    } else {
        feedbackDiv.className = 'feedback error show';
        feedback = `<strong>Necesitas completar más información.</strong> Puntaje: ${score}/100<br><br>
        <strong>Debes mejorar:</strong><br>
        ${suggestions.join('<br>')}<br><br>
        Recuerda que cada componente debe estar bien definido y con suficiente detalle.`;
    }

    feedbackDiv.innerHTML = feedback;
}

document.addEventListener('DOMContentLoaded', function() {
    const exerciseSelects = document.querySelectorAll('.exercise-select');
    exerciseSelects.forEach(select => {
        select.addEventListener('change', function() {
            this.style.borderColor = '#e2e8f0';
        });
    });
});
