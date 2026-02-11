import React from 'react';
import SectionWrapper from '../components/ui/SectionWrapper';
import Button from '../components/ui/Button';
import { Mail, Phone, Instagram } from 'lucide-react';

const ContactPage: React.FC = () => {
    return (
        <SectionWrapper className="bg-white min-h-screen">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">

                {/* Contact Info */}
                <div>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
                        CONTÁCTANOS
                    </h1>
                    <p className="text-xl text-gray-600 mb-12">
                        Estamos aquí para ayudarte. Si tienes alguna duda sobre tu pedido o el producto, no dudes en escribirnos.
                    </p>

                    <div className="space-y-8">
                        <div className="flex items-start gap-4">
                            <div className="bg-gray-100 p-3 rounded-full text-brand-yellow">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-lg">Email</h3>
                                <p className="text-gray-600">hola@cleankicks.mx</p>
                                <p className="text-gray-400 text-sm">Respondemos en menos de 24 horas.</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="bg-gray-100 p-3 rounded-full text-brand-yellow">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-lg">WhatsApp</h3>
                                <p className="text-gray-600">+52 55 1234 5678</p>
                                <p className="text-gray-400 text-sm">Horario: Lunes a Viernes 9am - 6pm</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="bg-gray-100 p-3 rounded-full text-brand-yellow">
                                <Instagram size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-lg">Redes Sociales</h3>
                                <div className="flex gap-4 mt-2">
                                    <a href="#" className="text-gray-600 hover:text-brand-yellow transition-colors font-medium">Instagram</a>
                                    <span className="text-gray-300">|</span>
                                    <a href="#" className="text-gray-600 hover:text-brand-yellow transition-colors font-medium">Facebook</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="bg-gray-50 rounded-3xl p-8 md:p-12 border border-gray-100 shadow-sm">
                    <form className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-2">Nombre Completo</label>
                            <input
                                type="text"
                                id="name"
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-brand-yellow focus:ring-2 focus:ring-brand-yellow/50 outline-none transition-all"
                                placeholder="Tu nombre"
                            />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2">Correo Electrónico</label>
                            <input
                                type="email"
                                id="email"
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-brand-yellow focus:ring-2 focus:ring-brand-yellow/50 outline-none transition-all"
                                placeholder="tucorreo@ejemplo.com"
                            />
                        </div>
                        <div>
                            <label htmlFor="message" className="block text-sm font-bold text-gray-700 mb-2">Mensaje</label>
                            <textarea
                                id="message"
                                rows={4}
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-brand-yellow focus:ring-2 focus:ring-brand-yellow/50 outline-none transition-all"
                                placeholder="¿En qué podemos ayudarte?"
                            ></textarea>
                        </div>
                        <Button fullWidth size="lg" className="mt-4">
                            Enviar Mensaje
                        </Button>
                    </form>
                </div>

            </div>
        </SectionWrapper>
    );
};

export default ContactPage;
