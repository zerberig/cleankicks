import React from 'react';
import SectionWrapper from '../ui/SectionWrapper';
import Button from '../ui/Button';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const FinalCallToAction: React.FC = () => {
    return (
        <SectionWrapper className="bg-brand-yellow text-center py-24 md:py-32">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="max-w-4xl mx-auto"
            >
                <h2 className="text-4xl md:text-6xl font-black text-black mb-6 leading-tight uppercase tracking-tight">
                    ¿Listo para salvar tus tenis?
                </h2>
                <p className="text-xl md:text-2xl text-black/80 mb-10 font-medium max-w-2xl mx-auto">
                    Únete a los miles de mexicanos que ya cuidan su calzado favorito con CleanKicks.
                </p>

                <Button size="lg" className="bg-black text-white hover:bg-gray-800 shadow-2xl shadow-black/20 text-lg px-10 py-5 h-auto">
                    Comprar Ahora — Envío Gratis <ArrowRight className="ml-2" />
                </Button>
            </motion.div>
        </SectionWrapper>
    );
};

export default FinalCallToAction;
