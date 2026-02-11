import React from 'react';
import { ArrowRight, PlayCircle, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../ui/Button';
import heroImage from '../../assets/images/hero-image.png';

const Hero: React.FC = () => {
    return (
        <section className="relative bg-blue-50 overflow-hidden pt-10 pb-16 md:pt-20 md:pb-24 lg:pt-28 lg:pb-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="flex flex-col items-start text-left"
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-green-100 text-green-800 text-sm font-bold mb-6 tracking-wide">
                            🇲🇽 Envío gratis a todo México
                        </span>

                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-gray-900 tracking-tight leading-[1.1] mb-6">
                            TUS TENIS <br className="hidden lg:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow to-yellow-500">
                                FAVORITOS,
                            </span> COMO NUEVOS.
                        </h1>

                        <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-lg leading-relaxed">
                            La bolsa de lavado que protege tus sneakers en cada lavada. Malla premium con cierre de seguridad. Sin daños, sin sorpresas.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                            <Button size="lg" className="shadow-xl shadow-yellow-400/20">
                                Comprar Ahora <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                            <Button variant="outline" size="lg">
                                <PlayCircle className="mr-2 h-5 w-5" />
                                Ver Cómo Funciona
                            </Button>
                        </div>

                        <div className="mt-10 flex items-center gap-6 text-sm font-medium text-gray-700">
                            <div className="flex items-center gap-2">
                                <div className="flex -space-x-1">
                                    {[1, 2, 3, 4, 5].map(i => (
                                        <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
                                    ))}
                                </div>
                                <span>4.9/5 Calificación</span>
                            </div>
                            <div className="h-4 w-px bg-gray-300"></div>
                            <div>
                                <span className="font-bold">5,000+</span> Tenis salvados
                            </div>
                        </div>
                    </motion.div>

                    {/* Image Content */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="relative z-10 w-full max-w-lg mx-auto transform hover:scale-105 transition-transform duration-500">
                            {/* Background Blob */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-100 rounded-full blur-3xl -z-10 opacity-60"></div>

                            <img
                                src={heroImage}
                                alt="CleanKicks Bag"
                                className="w-full h-auto drop-shadow-2xl rounded-3xl"
                            />

                            {/* Floating elements if needed */}
                            <motion.div
                                animate={{ y: [0, -20, 0] }}
                                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                                className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-lg shadow-blue-500/10 hidden md:block"
                            >
                                <span className="text-2xl font-bold text-gray-900">30 Días</span>
                                <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Garantía</p>
                            </motion.div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
