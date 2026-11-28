import React from 'react'
import { Link } from 'react-router'
import Container from './Container'

const CustomError = () => {
    return (
        <div className='min-h-screen'>
            <Container>
                <div className='max-w-[652px]'>
                    <Link to="/">
                        Back to home
                    </Link>
                </div>
            </Container>

        </div>
    )
}

export default CustomError