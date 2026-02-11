import React from 'react';
import SectionWrapper from '../components/ui/SectionWrapper';

const PrivacyPage: React.FC = () => {
    return (
        <SectionWrapper className="bg-white min-h-screen">
            <div className="max-w-4xl mx-auto prose prose-lg">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-8">Política de Privacidad</h1>
                <p className="text-gray-500 mb-8">Última actualización: {new Date().toLocaleDateString()}</p>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Recopilación de Información</h2>
                    <p className="text-gray-600">
                        Recopilamos información personal que tú nos proporcionas voluntariamente al realizar una compra, registrarte en nuestro sitio o suscribirte a nuestro boletín. Esto puede incluir tu nombre, dirección de correo electrónico, dirección postal y número de teléfono.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Uso de la Información</h2>
                    <p className="text-gray-600">
                        Usamos la información que recopilamos para procesar tus pedidos, mejorar nuestro sitio web y servicio al cliente, y enviarte correos electrónicos periódicos sobre promociones o actualizaciones de tu pedido.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Protección de la Información</h2>
                    <p className="text-gray-600">
                        Implementamos una variedad de medidas de seguridad para mantener la seguridad de tu información personal. Tu información personal está contenida detrás de redes seguras.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Cookies</h2>
                    <p className="text-gray-600">
                        Utilizamos cookies para ayudarnos a recordar y procesar los artículos en tu carrito de compras y entender tus preferencias para futuras visitas.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Divulgación a Terceros</h2>
                    <p className="text-gray-600">
                        No vendemos, intercambiamos ni transferimos a terceros tu información de identificación personal, excepto a terceros de confianza que nos asisten en la operación de nuestro sitio web, siempre que dichas partes acuerden mantener esta información confidencial.
                    </p>
                </section>
            </div>
        </SectionWrapper>
    );
};

export default PrivacyPage;
