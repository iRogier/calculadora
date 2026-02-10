import React from 'react';

/**
 * Componente para mostrar el resultado de un cálculo
 * @param {Object} props
 * @param {string} props.titulo - Título del resultado
 * @param {number|string|number[]} props.valor - Valor del resultado
 * @param {string} [props.unidad] - Unidad opcional del resultado
 */
const ResultadoDisplay = ({ titulo, valor, unidad = '' }) => {
    // Formatear el valor según su tipo
    const formatearValor = () => {
        if (Array.isArray(valor)) {
            return valor.join(', ');
        }
        if (typeof valor === 'number') {
            return valor.toFixed(4);
        }
        return valor;
    };

    return (
        <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl shadow-lg p-6 border border-indigo-100 transition-all duration-300 hover:shadow-xl">
            <h3 className="text-lg font-semibold text-indigo-700 mb-3">
                {titulo}
            </h3>
            <div className="flex items-baseline justify-center gap-2">
                <span className="text-5xl font-bold text-indigo-900">
                    {formatearValor()}
                </span>
                {unidad && (
                    <span className="text-2xl font-medium text-indigo-600">
                        {unidad}
                    </span>
                )}
            </div>
        </div>
    );
};

export default ResultadoDisplay;
