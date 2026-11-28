import React from 'react'
import Container from '../common/Container'
import Image from '../ui/Image'
import logo from '../../assets/images/navLogo.png'
import { menuData } from '../../dummuData/menuData'
import { Link, useLocation } from 'react-router'

const Navbar = () => {

    const pathname = useLocation()

    return (
        <header className="py-8">
            <Container >
                <div className='flex items-center justify-between'>
                    <Link to="/">
                        <Image src={logo} />
                    </Link>
                    <ul className='flex items-center gap-12 capitalize'>
                        {menuData.map((item, index) => (
                            <li key={index}>
                                <Link to={item.url} className={
                                    `text-sm font-bold transition-colors duration-300
                                    ${item.url === pathname.pathname
                                        ?
                                        'text-fontPrimary'
                                        :
                                        'text-fontScondary'
                                    }`
                                    }>

                                    {item.lable}
                                </Link>
                            </li>
                        ))
                        }

                    </ul>
                </div>

            </Container>
        </header>
    )
}

export default Navbar