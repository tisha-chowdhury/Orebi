import React from 'react'

const Container = ({className, children}) => {
  return (
    <div className={`max-w-[1604px] mx-auto md:px-6 xl:mx-auto $(className)`}>{children}</div>
  )
}

export default Container