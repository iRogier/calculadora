import React from 'react';

/**
 * Componente para mostrar el procedimiento paso a paso de un cálculo
 * @param {Object} props
 * @param {string[]} props.pasos - Array de pasos del procedimiento
 */
const ProcedimientoDisplay = ({ pasos }) => {
    if (!pasos || pasos.length === 0) {
        return null;
    }

    return (
        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <svg
                    className="w-6 h-6 text-indigo-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                </svg>
                Procedimiento
            </h3>

            <div className="space-y-3">
                {pasos.map((paso, index) => (
                    <div
                        key={index}
                        className="flex gap-3 items-start transition-all duration-200 hover:bg-indigo-50 p-2 rounded-lg"
                    >
                        {paso.trim() !== '' && (
                            <>
                                <span className="flex-shrink-0 w-7 h-7 bg-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                                    {index + 1}
                                </span>
                                <p className="text-gray-700 leading-relaxed pt-0.5 font-mono text-sm">
                                    {paso}
                                </p>
                            </>
                        )}
                        {paso.trim() === '' && (
                            <div className="w-full h-px bg-gray-200 my-2"></div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProcedimientoDisplay;
