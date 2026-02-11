import React, { useState } from 'react';
import SectionWrapper from '../components/ui/SectionWrapper';
import Button from '../components/ui/Button';
import { Minus, Plus, ShoppingBag, ShieldCheck, Truck, RotateCcw, Check, Star } from 'lucide-react';
import heroImage from '../assets/images/hero-image.png';
import { motion } from 'framer-motion';

const ProductPage: React.FC = () => {
    const [quantity, setQuantity] = useState(1);

    const increment = () => setQuantity(q => q + 1);
    const decrement = () => setQuantity(q => q > 1 ? q - 1 : 1);

    const specs = [
        { label: "Dimensiones", value: "39cm largo x 19cm diámetro" },
        { label: "Material", value: "Malla de poliéster de doble capa" },
        { label: "Cierre", value: "Cremallera con clip de seguridad" },
        { label: "Color", value: "Blanco con acentos Amarillo/Verde" },
        { label: "Peso", value: "85g" },
    ];

    const features = [
        "Malla anti-impacto premium",
        "Cierre de seguridad reforzado",
        "Compatible con secadora",
        "Tamaño universal (hasta talla 12 US)",
        "Ultra durable (+500 ciclos)"
    ];

    return (
        <>
            <SectionWrapper className="bg-white pt-32 pb-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Image Gallery (Simplified) */}
                    <div className="space-y-4">
                        <div className="bg-gray-50 rounded-3xl overflow-hidden border border-gray-100 p-8 flex items-center justify-center aspect-square">
                            <motion.img
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5 }}
                                src={heroImage}
                                alt="CleanKicks Bag"
                                className="w-full h-auto object-contain drop-shadow-xl"
                            />
                        </div>
                        {/* Thumbnails could go here */}
                    </div>

                    {/* Product Info */}
                    <div>
                        <div className="mb-6">
                            <span className="inline-block px-3 py-1 bg-brand-yellow/20 text-brand-yellow font-bold text-xs rounded-full uppercase tracking-wider mb-2">
                                Nuevo Lanzamiento
                            </span>
                            <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-2">
                                CleanKicks
                            </h1>
                            <p className="text-xl text-gray-500 font-medium mb-4">
                                Bolsa Protectora de Lavado para Tenis
                            </p>

                            <div className="flex items-center gap-4 mb-6">
                                <div className="flex text-yellow-400">
                                    {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
                                </div>
                                <span className="text-gray-500 text-sm">(4.9/5 basado en 500+ reseñas)</span>
                            </div>

                            <p className="text-gray-600 leading-relaxed mb-6">
                                Protege tus sneakers en la lavadora y secadora. Malla premium anti-impacto con cierre de seguridad. Mantén tus tenis como nuevos sin esfuerzo.
                            </p>

                            <div className="flex items-baseline gap-3 mb-8">
                                <span className="text-4xl font-extrabold text-gray-900">$299</span>
                                <span className="text-xl text-gray-400 line-through">$399</span>
                                <span className="text-green-600 font-bold bg-green-50 px-2 py-1 rounded text-sm">-25% OFF</span>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="space-y-6 border-t border-gray-100 pt-8 mb-8">
                            <div className="flex items-center gap-4">
                                <div className="flex items-center border border-gray-300 rounded-full">
                                    <button onClick={decrement} aria-label="Disminuir cantidad" className="p-3 hover:bg-gray-100 rounded-l-full transition-colors">
                                        <Minus size={18} />
                                    </button>
                                    <span className="w-12 text-center font-bold text-lg">{quantity}</span>
                                    <button onClick={increment} aria-label="Aumentar cantidad" className="p-3 hover:bg-gray-100 rounded-r-full transition-colors">
                                        <Plus size={18} />
                                    </button>
                                </div>
                                <div className="flex-grow">
                                    <Button size="lg" fullWidth className="shadow-lg shadow-yellow-400/20">
                                        <ShoppingBag className="mr-2" /> Agregar al Carrito
                                    </Button>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                                <div className="flex items-center gap-2">
                                    <Truck size={18} className="text-brand-yellow" /> Envío Gratis a todo México
                                </div>
                                <div className="flex items-center gap-2">
                                    <ShieldCheck size={18} className="text-brand-yellow" /> Garantía de 30 días
                                </div>
                                <div className="flex items-center gap-2">
                                    <RotateCcw size={18} className="text-brand-yellow" /> Devoluciones sin costo
                                </div>
                            </div>
                        </div>

                        {/* Features List */}
                        <div>
                            <h3 className="font-bold text-lg mb-3">Características principales:</h3>
                            <ul className="space-y-2">
                                {features.map((feature, index) => (
                                    <li key={index} className="flex items-center gap-2 text-gray-600">
                                        <Check size={18} className="text-green-500" /> {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </SectionWrapper>

            {/* Tabs / Detailed Specs */}
            <SectionWrapper className="bg-gray-50 border-t border-gray-200">
                <div className="max-w-4xl mx-auto">
                    <h3 className="text-2xl font-bold mb-8 text-center uppercase">Especificaciones Técnicas</h3>
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <table className="w-full text-left">
                            <tbody>
                                {specs.map((spec, index) => (
                                    <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                                        <td className="p-4 font-bold text-gray-700 w-1/3 border-b border-gray-100">{spec.label}</td>
                                        <td className="p-4 text-gray-600 border-b border-gray-100">{spec.value}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </SectionWrapper>
        </>
    );
};

export default ProductPage;
