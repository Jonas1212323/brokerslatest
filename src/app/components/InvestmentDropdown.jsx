"use client"; // Remove if not using Next.js App Router

import React, { useState } from 'react';
import Link from 'next/link';
import { SiSpacex } from "react-icons/si";

import { 
  LuTarget, 
  LuChevronDown, 
  LuTrendingUpDown,
  LuHandCoins,
  LuLayers2,
  LuHouse
} from "react-icons/lu";

const InvestmentDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);

  const subLinks = [
    {
      name:"Space X Early Birds",
      href:"/dashboard/earlybirds",
      icon:<SiSpacex/>,
      color: "text-white",
    },
    { 
      name: "Stock Markets", 
      href: "/dashboard/investments/", 
      icon: <LuTrendingUpDown />, 
      color: "text-emerald-400" 
    },
    { 
      name: "Cryptocurrency", 
      href: "/dashboard/cryptoinvestments", 
      icon: <LuHandCoins />, 
      color: "text-orange-400" 
    },
  ];

  return (
    <div className="w-full max-w-xs">
      {/* Main Trigger */}
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between p-3 rounded-xl hover:bg-blue-950 cursor-pointer duration-200 group"
      >
        <div className="flex gap-4 items-center">
          <LuTarget className="text-xl text-blue-500" />
          <p className="font-medium">Investment Plans</p>
        </div>
        
        <LuChevronDown 
          className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
        />
      </div>

      {/* Dropdown Container */}
      <div className={`overflow-hidden transition-all duration-300 ease-in-out ${
        isOpen ? 'max-h-80 opacity-100 mt-2' : 'max-h-0 opacity-0'
      }`}>
        <div className="flex flex-col gap-1 ml-4 pl-4 border-l border-blue-900/50">
          {subLinks.map((link, index) => (
            <Link 
              key={index}
              href={link.href} 
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-900/30 duration-150 group"
            >
              {/* Icon with its specific color */}
              <span className={`${link.color} text-lg transition-transform group-hover:scale-110`}>
                {link.icon}
              </span>
              
              <span className="text-sm text-gray-300 group-hover:text-white">
                {link.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InvestmentDropdown;