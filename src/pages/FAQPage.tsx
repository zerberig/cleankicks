import React, { useState } from 'react';
import SectionWrapper from '../components/ui/SectionWrapper';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQPage: React.FC = () => {
    const sections = [
        {
            title: "SOBRE EL PRODUCTO",
            questions: [
                { q: "¿De qué material está hecha la bolsa?", a: "CleanKicks está fabricada con malla de poliéster de doble capa. La capa exterior es resistente a la fricción y la interior es más suave para proteger tus tenis del contacto directo." },
                { q: "¿Qué tamaño de tenis cabe?", a: "La bolsa mide 39cm de largo por 19cm de diámetro. Caben tenis desde talla infantil (17 MX) hasta talla 12 US / 30 MX. Para tallas muy grandes, recomendamos meter un tenis por bolsa." },
                { q: "¿Cuántos tenis puedo meter a la vez?", a: "Puedes meter ambos tenis de un par en una sola bolsa para tallas normales (hasta 9 US). Para tallas grandes, recomendamos usar una bolsa por tenis para mejor resultado." },
                { q: "¿Cuántas veces puedo usar la bolsa?", a: "CleanKicks está diseñada para más de 500 ciclos de lavado. Con uso normal (1-2 veces por semana), te durará varios años." }
            ]
        },
        {
            title: "SOBRE EL LAVADO",
            questions: [
                { q: "¿Funciona con cualquier tipo de lavadora?", a: "Sí, es compatible con lavadoras de carga frontal, carga superior, automáticas y semiautomáticas de cualquier marca." },
                { q: "¿Puedo lavar tenis de piel?", a: "No lo recomendamos. CleanKicks está diseñada para calzado de tela, mesh, lona, nylon y materiales sintéticos. La piel genuina puede dañarse con el agua y detergente." },
                { q: "¿Qué tipos de tenis SÍ puedo lavar?", a: "Sneakers de tela, running shoes, tenis casuales, Converse, Vans, Nike de mesh, Adidas Boost, zapatos de niño, tenis de hiking (no de piel), y básicamente cualquier calzado que no sea de piel genuina, gamuza o materiales delicados." },
                { q: "¿Puedo usar cualquier detergente?", a: "Sí, aunque recomendamos detergente líquido. El detergente en polvo a veces deja residuos. Evita usar blanqueador directo sobre tenis de color." },
                { q: "¿Qué pasa si mis tenis tienen mucho lodo?", a: "Primero deja que el lodo se seque completamente. Luego sacúdelo o cepíllalo para remover el exceso antes de meter los tenis a la bolsa. Esto previene que se tape el filtro de tu lavadora." }
            ]
        },
        {
            title: "SOBRE ENVÍOS Y DEVOLUCIONES",
            questions: [
                { q: "¿Cuánto cuesta el envío?", a: "¡Envío GRATIS a todo México! No hay mínimo de compra." },
                { q: "¿Cuánto tarda en llegar?", a: "CDMX y área metropolitana: 2-3 días hábiles. Interior de la república: 4-7 días hábiles. Te enviamos el número de rastreo por WhatsApp en cuanto despachamos." },
                { q: "¿Envían a toda la república?", a: "Sí, llegamos a todos los estados y municipios de México." },
                { q: "¿Qué paquetería usan?", a: "Trabajamos con Estafeta, FedEx y J&T Express dependiendo de tu ubicación para asegurar la entrega más rápida." },
                { q: "¿Puedo devolver si no me gusta?", a: "Absolutamente. Tienes 30 días para devolverlo si no estás satisfecho. Escríbenos por WhatsApp y te damos una guía prepagada. Una vez que recibamos el producto, hacemos el reembolso completo." },
                { q: "¿El reembolso incluye el envío?", a: "Sí, devolvemos el monto total que pagaste." }
            ]
        },
        {
            title: "SOBRE PAGOS",
            questions: [
                { q: "¿Qué métodos de pago aceptan?", a: "Aceptamos tarjeta de crédito/débito (Visa, Mastercard, American Express), PayPal, MercadoPago, y pago en efectivo en OXXO." },
                { q: "¿Es seguro pagar en su sitio?", a: "Sí, usamos encriptación SSL y procesadores de pago certificados. Tu información está 100% protegida." },
                { q: "¿Puedo pagar en OXXO?", a: "Sí, al finalizar tu compra puedes seleccionar 'Pago en OXXO'. Recibirás una ficha con código de barras que puedes pagar en cualquier tienda OXXO. Tu pedido se procesa en cuanto confirmamos el pago (puede tomar hasta 24 horas)." },
                { q: "¿Manejan meses sin intereses?", a: "Sí, ofrecemos 3 y 6 meses sin intereses con tarjetas participantes a través de MercadoPago." }
            ]
        }
    ];

    return (
        <SectionWrapper className="bg-white min-h-screen">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
                        PREGUNTAS FRECUENTES
                    </h1>
                    <p className="text-xl text-gray-600">
                        Aquí encontrarás respuestas a todas tus dudas sobre CleanKicks.
                    </p>
                </div>

                <div className="space-y-16">
                    {sections.map((section, idx) => (
                        <div key={idx}>
                            <h3 className="text-xl font-bold text-gray-400 mb-6 uppercase tracking-wider">{section.title}</h3>
                            <div className="space-y-4">
                                {section.questions.map((faq, index) => (
                                    <FAQItem key={index} question={faq.q} answer={faq.a} />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-20 text-center bg-gray-50 rounded-2xl p-10 border border-gray-100">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">¿No encontraste tu respuesta?</h3>
                    <p className="text-lg text-gray-600 mb-8">
                        Escríbenos por WhatsApp y te ayudaremos con gusto.
                    </p>
                    {/* Button placeholder - could link to whatsapp */}
                    <button className="bg-green-500 text-white font-bold py-3 px-8 rounded-full hover:bg-green-600 transition-colors shadow-lg shadow-green-500/30">
                        Contactar por WhatsApp
                    </button>
                </div>

            </div>
        </SectionWrapper>
    );
};

const FAQItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border border-gray-200 rounded-xl hover:border-brand-yellow/50 transition-colors bg-white">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
            >
                <span className="font-bold text-gray-900 text-lg pr-8">{question}</span>
                <div className={`flex-shrink-0 text-brand-yellow transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                    {isOpen ? <Minus size={20} /> : <Plus size={20} />}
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

export default FAQPage;
