import React from 'react'
import { Link } from 'react-router'
import Container from './Container'
import PrimaryButton from '../ui/PrimaryButton'
import Paragraph from '../ui/Paragraph'

const CustomError = () => {
    return (
        <div>
            <Container>
                {/* <div className='min-h-[80vh] flex items-center'>

                </div> */}
                <div className='max-w-[652px]'>

                    <span className='text-fontPrimary text-[200px] font-bold'>404</span>

                    <Paragraph text="The page you were looking for couldn't be found. The page could be removed or you misspelled the word while searching for it. Maybe try a search?" />

                    <Link to="/">
                        <PrimaryButton className={"mt-15"} text={"Back to home"} />
                    </Link>
                </div>
            </Container>

        </div>
    )
}

export default CustomError