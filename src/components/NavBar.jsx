import React, { useState } from "react";
import { AiOutlineClose, AiOutlineMenu } from 'react-icons/ai';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/auth';
import { doSignOut } from '../firebase/auth';

const NavBar = () => {

    const [nav, setNav] = useState(true);

    const handleNav = () => {
        setNav(!nav);
    };

    const navigate = useNavigate();
    const { userLoggedIn } = useAuth()

    return (
        <div className="flex justify-between items-center h-24  max-w-[1200px] mx-auto px-4 text-white border-b border-gray-500">
            <h1 className="w-full text-3xl font-bold  text-green uppercase">React.</h1>
            <ul className=" hidden md:flex ">
                <li className="p-4 hover:text-green uppercase text-[1.2rem] cursor-pointer whitespace-nowrap">Home</li>
                <li className="p-4 hover:text-green uppercase text-[1.2rem] cursor-pointer whitespace-nowrap">Company</li>
                <li className="p-4 hover:text-green uppercase text-[1.2rem] cursor-pointer whitespace-nowrap">Resources</li>
                <li className="p-4 hover:text-green uppercase text-[1.2rem] cursor-pointer whitespace-nowrap">About</li>
                <li className="p-4 hover:text-green uppercase text-[1.2rem] cursor-pointer whitespace-nowrap">Contact</li>
                <li onClick={() => { doSignOut().then(() => { navigate('/login') }) }} className="p-4 hover:text-green uppercase text-[1.2rem] cursor-pointer whitespace-nowrap">Log out</li>
            </ul>
            <div onClick={handleNav} className='block md:hidden'>
                {!nav ? <AiOutlineClose size={20} /> : <AiOutlineMenu size={20} />}
            </div>
            <div className={!nav ? 'fixed left-0 top-0 w-[60%] border-r border-r-gray-900 h-full bg-[#292929] ease-in-out duration-500' : 'fixed left-[-100%] top-0 w-[60%] border-r border-r-gray-900 h-full bg-[#292929] ease-in-out duration-500'}>
                <h1 className="w-full text-3xl font-bold m-4 text-green">React.</h1>
                <ul className=" uppercase p-4">
                    <li className="p-4 border-b border-gray-500 hover:text-green cursor-pointer whitespace-nowrap">Home</li>
                    <li className="p-4 border-b border-gray-500 hover:text-green cursor-pointer whitespace-nowrap">Company</li>
                    <li className="p-4 border-b border-gray-500 hover:text-green cursor-pointer whitespace-nowrap">Resources</li>
                    <li className="p-4 border-b border-gray-500 hover:text-green cursor-pointer whitespace-nowrap">About</li>
                    <li className="p-4 border-b border-gray-500 hover:text-green cursor-pointer whitespace-nowrap">Contact</li>
                    <li onClick={() => { doSignOut().then(() => { navigate('/login') }) }} className="p-4 border-b border-gray-500 hover:text-green cursor-pointer whitespace-nowrap">Log out</li>
                </ul>
            </div>
        </div>
    );
};

export default NavBar;