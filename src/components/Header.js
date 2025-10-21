import React from "react";
import { NavLink } from "react-router-dom";
import '../css/header.css';
import Logo from "../images/Logo.png";
import SearchIcon from "../icons/Search Icon.png";

function Header() {
     return (
          <header className="rounded-full w-full border-2 border-gray-300 flex flex-row items-center justify-between p-2 mb-4">
               <div className="flex flex-row">
                    <img className="py-2 px-4" src={Logo} alt="Logo" />
                    <div className="py-2 px-1 w-2 text-sm font-bold koulen">Cooks Delight</div>
               </div>
               <div className="flex flex-row koulen justify-between w-1/4">
                    <NavLink to='/' className="text-gray-400 hover:text-black duration-300">Home</NavLink>
                    <NavLink to='/recipes' className="text-gray-400 hover:text-black duration-300">Recipes</NavLink>
                    <NavLink to='/cooking-tips' className="text-gray-400 hover:text-black duration-300">Cooking Tips</NavLink>
                    <NavLink to='/about-us' className="text-gray-400 hover:text-black duration-300">About Us</NavLink>
               </div>
               <div className="flex flex-row items-center justify-between w-1/6 pr-2">
                    <button className="w-7 h-7 bg-gray-300 rounded-xl flex justify-center items-center">
                         <img className="w-5 h-5 cursor-pointer" src={SearchIcon} alt="Search Icon" />
                    </button>
                    <button className="koulen rounded-full bg-black text-white w-3/5 h-8">Subscripe</button>
               </div>
          </header>
     );
}

export default Header;