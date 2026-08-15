import React from 'react'

const TarjetasCaracteristicas = ({imagen, titulo, descripcion, esNuevo = false }) => {
  return (
    <article className="bg-surface-container p-8 border-t border-l border-tertiary/15 shadow-[0_20px_40px_rgba(0,0,0,0.4)] hover:-translate-y-2 transition-transform duration-500 rounded-lg group">

        <h3 className="font-headline-sm text-headline-sm text-tertiary mb-4">
            {titulo}
        </h3>

        <p className="font-body-md text-body-md text-on-surface/70 leading-relaxed">
            {descripcion}
        </p>

        {esNuevo && <span className="font-headline-sm text-headline-sm text-tertiary mt-4">Tarjeta nueva</span>}

    </article>
  )
}

export default TarjetasCaracteristicas