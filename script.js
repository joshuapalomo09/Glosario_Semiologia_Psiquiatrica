// ============================================
// GLOSARIO DE SEMIOLOGÍA PSIQUIÁTRICA
// Script Principal - Lógica y Funcionalidades
// ============================================

// Estado global
let estadoActual = {
    busqueda: '',
    letraSeleccionada: 'all',
    categoriaSeleccionada: 'all',
    conceptosFiltrados: []
};

// Elementos del DOM
const elements = {
    searchInput: document.getElementById('searchInput'),
    clearSearch: document.getElementById('clearSearch'),
    glossaryContent: document.getElementById('glossaryContent'),
    noResults: document.getElementById('noResults'),
    resultCount: document.getElementById('resultCount'),
    alphabetBtns: document.querySelectorAll('.alpha-btn'),
    categoryBtns: document.querySelectorAll('.category-btn'),
    scrollTopBtn: document.getElementById('scrollTopBtn')
};

// ============================================
// INICIALIZACIÓN
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Inicializando Glosario...');
    
    // Agregar event listeners
    agregarListeners();
    
    // Cargar todos los conceptos inicialmente
    renderizarConceptos(CONCEPTOS);
    
    console.log('✓ Glosario iniciado correctamente');
});

// ============================================
// EVENT LISTENERS
// ============================================

function agregarListeners() {
    // Búsqueda
    elements.searchInput.addEventListener('input', manejarBusqueda);
    elements.clearSearch.addEventListener('click', limpiarBusqueda);
    
    // Filtros alfabéticos
    elements.alphabetBtns.forEach(btn => {
        btn.addEventListener('click', manejarFiltroAlfabetico);
    });
    
    // Filtros de categoría
    elements.categoryBtns.forEach(btn => {
        btn.addEventListener('click', manejarFiltroCategoria);
    });
    
    // Botón de scroll
    window.addEventListener('scroll', manejarScrollTop);
    elements.scrollTopBtn.addEventListener('click', scrollAlInicio);
}

// ============================================
// MANEJO DE BÚSQUEDA
// ============================================

function manejarBusqueda(e) {
    estadoActual.busqueda = e.target.value.toLowerCase().trim();
    aplicarFiltros();
}

function limpiarBusqueda() {
    elements.searchInput.value = '';
    estadoActual.busqueda = '';
    aplicarFiltros();
}

// ============================================
// MANEJO DE FILTROS
// ============================================

function manejarFiltroAlfabetico(e) {
    // Remover clase active anterior
    elements.alphabetBtns.forEach(btn => btn.classList.remove('active'));
    
    // Agregar clase active al botón clickeado
    e.target.classList.add('active');
    
    // Actualizar estado
    estadoActual.letraSeleccionada = e.target.dataset.filter;
    
    // Aplicar filtros
    aplicarFiltros();
}

function manejarFiltroCategoria(e) {
    // Remover clase active anterior
    elements.categoryBtns.forEach(btn => btn.classList.remove('active'));
    
    // Agregar clase active al botón clickeado
    e.target.classList.add('active');
    
    // Actualizar estado
    estadoActual.categoriaSeleccionada = e.target.dataset.category;
    
    // Aplicar filtros
    aplicarFiltros();
}

// ============================================
// LÓGICA DE FILTRADO
// ============================================

function aplicarFiltros() {
    let conceptosFiltrados = [...CONCEPTOS];
    
    // Filtro por búsqueda
    if (estadoActual.busqueda) {
        conceptosFiltrados = conceptosFiltrados.filter(c => {
            const textoBusqueda = (c.concepto.toLowerCase() + ' ' + c.definicion.toLowerCase());
            return textoBusqueda.includes(estadoActual.busqueda);
        });
    }
    
    // Filtro alfabético
    if (estadoActual.letraSeleccionada !== 'all') {
        conceptosFiltrados = conceptosFiltrados.filter(c => {
            return c.letra === estadoActual.letraSeleccionada;
        });
    }
    
    // Filtro de categoría
    if (estadoActual.categoriaSeleccionada !== 'all') {
        conceptosFiltrados = conceptosFiltrados.filter(c => {
            return c.categoria.toString() === estadoActual.categoriaSeleccionada;
        });
    }
    
    // Guardar resultados filtrados
    estadoActual.conceptosFiltrados = conceptosFiltrados;
    
    // Renderizar resultados
    renderizarConceptos(conceptosFiltrados);
    
    // Actualizar contador
    actualizarContador(conceptosFiltrados.length);
}

// ============================================
// RENDERIZACIÓN DE CONCEPTOS
// ============================================

