import React from 'react';
import SectionWrapper from '../components/ui/SectionWrapper';

const TermsPage: React.FC = () => {
    return (
        <SectionWrapper className="bg-white min-h-screen">
            <div className="max-w-4xl mx-auto prose prose-lg">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-8">Términos y Condiciones</h1>
                <p className="text-gray-500 mb-8">Última actualización: {new Date().toLocaleDateString()}</p>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Introducción</h2>
                    <p className="text-gray-600">
                        Bienvenido a CleanKicks. Al acceder a nuestro sitio web y realizar una compra, aceptas estar sujeto a los siguientes términos y condiciones.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Uso del Sitio</h2>
                    <p className="text-gray-600">
                        Te concedemos una licencia limitada para acceder y hacer uso personal de este sitio. No está permitido descargar ni modificar ninguna parte del mismo sin nuestro consentimiento expreso por escrito.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Productos y Precios</h2>
                    <p className="text-gray-600">
                        Nos esforzamos por mostrar con precisión los colores y características de nuestros productos. Sin embargo, no garantizamos que la descripción del producto u otro contenido sea exacto, completo o libre de errores. Los precios están sujetos a cambios sin previo aviso.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Envíos</h2>
                    <p className="text-gray-600">
                        Los tiempos de envío son estimados y comienzan a contar a partir de la confirmación del pago. No nos hacemos responsables por retrasos causados por la paquetería o situaciones de fuerza mayor.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Devoluciones</h2>
                    <p className="text-gray-600">
                        Aceptamos devoluciones dentro de los 30 días posteriores a la compra, siempre y cuando el producto se encuentre en las mismas condiciones en que fue recibido.
                    </p>
                </section>
            </div>
        </SectionWrapper>
    );
};

export default TermsPage;
