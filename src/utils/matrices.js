/**
 * Suma dos matrices
 * @param {number[][]} matriz1 - Primera matriz
 * @param {number[][]} matriz2 - Segunda matriz
 * @returns {{resultado: number[][], pasos: string[]}} - Objeto con la matriz resultado y los pasos
 */
export function sumarMatrices(matriz1, matriz2) {
    const pasos = [];

    const filas = matriz1.length;
    const columnas = matriz1[0].length;

    pasos.push(`Dimensiones: ${filas}×${columnas}`);
    pasos.push('Operación: Suma de matrices (A + B)');
    pasos.push('Fórmula: C[i][j] = A[i][j] + B[i][j]');
    pasos.push('');

    const resultado = [];

    for (let i = 0; i < filas; i++) {
        resultado[i] = [];
        for (let j = 0; j < columnas; j++) {
            resultado[i][j] = matriz1[i][j] + matriz2[i][j];
            pasos.push(`C[${i + 1}][${j + 1}] = ${matriz1[i][j]} + ${matriz2[i][j]} = ${resultado[i][j]}`);
        }
    }

    return { resultado, pasos };
}

/**
 * Resta dos matrices
 * @param {number[][]} matriz1 - Primera matriz
 * @param {number[][]} matriz2 - Segunda matriz
 * @returns {{resultado: number[][], pasos: string[]}} - Objeto con la matriz resultado y los pasos
 */
export function restarMatrices(matriz1, matriz2) {
    const pasos = [];

    const filas = matriz1.length;
    const columnas = matriz1[0].length;

    pasos.push(`Dimensiones: ${filas}×${columnas}`);
    pasos.push('Operación: Resta de matrices (A - B)');
    pasos.push('Fórmula: C[i][j] = A[i][j] - B[i][j]');
    pasos.push('');

    const resultado = [];

    for (let i = 0; i < filas; i++) {
        resultado[i] = [];
        for (let j = 0; j < columnas; j++) {
            resultado[i][j] = matriz1[i][j] - matriz2[i][j];
            pasos.push(`C[${i + 1}][${j + 1}] = ${matriz1[i][j]} - ${matriz2[i][j]} = ${resultado[i][j]}`);
        }
    }

    return { resultado, pasos };
}

/**
 * Multiplica dos matrices
 * @param {number[][]} matriz1 - Primera matriz (m×n)
 * @param {number[][]} matriz2 - Segunda matriz (n×p)
 * @returns {{resultado: number[][], pasos: string[]}} - Objeto con la matriz resultado y los pasos
 */
export function multiplicarMatrices(matriz1, matriz2) {
    const pasos = [];

    const m = matriz1.length;        // filas de matriz1
    const n = matriz1[0].length;     // columnas de matriz1 / filas de matriz2
    const p = matriz2[0].length;     // columnas de matriz2

    pasos.push(`Dimensiones: A(${m}×${n}) × B(${n}×${p}) = C(${m}×${p})`);
    pasos.push('Operación: Multiplicación de matrices (A × B)');
    pasos.push('Fórmula: C[i][j] = Σ(A[i][k] × B[k][j]) para k=1 hasta n');
    pasos.push('');

    const resultado = [];

    for (let i = 0; i < m; i++) {
        resultado[i] = [];
        for (let j = 0; j < p; j++) {
            let suma = 0;
            const terminos = [];

            for (let k = 0; k < n; k++) {
                const producto = matriz1[i][k] * matriz2[k][j];
                suma += producto;
                terminos.push(`(${matriz1[i][k]}×${matriz2[k][j]})`);
            }

            resultado[i][j] = suma;
            pasos.push(`C[${i + 1}][${j + 1}] = ${terminos.join(' + ')} = ${suma}`);
        }
    }

    return { resultado, pasos };
}

/**
 * Multiplica una matriz por un escalar (número real)
 * @param {number[][]} matriz - Matriz a multiplicar
 * @param {number} escalar - Número real escalar
 * @returns {{resultado: number[][], pasos: string[]}} - Objeto con la matriz resultado y los pasos
 */
export function multiplicarMatrizPorEscalar(matriz, escalar) {
    const pasos = [];

    // Validar que la matriz no esté vacía
    if (!matriz || matriz.length === 0) {
        throw new Error("La matriz no puede estar vacía");
    }

    const filas = matriz.length;
    const columnas = matriz[0].length;

    pasos.push(`Dimensiones: ${filas}×${columnas}`);
    pasos.push(`Escalar (k): ${escalar}`);
    pasos.push('Operación: Multiplicación por escalar (k × A)');
    pasos.push('Fórmula: C[i][j] = k × A[i][j]');
    pasos.push('');

    const resultado = [];

    for (let i = 0; i < filas; i++) {
        resultado[i] = [];
        for (let j = 0; j < columnas; j++) {
            const valorOriginal = matriz[i][j];
            const producto = valorOriginal * escalar;
            resultado[i][j] = producto;

            // Formatear la explicación del paso
            pasos.push(`C[${i + 1}][${j + 1}] = ${escalar} × ${valorOriginal} = ${producto}`);
        }
    }

    return { resultado, pasos };
}

/**
 * Valida que dos matrices tengan las mismas dimensiones
 * @param {number[][]} matriz1 - Primera matriz
 * @param {number[][]} matriz2 - Segunda matriz
 * @returns {boolean} - true si tienen las mismas dimensiones
 */
export function validarDimensionesIguales(matriz1, matriz2) {
    if (!matriz1 || !matriz2 || matriz1.length === 0 || matriz2.length === 0) {
        return false;
    }

    return matriz1.length === matriz2.length &&
        matriz1[0].length === matriz2[0].length;
}

/**
 * Valida que dos matrices se puedan multiplicar
 * @param {number[][]} matriz1 - Primera matriz
 * @param {number[][]} matriz2 - Segunda matriz
 * @returns {boolean} - true si se pueden multiplicar
 */
export function validarMultiplicacion(matriz1, matriz2) {
    if (!matriz1 || !matriz2 || matriz1.length === 0 || matriz2.length === 0) {
        return false;
    }

    return matriz1[0].length === matriz2.length;
}
