import React from 'react'
import TextReveal from './TextReveal'

const Navbar = () => {
  return (
    <div className="fixed z-30 top-0 left-0 h-[6vh] w-full px-7 bg-red-700 flex items-center justify-between">
        <div className="leftNameSide">
            <TextReveal>
                <h3 className="text-[1.2rem]">RITIK KUMAR</h3>
            </TextReveal>
        </div>
        <div className="rightLinkSide flex gap-[1.45rem]">
            <TextReveal>
                <h3 className="text-[1rem]">Home</h3>
            </TextReveal>
            <TextReveal>
                <h3 className="text-[1rem]">About</h3>
            </TextReveal>
            <TextReveal>
                <h3 className="text-[1rem]">Contact</h3>
            </TextReveal>
        </div>
    </div>
  )
}

export default Navbar
