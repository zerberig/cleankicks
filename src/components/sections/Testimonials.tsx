import React from 'react';
import SectionWrapper from '../ui/SectionWrapper';
import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

const Testimonials: React.FC = () => {
    const reviews = [
        {
            name: "Miguel González",
            location: "CDMX",
            text: "Tenía miedo de meter mis Air Force 1 a la lavadora. Con CleanKicks quedaron PERFECTOS. Ya van 10 lavadas y cero problemas. 100% recomendado.",
            rating: 5
        },
        {
            name: "Laura Ramírez",
            location: "Monterrey",
            text: "Con 3 hijos, los tenis se ensucian cada semana. Esta bolsa me ahorra horas de estar tallando a mano. Los tenis de mis niños siempre limpios.",
            rating: 5
        },
        {
            name: "Carlos Reyes",
            location: "Guadalajara",
            text: "Soy coleccionista de sneakers y no confiaba en ningún método. Probé CleanKicks con unos Jordan y el resultado fue increíble. Ya compré 3 bolsas más.",
            rating: 5
        }
    ];

    return (
        <SectionWrapper className="bg-white">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 uppercase tracking-tight">
                    Lo que dicen nuestros clientes
                </h2>
                <p className="text-xl text-gray-600">
                    Miles de mexicanos ya protegen sus tenis favoritos.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {reviews.map((review, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        className="bg-gray-50 rounded-2xl p-8 border border-gray-100 relative"
                    >
                        <Quote className="absolute top-6 right-6 text-gray-200" size={40} />
                        <div className="flex mb-4 text-yellow-400">
                            {[...Array(review.rating)].map((_, i) => (
                                <Star key={i} size={18} fill="currentColor" />
                            ))}
                        </div>
                        <p className="text-gray-700 mb-6 italic leading-relaxed">"{review.text}"</p>
                        <div className="border-t border-gray-200 pt-4">
                            <p className="font-bold text-gray-900">{review.name}</p>
                            <p className="text-sm text-gray-500">{review.location}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    );
};

export default Testimonials;
