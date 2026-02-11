import React from 'react';
import SectionWrapper from '../ui/SectionWrapper';
import { ShieldCheck } from 'lucide-react';

const Warranty: React.FC = () => {
    return (
        <SectionWrapper className="bg-white border-t border-gray-100">
            <div className="max-w-4xl mx-auto text-center bg-blue-50 rounded-3xl p-8 md:p-12 border border-blue-100">
                <div className="inline-flex items-center justify-center p-4 bg-white rounded-full shadow-md mb-6 text-brand-yellow">
                    <ShieldCheck size={48} />
                </div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-4 uppercase tracking-tight">
                    Garantía de 30 días sin riesgo
                </h2>
                <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
                    Si por cualquier razón no estás 100% satisfecho con tu CleanKicks, te devolvemos tu dinero. Sin preguntas, sin complicaciones. Así de seguros estamos de nuestro producto.
                </p>
            </div>
        </SectionWrapper>
    );
};

export default Warranty;
