import React, { useState } from 'react';
import SectionWrapper from '../ui/SectionWrapper';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQ: React.FC = () => {
    const faqs = [
        {
            question: "¿Funciona con cualquier lavadora?",
            answer: "Sí, CleanKicks es compatible con lavadoras de carga frontal y superior, automáticas y semiautomáticas. Funciona con cualquier marca y modelo."
        },
        {
            question: "¿Puedo meter tenis de piel?",
            answer: "No recomendamos lavar calzado de piel genuina en lavadora. CleanKicks está diseñada para sneakers de tela, mesh, lona y materiales sintéticos."
        },
        {
            question: "¿Cuánto tarda el envío?",
            answer: "Enviamos a todo México. CDMX y área metropolitana: 2-3 días hábiles. Interior de la república: 4-7 días hábiles. Recibirás número de rastreo por WhatsApp."
        },
        {
            question: "¿Qué tallas de tenis caben?",
            answer: "La bolsa mide 39cm x 19cm, suficiente para tenis desde talla infantil hasta talla 12 US / 30 MX. Caben prácticamente todos los sneakers del mercado."
        },
        {
            question: "¿Cómo hago para devolver si no me gusta?",
            answer: "Escríbenos por WhatsApp dentro de los primeros 30 días. Te damos una guía de envío prepagada y en cuanto recibamos el producto, hacemos el reembolso completo."
        }
    ];

    return (
        <SectionWrapper id="preguntas-frecuentes" className="bg-gray-50">
            <div className="text-center max-w-3xl mx-auto mb-12">
                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 uppercase tracking-tight">
                    ¿Tienes dudas?
                </h2>
                <p className="text-xl text-gray-600">
                    Aquí respondemos las preguntas más comunes.
                </p>
            </div>

            <div className="max-w-3xl mx-auto space-y-4">
                {faqs.map((faq, index) => (
                    <FAQItem key={index} question={faq.question} answer={faq.answer} />
                ))}
            </div>
        </SectionWrapper>
    );
};

const FAQItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:border-brand-yellow transition-colors">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
            >
                <span className="font-bold text-gray-900 text-lg pr-4">{question}</span>
                <div className={`flex-shrink-0 text-brand-yellow transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                    {isOpen ? <Minus size={24} /> : <Plus size={24} />}
                </div>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                            {answer}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default FAQ;
