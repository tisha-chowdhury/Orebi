import React from 'react'

const Paragraph = ({className, text, tittle}) => {
  return (
    <p className={`font-normal text-base text-fontScondary ${className} `}>{text}</p>
  )
}

export default Paragraph