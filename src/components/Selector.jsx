import React from 'react';

/**
 * Componente de selector con tabs para elegir la calculadora
 * @param {Object} props
 * @param {string} props.activo - Identificador de la calculadora activa
 * @param {Function} props.onChange - Función callback al cambiar de calculadora
 */
const Selector = ({ activo, onChange }) => {
    const opciones = [
        { id: 'media', label: 'Media', icon: '📊' },
        { id: 'mediana', label: 'Mediana', icon: '📈' },
        { id: 'moda', label: 'Moda', icon: '📉' },
        { id: 'matriz', label: 'Matrices', icon: '🔢' }
    ];

    return (
        <div className="bg-white rounded-2xl shadow-lg p-2 mb-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {opciones.map((opcion) => (
                    <button
                        key={opcion.id}
                        onClick={() => onChange(opcion.id)}
                        className={`
              relative px-6 py-4 rounded-xl font-semibold text-sm md:text-base
              transition-all duration-300 transform
              ${activo === opcion.id
                                ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-lg scale-105'
                                : 'bg-gray-50 text-gray-600 hover:bg-gray-100 hover:scale-102'
                            }
            `}
                    >
                        <div className="flex flex-col items-center gap-2">
                            <span className="text-2xl">{opcion.icon}</span>
                            <span>{opcion.label}</span>
                        </div>

                        {activo === opcion.id && (
                            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-3 h-3 bg-indigo-600 rotate-45"></div>
                        )}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default Selector;
