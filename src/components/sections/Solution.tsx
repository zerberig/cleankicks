import React from 'react';
import SectionWrapper from '../ui/SectionWrapper';
import { CheckCircle, ShieldCheck, Zap, Repeat, Layers } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../ui/Button';

const Solution: React.FC = () => {
    const benefits = [
        {
            icon: <Layers className="text-brand-yellow" size={24} />,
            title: "Malla premium anti-impacto",
            description: "Amortigua golpes del tambor."
        },
        {
            icon: <ShieldCheck className="text-brand-yellow" size={24} />,
            title: "Cierre de seguridad",
            description: "No se abre durante el lavado."
        },
        {
            icon: <Zap className="text-brand-yellow" size={24} />,
            title: "Apta para secadora",
            description: "Seca tus tenis sin riesgo."
        },
        {
            icon: <Repeat className="text-brand-yellow" size={24} />,
            title: "Reutilizable +500 lavadas",
            description: "Inversión que dura años."
        },
        {
            icon: <CheckCircle className="text-brand-yellow" size={24} />,
            title: "Tamaño universal",
            description: "Desde tenis de niño hasta talla 12 US."
        }
    ];

    return (
        <SectionWrapper className="bg-gray-900 text-white overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                {/* Left Content */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="inline-block py-1 px-3 rounded-full bg-brand-yellow/20 text-brand-yellow text-sm font-bold mb-6 tracking-wide border border-brand-yellow/30">
                        LA SOLUCIÓN DEFINITIVA
                    </div>
                    <h2 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight">
                        PROTECCIÓN TOTAL PARA TUS <span className="text-brand-yellow">SNEAKERS</span>
                    </h2>
                    <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                        Diseñada con malla de doble capa que absorbe los impactos y permite que el agua y jabón penetren profundamente. Tus tenis quedan impecables sin sufrir daño alguno.
                    </p>

                    <div className="space-y-4 mb-8">
                        {benefits.map((benefit, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <div className="mt-1 bg-gray-800 p-2 rounded-lg">
                                    {benefit.icon}
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg">{benefit.title}</h4>
                                    <p className="text-gray-400 text-sm">{benefit.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <Button size="lg" className="bg-brand-yellow text-black hover:bg-yellow-400 w-full sm:w-auto">
                        Quiero la mía →
                    </Button>
                </motion.div>

                {/* Right Content - Visual */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="relative"
                >
                    {/* Placeholder for Solution visual/video */}
                    <div className="relative aspect-square md:aspect-[4/3] bg-gray-800 rounded-3xl overflow-hidden shadow-2xl border border-gray-700 flex items-center justify-center group">
                        <div className="absolute inset-0 bg-gradient-to-br from-brand-yellow/10 to-transparent opacity-50"></div>

                        <div className="text-center p-8">
                            <ShieldCheck size={80} className="text-gray-600 mx-auto mb-4 group-hover:text-brand-yellow transition-colors duration-500" />
                            <p className="text-gray-500 font-mono text-sm uppercase tracking-widest">Tecnología de Protección</p>
                        </div>

                        {/* Decorative circles */}
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-yellow/20 rounded-full blur-3xl"></div>
                        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl"></div>
                    </div>
                </motion.div>

            </div>
        </SectionWrapper>
    );
};

export default Solution;
