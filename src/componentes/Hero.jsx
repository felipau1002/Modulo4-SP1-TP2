import React from 'react'

const Hero = () => {
    
    const handlerAlerta = () => { alert("Presionaste el botón") }

  return (
    <header className="relative h-screen flex items-center justify-center text-center">
        <div className="absolute inset-0 z-0">
            <div className="bg-cover bg-center w-full h-full opacity-60" data-alt="A luxurious high-end restaurant interior featuring deep wood paneling, warm ambient lighting from elegant chandeliers and brass table lamps. The tables are dressed with crisp white linens, fine crystal glassware, and polished silver cutlery. The mood is sophisticated, exclusive, and intimate, embodying a premium fine-dining aesthetic." style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBS5kVtAr56uEcFAWP7ewF1KxX2XeqOLr7PkjVYmVscL4WFHS7nn7b1bEBJUZ_QL_srOPmhWJ7k4jsHuNtLx7COvbw7KjJlMYWmLFKD17rYdKYmivQkFaFiV9WxMKLzVAePLO6eBSNVCwkOGkXUnmh9kz_VbHtWrg-_jrGQKTHUYIF8qubKqX1naCQmYEuTHttdZ8uYWxc894HWxSJQUF62kOMWe6IqhU9SEWPOuI-YjmeDpViQVQAW')" }}></div>
            <div className="absolute inset-0 bg-linear-to-b from-surface/80 via-surface/40 to-surface"></div>
        </div>
        <div className="relative z-10 px-margin-mobile md:px-margin-desktop max-w-4xl mx-auto flex flex-col items-center gap-8">
            <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface leading-tight">
                El Arte del Sabor Sublime
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface/80 max-w-2xl">
                Una experiencia gastronómica exclusiva donde la tradición se encuentra con la vanguardia.
            </p>
            <button className="mt-8 bg-primary-soft text-on-tertiary px-8 py-4 rounded hover:scale-105 transition-transform duration-300 shadow-[0_20px_40px_rgba(0,0,0,0.4)] font-label-caps text-label-caps tracking-widest" onClick={() => handlerAlerta()}>
                Descubrir Menú
            </button>
        </div>
    </header>
  )
}

export default Hero