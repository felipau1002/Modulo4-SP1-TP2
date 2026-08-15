import React from 'react'
import TarjetasCaracteristicas from './TarjetasCaracteristicas'
import {caracteristicas} from '../data/caracteristicas'

const SeccionCaracteristicas = () => {
  return (
    <section className="py-section-gap px-margin-mobile md:px-margin-desktop bg-surface relative z-20">

        <div className="max-w-container-max mx-auto">

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter justify-around">
                {caracteristicas.map((caracteristica) => (
                    <TarjetasCaracteristicas
                        key={caracteristica.id}
                        titulo={caracteristica.titulo}
                        descripcion={caracteristica.descripcion}
                        esNuevo={caracteristica.esNuevo}
                    />
                ))}
            </div>
        </div>
    </section>
  )
}

export default SeccionCaracteristicas