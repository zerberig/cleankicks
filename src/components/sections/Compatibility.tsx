import React from 'react';
import SectionWrapper from '../ui/SectionWrapper';
import { motion } from 'framer-motion';

const Compatibility: React.FC = () => {
    const types = [
        { name: "Sneakers", emoji: "👟" },
        { name: "Tenis Running", emoji: "🏃" },
        { name: "Zapatos de Niño", emoji: "👶" },
        { name: "Hiking", emoji: "🥾" },
        { name: "Casuales", emoji: "👞" }
    ];

    return (
        <SectionWrapper className="bg-gray-50">
            <div className="text-center max-w-3xl mx-auto mb-12">
                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 uppercase tracking-tight">
                    Funciona con todo tipo de calzado
                </h2>
                <p className="text-xl text-gray-600">
                    Diseño espacioso que se adapta a cualquier estilo.
                </p>
            </div>

            <div className="flex flex-wrap justify-center gap-6">
                {types.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.4 }}
                        className="flex flex-col items-center p-6 bg-white rounded-xl shadow-sm border border-gray-100 min-w-[140px] hover:shadow-md transition-shadow"
                    >
                        <span className="text-4xl mb-3">{item.emoji}</span>
                        <span className="font-bold text-gray-800">{item.name}</span>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    );
};

export default Compatibility;
