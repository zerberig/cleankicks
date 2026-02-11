import React from 'react';
import SectionWrapper from '../ui/SectionWrapper';
import { AlertTriangle, DollarSign, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const Problem: React.FC = () => {
    const problems = [
        {
            icon: <AlertTriangle size={40} className="text-red-500" />,
            title: "Deformación",
            description: "El tambor de la lavadora golpea tus tenis sin piedad. Resultado: zapatos deformes que ya no se sienten igual."
        },
        {
            icon: <DollarSign size={40} className="text-red-500" />,
            title: "Desperdicio de dinero",
            description: "Unos buenos tenis cuestan desde $2,000 MXN. ¿Para qué arruinarlos por no tener protección?"
        },
        {
            icon: <Clock size={40} className="text-red-500" />,
            title: "Limpieza deficiente",
            description: "Lavarlos a mano toma horas y nunca quedan tan limpios. Necesitas una solución que realmente funcione."
        }
    ];

    return (
        <SectionWrapper className="bg-white">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 uppercase tracking-tight">
                    ¿Cansado de arruinar tus tenis?
                </h2>
                <p className="text-xl text-gray-600">
                    La mayoría destroza sus sneakers favoritos en la lavadora. No tiene que ser así.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {problems.map((problem, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2, duration: 0.5 }}
                        className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-shadow border border-gray-100 text-center"
                    >
                        <div className="inline-flex items-center justify-center p-4 bg-white rounded-full shadow-sm mb-6">
                            {problem.icon}
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">{problem.title}</h3>
                        <p className="text-gray-600 leading-relaxed">
                            {problem.description}
                        </p>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    );
};

export default Problem;
