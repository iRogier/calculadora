import React, { useState } from 'react';
import {
    sumarMatrices,
    restarMatrices,
    multiplicarMatrices,
    validarDimensionesIguales,
    validarMultiplicacion,
    multiplicarMatrizPorEscalar
} from '../../utils/matrices';
import ProcedimientoDisplay from '../ProcedimientoDisplay';

const Matriz = () => {
    const [operacion, setOperacion] = useState('suma');
    const [filas1, setFilas1] = useState(2);
    const [columnas1, setColumnas1] = useState(2);
    const [filas2, setFilas2] = useState(2);
    const [columnas2, setColumnas2] = useState(2);

    // Estado para el escalar
    const [escalar, setEscalar] = useState(2);

    const [matriz1, setMatriz1] = useState(Array(2).fill().map(() => Array(2).fill(0)));
    const [matriz2, setMatriz2] = useState(Array(2).fill().map(() => Array(2).fill(0)));
    const [resultado, setResultado] = useState(null);
    const [pasos, setPasos] = useState([]);
    const [error, setError] = useState('');

    // Actualizar dimensiones de matriz 1
    const handleDimensionesMatriz1 = (f, c) => {
        const nuevasFilas = parseInt(f) || 1;
        const nuevasColumnas = parseInt(c) || 1;
        setFilas1(nuevasFilas);
        setColumnas1(nuevasColumnas);
        setMatriz1(Array(nuevasFilas).fill().map(() => Array(nuevasColumnas).fill(0)));

        // Si es suma o resta, ajustar matriz 2 automáticamente
        if (operacion === 'suma' || operacion === 'resta') {
            setFilas2(nuevasFilas);
            setColumnas2(nuevasColumnas);
            setMatriz2(Array(nuevasFilas).fill().map(() => Array(nuevasColumnas).fill(0)));
        }
    };

    // Actualizar dimensiones de matriz 2 (solo para multiplicación)
    const handleDimensionesMatriz2 = (f, c) => {
        const nuevasFilas = parseInt(f) || 1;
        const nuevasColumnas = parseInt(c) || 1;
        setFilas2(nuevasFilas);
        setColumnas2(nuevasColumnas);
        setMatriz2(Array(nuevasFilas).fill().map(() => Array(nuevasColumnas).fill(0)));
    };

    // Cambiar operación
    const handleCambiarOperacion = (op) => {
        setOperacion(op);
        setError('');
        setResultado(null);
        setPasos([]);

        // Para suma y resta, las matrices deben tener las mismas dimensiones
        if (op === 'suma' || op === 'resta') {
            setFilas2(filas1);
            setColumnas2(columnas1);
            setMatriz2(Array(filas1).fill().map(() => Array(columnas1).fill(0)));
        }
        // Para multiplicación, columnas de matriz1 = filas de matriz2
        else if (op === 'multiplicacion') {
            setFilas2(columnas1);
            setMatriz2(Array(columnas1).fill().map(() => Array(columnas2).fill(0)));
        }
        // Para escalar, no necesitamos configurar la matriz 2
    };

    // Actualizar valor de celda
    const handleCambiarValor = (matriz, fila, columna, valor) => {
        const nuevoValor = parseFloat(valor) || 0;
        if (matriz === 1) {
            const nuevaMatriz = [...matriz1];
            nuevaMatriz[fila][columna] = nuevoValor;
            setMatriz1(nuevaMatriz);
        } else {
            const nuevaMatriz = [...matriz2];
            nuevaMatriz[fila][columna] = nuevoValor;
            setMatriz2(nuevaMatriz);
        }
    };

    // Actualizar escalar
    const handleCambiarEscalar = (valor) => {
        setEscalar(valor);
    };

    // Calcular resultado
    const handleCalcular = () => {
        setError('');
        setResultado(null);
        setPasos([]);

        let res, procedimiento;

        try {
            if (operacion === 'suma') {
                if (!validarDimensionesIguales(matriz1, matriz2)) {
                    setError('Para sumar, ambas matrices deben tener las mismas dimensiones');
                    return;
                }
                ({ resultado: res, pasos: procedimiento } = sumarMatrices(matriz1, matriz2));
            } else if (operacion === 'resta') {
                if (!validarDimensionesIguales(matriz1, matriz2)) {
                    setError('Para restar, ambas matrices deben tener las mismas dimensiones');
                    return;
                }
                ({ resultado: res, pasos: procedimiento } = restarMatrices(matriz1, matriz2));
            } else if (operacion === 'multiplicacion') {
                if (!validarMultiplicacion(matriz1, matriz2)) {
                    setError(`Para multiplicar, el número de columnas de la primera matriz (${columnas1}) debe ser igual al número de filas de la segunda matriz (${filas2})`);
                    return;
                }
                ({ resultado: res, pasos: procedimiento } = multiplicarMatrices(matriz1, matriz2));
            } else if (operacion === 'escalar') {
                const valorEscalar = parseFloat(escalar);

                if (isNaN(valorEscalar)) {
                    setError('Por favor, ingresa un número válido para el escalar');
                    return;
                }

                ({ resultado: res, pasos: procedimiento } = multiplicarMatrizPorEscalar(matriz1, valorEscalar));
            }

            setResultado(res);
            setPasos(procedimiento);
        } catch (err) {
            setError('Error al calcular: ' + err.message);
        }
    };

    // Renderizar matriz como grid
    const renderMatriz = (matriz, numeroMatriz, filas, columnas) => (
        <div className="bg-white rounded-lg p-4 border border-gray-200">
            <h4 className="font-semibold text-gray-700 mb-3">
                Matriz {numeroMatriz === 1 ? 'A' : 'B'} ({filas}×{columnas})
            </h4>
            <div
                className="grid gap-2"
                style={{
                    gridTemplateColumns: `repeat(${columnas}, minmax(0, 1fr))`
                }}
            >
                {matriz.map((fila, i) =>
                    fila.map((valor, j) => (
                        <input
                            key={`${i}-${j}`}
                            type="number"
                            value={valor}
                            onChange={(e) => handleCambiarValor(numeroMatriz, i, j, e.target.value)}
                            className="w-full px-2 py-2 text-center border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        />
                    ))
                )}
            </div>
        </div>
    );

    // Renderizar matriz resultado
    const renderResultado = (matriz) => (
        <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl p-6 border border-indigo-200">
            <h4 className="font-bold text-indigo-700 mb-4 text-lg">
                Matriz Resultado ({matriz.length}×{matriz[0].length})
            </h4>
            <div
                className="grid gap-2"
                style={{
                    gridTemplateColumns: `repeat(${matriz[0].length}, minmax(0, 1fr))`
                }}
            >
                {matriz.map((fila, i) =>
                    fila.map((valor, j) => (
                        <div
                            key={`${i}-${j}`}
                            className="bg-white px-3 py-3 text-center border-2 border-indigo-300 rounded-lg font-bold text-indigo-900 shadow-sm"
                        >
                            {parseFloat(valor).toFixed(2).replace(/\.00$/, '')}
                        </div>
                    ))
                )}
            </div>
        </div>
    );

    return (
        <div className="space-y-6 animate-fadeIn">
            {/* Selector de operación */}
            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">
                    Operaciones Matriciales
                </h2>

                <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                        Selecciona la operación
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {[
                            { id: 'suma', label: 'Suma (A+B)' },
                            { id: 'resta', label: 'Resta (A-B)' },
                            { id: 'multiplicacion', label: 'Mult. (A×B)' },
                            { id: 'escalar', label: 'Escalar (k×A)' }
                        ].map((op) => (
                            <button
                                key={op.id}
                                onClick={() => handleCambiarOperacion(op.id)}
                                className={`
                  px-3 py-3 rounded-lg font-semibold text-sm transition-all duration-200
                  ${operacion === op.id
                                        ? 'bg-indigo-600 text-white shadow-md'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }
                `}
                            >
                                {op.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Dimensiones Matriz A */}
                <div className="grid md:grid-cols-2 gap-4 mb-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Dimensiones Matriz A
                        </label>
                        <div className="flex gap-2">
                            <input
                                type="number"
                                min="1"
                                max="5"
                                value={filas1}
                                onChange={(e) => handleDimensionesMatriz1(e.target.value, columnas1)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                                placeholder="Filas"
                            />
                            <span className="flex items-center text-gray-500">×</span>
                            <input
                                type="number"
                                min="1"
                                max="5"
                                value={columnas1}
                                onChange={(e) => handleDimensionesMatriz1(filas1, e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                                placeholder="Columnas"
                            />
                        </div>
                    </div>

                    {/* Dimensiones Matriz B */}
                    {operacion === 'multiplicacion' && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Dimensiones Matriz B
                            </label>
                            <div className="flex gap-2">
                                <input
                                    type="number"
                                    min="1"
                                    max="5"
                                    value={filas2}
                                    onChange={(e) => handleDimensionesMatriz2(e.target.value, columnas2)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                                    placeholder="Filas"
                                />
                                <span className="flex items-center text-gray-500">×</span>
                                <input
                                    type="number"
                                    min="1"
                                    max="5"
                                    value={columnas2}
                                    onChange={(e) => handleDimensionesMatriz2(filas2, e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                                    placeholder="Columnas"
                                />
                            </div>
                        </div>
                    )}

                    {/* Input para Escalar */}
                    {operacion === 'escalar' && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Valor del Escalar (k)
                            </label>
                            <input
                                type="number"
                                step="any"
                                value={escalar}
                                onChange={(e) => handleCambiarEscalar(e.target.value)}
                                className="w-full px-4 py-2 border border-blue-300 bg-blue-50 rounded-lg focus:ring-2 focus:ring-indigo-500 font-bold text-indigo-900"
                                placeholder="Ingresa un número"
                            />
                        </div>
                    )}
                </div>

                {/* Matrices de entrada */}
                <div className="grid md:grid-cols-2 gap-4 mb-6">
                    {renderMatriz(matriz1, 1, filas1, columnas1)}

                    {/* Mostrar segunda matriz solo si NO es operación escalar */}
                    {operacion !== 'escalar' && renderMatriz(matriz2, 2, filas2, columnas2)}

                    {/* Si es escalar, mostrar una vista previa de la operación */}
                    {operacion === 'escalar' && (
                        <div className="flex items-center justify-center p-4 bg-gray-50 rounded-lg border border-dashed border-gray-300 text-gray-500 italic">
                            Multiplicando Matriz A por {escalar || 'k'}...
                        </div>
                    )}
                </div>

                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
                        {error}
                    </div>
                )}

                <button
                    onClick={handleCalcular}
                    className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-indigo-700 hover:to-blue-700 transform hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg"
                >
                    Calcular
                </button>
            </div>

            {/* Resultados */}
            {resultado && (
                <div className="space-y-6 animate-slideUp">
                    {renderResultado(resultado)}
                    <ProcedimientoDisplay pasos={pasos} />
                </div>
            )}
        </div>
    );
};

export default Matriz;
