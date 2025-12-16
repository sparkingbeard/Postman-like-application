import React from 'react'

function Button({text, size, color, onClick}) {
        const baseStyle = "rounded-md font-semibold transition-all duration-200 border border-solid border-gray-300";
        const sizeStyle = 
        size === 'sm'
        ? "px-3 py-1.5 text-sm":
        size ==='ssm'
        ? "px-3 py-0.5 text-sm":
        size ==='lg'
        ? "px-6 py-2 text-lg"
        : "px-4 py-3 text-base";

        const colorStyle = 
        color === 'hover-black'
        ? "bg-gray-100 text-black hover:bg-[#212121] hover:text-white "
        : color === 'orange'
        ? "bg-[#e34c29] text-white hover:bg-[#FF6C37]"
        : color === 'gray'
        ? "bg-gray-300 text-black"
        : color === 'blue'
        ? "bg-blue-500 text-white hover:bg-[#0265D2]"
        : "bg-yellow-500 text-white";
  return (
    <button onClick={onClick} className = {`${baseStyle} ${sizeStyle} ${colorStyle}`} >{text}</button>
  )
}

export default Button