import React from 'react'

const PrimaryButton = ({text, className, onClick}) => {
  return (
    <button onClick={onClick} className={`hover:text-white text-fontPrimary border border-fontPrimary font-bold px-13 py-4 bg-transparent hover:bg-fontPrimary cursor-pointer transition-all duration-300 capitalize inline-block ${className}`}>
        {text}
    </button>
  )
}

export default PrimaryButton