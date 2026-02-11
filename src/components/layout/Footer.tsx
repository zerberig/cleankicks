import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-900 text-white pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-1">
                        <Link to="/" className="flex items-center mb-4">
                            <span className="font-bold text-2xl tracking-tighter text-white">
                                CLEAN<span className="text-brand-yellow">KICKS</span>
                            </span>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Tus tenis favoritos, como nuevos. Siempre. La bolsa de lavado premium para sneakers.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="font-bold text-lg mb-4">Menú</h4>
                        <ul className="space-y-2 text-gray-400">
                            <li><Link to="/" className="hover:text-brand-yellow transition-colors">Inicio</Link></li>
                            <li><Link to="/producto" className="hover:text-brand-yellow transition-colors">Producto</Link></li>
                            <li><Link to="/como-funciona" className="hover:text-brand-yellow transition-colors">Cómo Funciona</Link></li>
                            <li><Link to="/preguntas-frecuentes" className="hover:text-brand-yellow transition-colors">FAQ</Link></li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h4 className="font-bold text-lg mb-4">Legal</h4>
                        <ul className="space-y-2 text-gray-400">
                            <li><Link to="/envios-y-devoluciones" className="hover:text-brand-yellow transition-colors">Envíos y Devoluciones</Link></li>
                            <li><Link to="/terminos" className="hover:text-brand-yellow transition-colors">Términos y Condiciones</Link></li>
                            <li><Link to="/privacidad" className="hover:text-brand-yellow transition-colors">Política de Privacidad</Link></li>
                            <li><Link to="/contacto" className="hover:text-brand-yellow transition-colors">Contacto</Link></li>
                        </ul>
                    </div>

                    {/* Social */}
                    <div>
                        <h4 className="font-bold text-lg mb-4">Síguenos</h4>
                        <div className="flex space-x-4">
                            <a href="#" aria-label="Instagram" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand-yellow hover:text-black transition-all">
                                <Instagram size={20} />
                            </a>
                            <a href="#" aria-label="Facebook" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand-yellow hover:text-black transition-all">
                                <Facebook size={20} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                    <p>© {new Date().getFullYear()} CleanKicks México. Todos los derechos reservados.</p>
                    <p className="mt-2 md:mt-0">Diseñado con 💛 para sneakerheads.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
