import React from 'react';
import SectionWrapper from '../ui/SectionWrapper';
import { Check, Star } from 'lucide-react';
import Button from '../ui/Button';
import { motion } from 'framer-motion';

const Pricing: React.FC = () => {
    const plans = [
        {
            name: "Pack BÁSICO",
            tag: "Para empezar",
            oldPrice: "$399",
            price: "$299",
            includes: [
                "1 Bolsa CleanKicks",
                "Guía de lavado digital",
                "Envío gratis",
                "Garantía 30 días"
            ],
            highlight: false,
            savings: null
        },
        {
            name: "Pack DÚPLEX",
            tag: "El más vendido",
            oldPrice: "$798",
            price: "$499",
            includes: [
                "2 Bolsas CleanKicks",
                "Guía de lavado digital",
                "Envío gratis express",
                "Garantía 30 días"
            ],
            highlight: true,
            savings: "Ahorra $299 MXN"
        },
        {
            name: "Pack FAMILIA",
            tag: "Para toda la casa",
            oldPrice: "$1,197",
            price: "$699",
            includes: [
                "3 Bolsas CleanKicks",
                "Guía de lavado digital",
                "Envío gratis express",
                "Garantía 30 días"
            ],
            highlight: false,
            savings: "Ahorra $498 MXN"
        }
    ];

    return (
        <SectionWrapper id="precios" className="bg-gray-50">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 uppercase tracking-tight">
                    Elige tu pack
                </h2>
                <p className="text-xl text-gray-600">
                    Envío GRATIS a todo México en todos los packs.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
                {plans.map((plan, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        className={`relative bg-white rounded-2xl p-8 border ${plan.highlight
                                ? 'border-brand-yellow shadow-xl md:-mt-8 md:mb-8 z-10'
                                : 'border-gray-200 shadow-sm'
                            }`}
                    >
                        {plan.highlight && (
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-yellow text-black font-bold py-1 px-4 rounded-full text-sm shadow-md flex items-center gap-1 whitespace-nowrap">
                                <Star size={14} fill="black" /> MÁS POPULAR
                            </div>
                        )}

                        <div className="text-center mb-6">
                            <span className="inline-block py-1 px-3 bg-gray-100 rounded-lg text-xs font-bold text-gray-500 uppercase mb-3">
                                {plan.tag}
                            </span>
                            <div className="flex justify-center items-center gap-2 mb-2">
                                <span className="text-gray-400 line-through text-lg">{plan.oldPrice}</span>
                            </div>
                            <div className="flex justify-center items-baseline gap-1">
                                <span className="text-4xl font-extrabold text-gray-900">{plan.price}</span>
                                <span className="text-gray-500 font-medium">MXN</span>
                            </div>
                            {plan.savings && (
                                <p className="text-green-600 text-sm font-bold mt-2 bg-green-50 inline-block px-2 py-1 rounded">
                                    {plan.savings}
                                </p>
                            )}
                        </div>

                        <ul className="space-y-4 mb-8">
                            {plan.includes.map((item, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <Check className="text-brand-yellow mt-0.5 flex-shrink-0" size={18} />
                                    <span className="text-gray-600 text-sm">{item}</span>
                                </li>
                            ))}
                        </ul>

                        <Button
                            fullWidth
                            variant={plan.highlight ? 'primary' : 'outline'}
                            className={plan.highlight ? 'shadow-lg shadow-yellow-400/20' : ''}
                        >
                            Agregar al Carrito
                        </Button>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    );
};

export default Pricing;
