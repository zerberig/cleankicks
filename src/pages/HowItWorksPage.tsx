import React from 'react';
import SectionWrapper from '../components/ui/SectionWrapper';

const HowItWorksPage: React.FC = () => {
    return (
        <div className="bg-gray-50 min-h-screen">
            <SectionWrapper>
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-16">
                        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
                            CÓMO USAR CLEANKICKS: <br />
                            <span className="text-brand-yellow">GUÍA COMPLETA</span>
                        </h1>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Lavar tus tenis nunca fue tan fácil. Sigue estos pasos y tendrás calzado impecable en menos de una hora.
                        </p>
                    </div>

                    <div className="space-y-12">
                        {/* Step 1 */}
                        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100">
                            <div className="flex flex-col md:flex-row gap-8 items-start">
                                <div className="bg-gray-900 text-white text-3xl font-bold w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0">
                                    1
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Prepara tus tenis</h2>
                                    <p className="text-gray-600 text-lg leading-relaxed mb-4">
                                        Antes de meter tus tenis a la bolsa, retira las agujetas y plantillas si son removibles. Esto permite una limpieza más profunda. Sacude el exceso de tierra o lodo seco.
                                    </p>
                                    <div className="bg-yellow-50 border-l-4 border-brand-yellow p-4 rounded-r-lg">
                                        <p className="text-yellow-800 font-medium">
                                            💡 Tip Pro: Las agujetas puedes meterlas en una bolsa de malla pequeña o dentro de una funda de almohada.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Step 2 */}
                        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100">
                            <div className="flex flex-col md:flex-row gap-8 items-start">
                                <div className="bg-gray-900 text-white text-3xl font-bold w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0">
                                    2
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Coloca los tenis en CleanKicks</h2>
                                    <p className="text-gray-600 text-lg leading-relaxed">
                                        Abre la cremallera completamente y coloca tus tenis dentro de la bolsa. Puedes meter uno o dos tenis dependiendo del tamaño. Asegúrate de que queden cómodos, sin forzar.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Step 3 */}
                        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100">
                            <div className="flex flex-col md:flex-row gap-8 items-start">
                                <div className="bg-gray-900 text-white text-3xl font-bold w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0">
                                    3
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Asegura el cierre</h2>
                                    <p className="text-gray-600 text-lg leading-relaxed">
                                        Cierra la cremallera hasta el final y engancha el clip de seguridad. Este paso es crucial: el clip evita que la bolsa se abra durante el ciclo de centrifugado.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Step 4 */}
                        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100">
                            <div className="flex flex-col md:flex-row gap-8 items-start">
                                <div className="bg-gray-900 text-white text-3xl font-bold w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0">
                                    4
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Programa tu lavadora</h2>
                                    <p className="text-gray-600 text-lg leading-relaxed mb-6">
                                        Selecciona ciclo delicado o para ropa sensible. Usa agua fría (máximo 30°C). Agrega tu detergente habitual, preferiblemente líquido.
                                    </p>

                                    <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                                        <h4 className="font-bold text-gray-900 mb-3 uppercase text-sm tracking-wider">Configuración recomendada</h4>
                                        <ul className="space-y-2 text-gray-700">
                                            <li>• <strong>Ciclo:</strong> Delicado / Prendas delicadas</li>
                                            <li>• <strong>Temperatura:</strong> Fría (máx. 30°C)</li>
                                            <li>• <strong>Centrifugado:</strong> Bajo o medio</li>
                                            <li>• <strong>Detergente:</strong> Líquido (evita el polvo)</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Step 5 */}
                        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100">
                            <div className="flex flex-col md:flex-row gap-8 items-start">
                                <div className="bg-gray-900 text-white text-3xl font-bold w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0">
                                    5
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Secado (Opcional)</h2>
                                    <p className="text-gray-600 text-lg leading-relaxed">
                                        Puedes meter la bolsa directo a la secadora en temperatura baja por 20-30 minutos. Alternativamente, saca los tenis y déjalos secar al aire libre, nunca bajo sol directo.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Result */}
                        <div className="bg-brand-yellow rounded-3xl p-8 md:p-12 text-center">
                            <h2 className="text-3xl font-black text-black mb-4 uppercase">¡Tenis como nuevos!</h2>
                            <p className="text-black/80 text-lg leading-relaxed max-w-2xl mx-auto">
                                Retira tus tenis de la bolsa y admira el resultado. Limpios, frescos, y sin ningún daño. La primera vez que lo hagas, no vas a creerlo.
                            </p>
                        </div>

                    </div>
                </div>
            </SectionWrapper>
        </div>
    );
};

export default HowItWorksPage;