function renderizarConceptos(conceptos) {
    // Limpiar contenedor
    elements.glossaryContent.innerHTML = '';
    
    // Mostrar mensaje si no hay resultados
    if (conceptos.length === 0) {
        elements.noResults.classList.remove('hidden');
        return;
    } else {
        elements.noResults.classList.add('hidden');
    }
    
    // Agrupar por letra para mejor visualización
    const conceptosPorLetra = agruparPorLetra(conceptos);
    
    // Crear tarjetas
    Object.keys(conceptosPorLetra).sort().forEach(letra => {
        const conceptosLetra = conceptosPorLetra[letra];
        
        // Agregar divisor de letra
        const divisor = document.createElement('div');
        divisor.className = 'letra-divisor';
        divisor.style.cssText = `
            grid-column: 1 / -1;
            padding: 20px 0 10px 0;
            border-top: 2px solid var(--border-color);
            margin-top: 10px;
        `;
        divisor.innerHTML = `<h2 style="
            font-size: 1.5rem;
            color: var(--primary-color);
            margin: 0;
            font-weight: 700;
        ">${letra}</h2>`;
        elements.glossaryContent.appendChild(divisor);
        
        // Agregar tarjetas de conceptos
        conceptosLetra.forEach(concepto => {
            const card = crearTarjetaConcepto(concepto);
            elements.glossaryContent.appendChild(card);
        });
    });
}

function agruparPorLetra(conceptos) {
    const agrupados = {};
    
    conceptos.forEach(c => {
        const letra = c.letra;
        if (!agrupados[letra]) {
            agrupados[letra] = [];
        }
        agrupados[letra].push(c);
    });
    
    return agrupados;
}

function crearTarjetaConcepto(concepto) {
    const card = document.createElement('div');
    card.className = 'concept-card';
    
    // Nombre de categoría
    const nombreCategoria = CATEGORIAS[concepto.categoria] || 'General';
    
    // Destacar palabras de búsqueda si hay
    let definicionFormateada = concepto.definicion;
    if (estadoActual.busqueda) {
        const regex = new RegExp(`(${estadoActual.busqueda})`, 'gi');
        definicionFormateada = definicionFormateada.replace(
            regex,
            '<mark style="background-color: #FFE4B5; padding: 2px 4px; border-radius: 3px; font-weight: 600;">$1</mark>'
        );
    }
    
    card.innerHTML = `
        <div class="concept-header">
            <h3 class="concept-title">${concepto.concepto}</h3>
            <span class="concept-category">${nombreCategoria.substring(0, 15)}...</span>
        </div>
        <p class="concept-definition">${definicionFormateada}</p>
    `;
    
    // Agregar evento para mostrar categoría completa en hover
    const categoryTag = card.querySelector('.concept-category');
    categoryTag.title = nombreCategoria;
    
    return card;
}

// ============================================
// ACTUALIZAR INFORMACIÓN
// ============================================

function actualizarContador(cantidad) {
    const total = CONCEPTOS.length;
    let texto = `Mostrando: <strong>${cantidad}</strong> de <strong>${total}</strong> conceptos`;
    
    if (cantidad === 0) {
        texto = 'No se encontraron resultados';
    } else if (cantidad === total) {
        texto = `Mostrando: <strong>${total}</strong> conceptos`;
    }
    
    elements.resultCount.innerHTML = texto;
}

// ============================================
// BOTÓN DE SCROLL AL INICIO
// ============================================

function manejarScrollTop() {
    if (window.scrollY > 300) {
        elements.scrollTopBtn.classList.add('show');
    } else {
        elements.scrollTopBtn.classList.remove('show');
    }
}

function scrollAlInicio() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ============================================
// BÚSQUEDA AVANZADA (Búsqueda por múltiples términos)
// ============================================

function busquedaAvanzada(termino) {
    const terminos = termino.toLowerCase().split(' ').filter(t => t.length > 0);
    
    return CONCEPTOS.filter(c => {
        const texto = (c.concepto + ' ' + c.definicion).toLowerCase();
        // Buscar si contiene TODOS los términos
        return terminos.every(t => texto.includes(t));
    });
}

// ============================================
// FUNCIONALIDADES ADICIONALES
// ============================================

// Permitir búsqueda con Enter
document.addEventListener('DOMContentLoaded', function() {
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && elements.searchInput === document.activeElement) {
            // La búsqueda ya se realiza en tiempo real con el evento 'input'
            e.preventDefault();
        }
    });
});

// Exportar funciones para uso externo
window.glossarioAPI = {
    buscar: (termino) => {
        elements.searchInput.value = termino;
        manejarBusqueda({ target: elements.searchInput });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    
    filtrarPorCategoria: (categoriaId) => {
        const btn = document.querySelector(`[data-category="${categoriaId}"]`);
        if (btn) {
            btn.click();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    },
    
    filtrarPorLetra: (letra) => {
        const btn = document.querySelector(`[data-filter="${letra}"]`);
        if (btn) {
            btn.click();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    },
    
    obtenerConceptosFiltrados: () => estadoActual.conceptosFiltrados,
    
    obtenerTodos: () => CONCEPTOS,
    
    obtenerPorCategoria: (categoriaId) => {
        return CONCEPTOS.filter(c => c.categoria === parseInt(categoriaId));
    }
};

console.log('✓ Script cargado correctamente');
