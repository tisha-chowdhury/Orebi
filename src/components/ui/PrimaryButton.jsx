import React from 'react'

const PrimaryButton = (text, className, onClick) => {
  return (
    <button className={`text-white font-bold px-13 py-4 ${className}`}>
        {text}
    </button>
  )
}

export default PrimaryButton