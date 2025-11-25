import React from 'react';
import { ReactTyped } from "react-typed";

const Hero = () => {
    return (
        <div className='text-white'>
            <div className='max-w-[800px] mt-[-96px] w-full h-screen mx-auto text-center flex flex-col justify-center '>
                <p className='uppercase font-bold p-2 text-green'>comming with data analysis</p>
                <h1 className=' md:text-7xl md:py-6  sm:text-6xl text-4xl font-bold'>Grow with data</h1>
                <div className='flex justify-center items-center'>
                    <p className='md:text-5xl sm:text-4xl text-xl font-bold py-4'>Fast, flexable financing for</p>
                    <ReactTyped className='md:text-5xl sm:text-4xl text-xl font-bold pl-2 text-green'
                        strings={[
                            "BTB",
                            "BTC",
                            "SASS",
                        ]}
                        typeSpeed={120}
                        backSpeed={140}
                        loop />
                </div>
                <p className='md:text-2xl text-xl font-bold text-gray-500'>Monitor your data analytics to increase revenue for BTB, BTC, & SASS platforms.</p>
                <button className='btn'>Get Started</button>
            </div>
        </div>
    );
};

export default Hero;