import React from 'react';
import profileImg from '../assets/profile.png';
import { IoIosNotificationsOutline } from "react-icons/io";
const menu = [
    {
        id:1,
        name:"Home"
    },
    {
        id:2,
        name:"Auctions"
    },
    {
        id:3,
        name:"Categories"
    },
    {
        id:4,
        name:"How to works"
    },
]

const Navbar = () => {
    return (
        <div className='w-[1600px] mx-auto flex items-center py-4 justify-between'>
            <h2 className='text-[27px] font-medium text-blue-600'>Auction<span className='text-yellow-500 font-semibold '>Gallery</span></h2>
            <ul className='flex items-center gap-12 '>
                {
                    menu.map(list => <li key={list.id} className='text-[18px] hover:cursor-pointer'>{list.name}</li>)
                }
            </ul>
            <div className='flex items-center gap-4'>
                <p className='p-2 bg-gray-300 rounded-full'><IoIosNotificationsOutline  className='text-2xl'/></p>
                <img src={profileImg} alt="Profile" />
            </div>
        </div>
    );
};

export default Navbar;