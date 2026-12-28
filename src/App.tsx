import { useEffect, useState } from 'react'
import { LetterEnvelope } from './components/LetterEnvelope'
import { FamilyScene } from './components/FamilyScene'
import { RosesScene } from './components/RosesScene'
import roseBouquetImg from './assets/rose-bouquet.png'

type ViewStep = 'letter' | 'family' | 'roses'

function App() {
  const [step, setStep] = useState<ViewStep>('letter')

  // Precargar la imagen del ramo realista para que aparezca sin espera
  useEffect(() => {
    const img = new Image()
    img.src = roseBouquetImg
  }, [])

  return (
    <main>
      {step === 'letter' && (
        <LetterEnvelope
          date="Primer Mesesaurio"
          greeting="Para ti,"
          paragraphs={[
            'Este es tan solo el inicio de un largo camino juntos, un camino que quiero recorrer y seguir disfrutando a tu lado.',
            'Me encantan los momentos que pasamos juntos, aún cuando me obligas a jugar hospital de animales.',
            'Tenerte en mi vida me hace la persona más feliz del mundo.',
          ]}
          signature="Te quiero mucho chiquistriquis"
          onCloseComplete={() => setStep('family')}
        />
      )}

      {step === 'family' && (
        <FamilyScene
          title="Nosotros"
          subtitle="Tú, yo, Simba y Sabrina"
          pets={[
            {
              name: 'Simba',
              dialogs: ['¡Miau!', 'Tengo hambre', '¿Y mis croquetas?', 'Prrr...'],
              color: 'orange',
              size: 'fat',
            },
            {
              name: 'Sabrina',
              dialogs: ['Miau~', 'Hazme cariñitos', 'Prrr...', 'Yo mando aquí'],
              color: 'black',
              size: 'slim',
            },
          ]}
          onContinue={() => setStep('roses')}
        />
      )}

      {step === 'roses' && (
        <RosesScene
          message="Para la más hermosa del mundo"
          onRestart={() => setStep('letter')}
        />
      )}
    </main>
  )
}

export default App
