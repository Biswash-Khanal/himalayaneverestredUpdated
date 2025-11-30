import { LodgesData } from '@/public/assets/definitions'
import React from 'react'




const HeroSection = ({lodge}:{lodge:LodgesData}) => {
  return (
    <section>
        <h1>{lodge.name} Lodge</h1>
    </section>
  )
}

export default HeroSection