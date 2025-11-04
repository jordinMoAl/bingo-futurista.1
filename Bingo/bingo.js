// bingo.js

// --- 1. DATOS DEL JUEGO: (25 pares de Conceptos/Definiciones para cartón 5x5) ---
const DATOS_JUEGO = [
    // 12 Conceptos Sencillos (Primaria/Secundaria)
    { concepto: "Sol", definicion: "Estrella central de nuestro sistema solar." },
    { concepto: "Agua", definicion: "Líquido esencial para la vida." },
    { concepto: "Oxígeno", definicion: "Gas que respiramos para vivir." },
    { concepto: "Raíz", definicion: "Parte de la planta que absorbe nutrientes." },
    { concepto: "Perú", definicion: "País andino conocido por Machu Picchu." },
    { concepto: "Lima", definicion: "La capital de la República del Perú." },
    { concepto: "Océano", definicion: "Gran masa de agua salada." },
    { concepto: "Continente", definicion: "Gran extensión de tierra separada por océanos." },
    { concepto: "Triángulo", definicion: "Figura geométrica de tres lados." },
    { concepto: "Sustantivo", definicion: "Palabra que nombra personas, animales o cosas." },
    { concepto: "Adjetivo", definicion: "Palabra que describe a un sustantivo." },
    { concepto: "Suma", definicion: "Operación de juntar o añadir cantidades." },
    // 13 Conceptos Adicionales (para completar los 25 pares)
    { concepto: "Cerebro", definicion: "Centro de control del sistema nervioso." },
    { concepto: "Pulmones", definicion: "Órganos principales de la respiración." },
    { concepto: "Hígado", definicion: "Filtra toxinas de la sangre." },
    { concepto: "Mitocondria", definicion: "Central energética de la célula." },
    { concepto: "Célula", definicion: "Unidad fundamental de todo ser vivo." },
    { concepto: "Gravedad", definicion: "Fuerza que atrae a los cuerpos entre sí." },
    { concepto: "Ecuación", definicion: "Igualdad con al menos una incógnita." },
    { concepto: "Hipotenusa", definicion: "Lado opuesto al ángulo recto." },
    { concepto: "Vertebrado", definicion: "Animal que posee columna vertebral." },
    { concepto: "ADN", definicion: "Material que contiene la información genética." },
    { concepto: "Volcán", definicion: "Abertura por donde sale magma." },
    { concepto: "Ecosistema", definicion: "Conjunto de seres vivos y el ambiente." },
    { concepto: "Núcleo", definicion: "Parte central de un átomo o célula." }
];

let conceptosCarton = [];
let definicionesDisponibles = [];
let currentDefinicion = null;
let isBingoAchieved = false;

const cardElement = document.getElementById('bingoCard');
const conceptoCantadoElement = document.getElementById('conceptoCantado');
const messageElement = document.getElementById('message');
const nextConceptBtn = document.getElementById('nextConceptBtn');

const GRID_SIZE = 5; // VUELVE A 5 (5x5 = 25 casillas)

// --- 2. FUNCIONES DE UTILIDAD ---

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Genera un cartón de 5x5
function generateBingoCard() {
    // Necesitamos 24 conceptos + 1 central libre
    const conceptosTotal = DATOS_JUEGO.map(item => item.concepto);
    shuffle(conceptosTotal);
    
    // Seleccionamos 24 conceptos y añadimos el espacio libre en el centro (índice 12)
    conceptosCarton = conceptosTotal.slice(0, 24);
    conceptosCarton.splice(12, 0, 'FREE SPACE'); // Posición central para 5x5
    
    cardElement.innerHTML = '';
    
    conceptosCarton.forEach((concepto, index) => {
        const cell = document.createElement('div');
        cell.classList.add('bingo-cell');
        
        if (concepto === 'FREE SPACE') {
            cell.textContent = 'BINGO';
            cell.classList.add('free-space', 'marked');
            cell.dataset.marked = true;
        } else {
            cell.textContent = concepto;
            cell.dataset.index = index; 
            cell.dataset.marked = false;
            cell.addEventListener('click', markCell);
        }
        cardElement.appendChild(cell);
    });
}

// Verifica si se ha logrado un Bingo (5 en línea para el cartón 5x5)
function checkBingo() {
    if (isBingoAchieved) return;
    
    const winningPatterns = [];
    
    // Filas y Columnas (0-24)
    for (let i = 0; i < GRID_SIZE; i++) {
        let row = [];
        let col = [];
        for (let j = 0; j < GRID_SIZE; j++) {
            row.push(i * GRID_SIZE + j);
            col.push(j * GRID_SIZE + i);
        }
        winningPatterns.push(row, col);
    }
    
    // Diagonales
    let diag1 = []; // 0, 6, 12, 18, 24
    let diag2 = []; // 4, 8, 12, 16, 20
    for (let i = 0; i < GRID_SIZE; i++) {
        diag1.push(i * GRID_SIZE + i);
        diag2.push(i * GRID_SIZE + (GRID_SIZE - 1 - i));
    }
    winningPatterns.push(diag1, diag2);

    const cells = Array.from(cardElement.querySelectorAll('.bingo-cell'));

    const bingoFound = winningPatterns.some(pattern => {
        return pattern.every(index => {
            const cell = cells[index];
            return cell && cell.classList.contains('marked');
        });
    });

    if (bingoFound) {
        isBingoAchieved = true;
        conceptoCantadoElement.textContent = "¡¡BINGO LOGRADO!! 🏆🎉";
        messageElement.textContent = "¡Felicidades! Has completado una línea de 5.";
        nextConceptBtn.disabled = true;
        nextConceptBtn.style.background = 'gray';
        nextConceptBtn.style.boxShadow = 'none';
        nextConceptBtn.textContent = "¡Juego Finalizado!";
    }
}

function markCell(event) {
    if (isBingoAchieved) return;
    
    const cell = event.target;
    const conceptoCasilla = cell.textContent;
    
    if (!currentDefinicion) {
        messageElement.textContent = "¡Canta un concepto primero! Presiona el botón.";
        return;
    }

    const match = DATOS_JUEGO.find(item => item.definicion === currentDefinicion);

    if (match && match.concepto === conceptoCasilla) {
        if (!cell.classList.contains('marked')) {
            cell.classList.add('marked');
            cell.dataset.marked = true;
            messageElement.textContent = `¡CORRECTO! Marcaste: ${conceptoCasilla}`;
            checkBingo();
        }
    } else {
        messageElement.textContent = `ERROR. Ese concepto no coincide con: ${currentDefinicion.substring(0, 30)}... (Vuelve a intentarlo)`;
    }
}

function nextConcept() {
    if (isBingoAchieved) return;

    if (definicionesDisponibles.length === 0) {
        conceptoCantadoElement.textContent = "¡Todas las definiciones han sido cantadas! Fin del Juego.";
        nextConceptBtn.disabled = true;
        nextConceptBtn.style.background = 'gray';
        return;
    }

    shuffle(definicionesDisponibles);
    currentDefinicion = definicionesDisponibles.pop(); 
    
    conceptoCantadoElement.textContent = currentDefinicion;
    messageElement.textContent = "¡Busca el CONCEPTO que coincide con esta DEFINICIÓN y haz clic para marcarlo!";
}

// --- 3. INICIO DEL JUEGO ---

document.addEventListener('DOMContentLoaded', () => {
    definicionesDisponibles = DATOS_JUEGO.map(item => item.definicion);
    
    generateBingoCard();
    nextConceptBtn.addEventListener('click', nextConcept);
});