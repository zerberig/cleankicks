import React from 'react';
import SectionWrapper from '../ui/SectionWrapper';
import { motion } from 'framer-motion';

const HowItWorks: React.FC = () => {
    const steps = [
        {
            number: "01",
            title: "Mete tus tenis",
            description: "Abre el cierre y coloca tus sneakers dentro de la bolsa CleanKicks."
        },
        {
            number: "02",
            title: "Cierra seguro",
            description: "Asegura el cierre. El clip de seguridad evita que se abra durante el ciclo."
        },
        {
            number: "03",
            title: "A la lavadora",
            description: "Programa ciclo delicado con agua fría. Agrega tu detergente favorito."
        },
        {
            number: "04",
            title: "¡Listo!",
            description: "Saca tus tenis perfectamente limpios y sin ningún daño. Así de fácil."
        }
    ];

    return (
        <SectionWrapper id="como-funciona" className="bg-white">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 uppercase tracking-tight">
                    ¿Cómo funciona?
                </h2>
                <p className="text-xl text-gray-600">
                    En 4 simples pasos, tus tenis quedan como recién comprados.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {steps.map((step, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.15, duration: 0.5 }}
                        className="relative p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-md transition-all text-left"
                    >
                        <span className="block text-5xl font-black text-gray-200 mb-4">{step.number}</span>
                        <h3 className="text-xl font-bold text-gray-900 mb-2 relative z-10">{step.title}</h3>
                        <p className="text-gray-600 text-sm relative z-10">{step.description}</p>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    );
};

export default HowItWorks;
