import React from 'react';
import Hero from '../components/sections/Hero';
import Problem from '../components/sections/Problem';
import Solution from '../components/sections/Solution';
import HowItWorks from '../components/sections/HowItWorks';
import Compatibility from '../components/sections/Compatibility';
import Testimonials from '../components/sections/Testimonials';
import Pricing from '../components/sections/Pricing';
import Warranty from '../components/sections/Warranty';
import FAQ from '../components/sections/FAQ';
import FinalCallToAction from '../components/sections/FinalCallToAction';

const HomePage: React.FC = () => {
    return (
        <>
            <Hero />
            <Problem />
            <Solution />
            <HowItWorks />
            <Compatibility />
            <Testimonials />
            <Pricing />
            <Warranty />
            <FAQ />
            <FinalCallToAction />
        </>
    );
};

export default HomePage;
