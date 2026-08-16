import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-surface-container-lowest w-full py-30 border-t border-outline-variant/20 relative z-20">
        <div className=" gap-gutter px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto text-center md:text-left">
            <div className="flex flex-col items-center md:items-start justify-center gap-4">
                <span className="font-display-lg text-headline-md text-tertiary uppercase tracking-widest">
                    Lumière
                </span>
                <p className="font-body-md text-body-md text-on-surface-variant mt-2">
                    © 2024 Lumière Gastronomique. All rights reserved.
                </p>
            </div>
        </div>
    </footer>
  )
}

export default Footer