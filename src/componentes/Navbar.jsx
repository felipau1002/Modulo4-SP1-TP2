import React from 'react'

const Navbar = ({ logo, links }) => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-surface/10 backdrop-blur-md border-b border-tertiary/10 shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 ease-in-out">
        <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop py-unit max-w-container-max mx-auto h-20">
            <div className="font-display-lg text-headline-sm text-on-surface tracking-widest uppercase">
                {logo}
            </div>

            <div className="hidden md:flex items-center space-x-8 font-label-caps text-label-caps">
                {links.map((link) => (
                    <a
                        key={link.id}
                        href={link.href}
                        className={"text-on-surface/70 hover:text-on-surface transition-colors hover:scale-105 transition-transform duration-300 hover:text-tertiary hover:border-tertiary"}
                    >
                        {link.nombre}
                    </a>
                ))}
            </div>
        </div> 
    </nav>
  )
}

export default Navbar