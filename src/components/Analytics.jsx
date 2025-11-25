import React from 'react';
import Laptop from '../assets/laptop.jpg';

const Analytics = () => {
    return (
        <div className='w-full bg-white py-16 px-4'>
            <div className='max-w-[1240px] mx-auto grid md:grid-cols-2'>
                <img className='w-[500px] mx-auto my-4' src={Laptop} alt="/" />
                <div className='flex flex-col justify-center'>
                    <p className='text-green uppercase font-bold '>data analytics dashpord</p>
                    <h1 className='text-black uppercase font-bold sm:text-3xl text-2xl py-2 '>manage data analytics certenly</h1>
                    <p className='text-black uppercase font-bold'>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatum
                        molestiae delectus culpa hic assumenda, voluptate reprehenderit
                        dolore autem cum ullam sed odit perspiciatis. Doloribus quos velit,
                        eveniet ex deserunt fuga?
                    </p>
                    <button className='btn m-6 mx-auto md:mx-0'>Get Started</button>
                </div>
            </div>

        </div>
    );
};

export default Analytics;