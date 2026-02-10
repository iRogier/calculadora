/**
 * Calcula la media aritmética de un conjunto de valores
 * @param {number[]} valores - Array de números
 * @returns {{resultado: number, pasos: string[]}} - Objeto con el resultado y los pasos del cálculo
 */
export function calcularMedia(valores) {
    const pasos = [];

    pasos.push(`Valores ingresados: ${valores.join(', ')}`);
    pasos.push(`Cantidad de valores (n): ${valores.length}`);

    const suma = valores.reduce((acc, val) => acc + val, 0);
    pasos.push(`Suma de valores: ${valores.join(' + ')} = ${suma}`);

    const resultado = suma / valores.length;
    pasos.push(`Fórmula: Media = Suma / n = ${suma} / ${valores.length}`);
    pasos.push(`Media = ${resultado.toFixed(4)}`);

    return { resultado, pasos };
}

/**
 * Calcula la mediana de un conjunto de valores
 * @param {number[]} valores - Array de números
 * @returns {{resultado: number, pasos: string[]}} - Objeto con el resultado y los pasos del cálculo
 */
export function calcularMediana(valores) {
    const pasos = [];

    pasos.push(`Valores ingresados: ${valores.join(', ')}`);

    const ordenados = [...valores].sort((a, b) => a - b);
    pasos.push(`Valores ordenados: ${ordenados.join(', ')}`);

    const n = ordenados.length;
    pasos.push(`Cantidad de valores (n): ${n}`);

    let resultado;

    if (n % 2 === 0) {
        // Par: promedio de los dos valores centrales
        const medio1 = ordenados[n / 2 - 1];
        const medio2 = ordenados[n / 2];
        resultado = (medio1 + medio2) / 2;
        pasos.push(`n es par, tomamos los valores en posiciones ${n / 2} y ${n / 2 + 1}`);
        pasos.push(`Valores centrales: ${medio1} y ${medio2}`);
        pasos.push(`Mediana = (${medio1} + ${medio2}) / 2 = ${resultado}`);
    } else {
        // Impar: valor central
        const indice = Math.floor(n / 2);
        resultado = ordenados[indice];
        pasos.push(`n es impar, tomamos el valor en posición ${indice + 1}`);
        pasos.push(`Mediana = ${resultado}`);
    }

    return { resultado, pasos };
}

/**
 * Calcula la moda de un conjunto de valores
 * @param {number[]} valores - Array de números
 * @returns {{resultado: number|number[]|string, pasos: string[]}} - Objeto con el resultado y los pasos del cálculo
 */
export function calcularModa(valores) {
    const pasos = [];

    pasos.push(`Valores ingresados: ${valores.join(', ')}`);

    // Contar frecuencias
    const frecuencias = {};
    valores.forEach(val => {
        frecuencias[val] = (frecuencias[val] || 0) + 1;
    });

    pasos.push('Tabla de frecuencias:');
    Object.entries(frecuencias).forEach(([valor, freq]) => {
        pasos.push(`  ${valor}: ${freq} ${freq === 1 ? 'vez' : 'veces'}`);
    });

    // Encontrar la frecuencia máxima
    const maxFrecuencia = Math.max(...Object.values(frecuencias));
    pasos.push(`Frecuencia máxima: ${maxFrecuencia}`);

    // Encontrar todos los valores con la frecuencia máxima
    const modas = Object.entries(frecuencias)
        .filter(([_, freq]) => freq === maxFrecuencia)
        .map(([valor, _]) => parseFloat(valor));

    let resultado;

    if (maxFrecuencia === 1) {
        resultado = 'No hay moda (todos los valores aparecen una sola vez)';
        pasos.push(resultado);
    } else if (modas.length === 1) {
        resultado = modas[0];
        pasos.push(`Moda = ${resultado} (aparece ${maxFrecuencia} veces)`);
    } else {
        resultado = modas;
        pasos.push(`Modas = ${modas.join(', ')} (distribución multimodal, cada valor aparece ${maxFrecuencia} veces)`);
    }

    return { resultado, pasos };
}
