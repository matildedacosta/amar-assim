'use client';
import { Image } from '@chakra-ui/react';
import styles from './page.module.css';
import TikTokIcon from '@/assets/TikTok.icon';
import InstagramIcon from '@/assets/Instagram.icon';
import Menu, { MenuButtonId } from '@/components/Menu';
import { useState } from 'react';
import ContactsModal from '@/components/ContactsModal';

export default function Home() {
  const [selectedButton, setSelectedButton] = useState<MenuButtonId | undefined>(undefined);

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section
          id="cover-and-social-media-section"
          style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}
        >
          <Image rounded="md" src={'/cover_art.png'} alt="Matilde Amar Assim" width="500px" />
        </section>
        <section
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '2rem',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.25rem',
              color: '#403020',
            }}
          >
            <h2 style={{ fontSize: '3rem', fontWeight: 800 }}>Amar Assim</h2>
            <h4 style={{ fontSize: '1rem', color: '#40302075' }}>
              O amor que fica, na dissonância e harmonia.
            </h4>
          </div>
          <Menu selectedButton={selectedButton} setSelectedButton={setSelectedButton} />
          <div
            id="social-media-buttons-container"
            style={{
              display: 'flex',
              flexDirection: 'row',
              gap: '0.5rem',
              justifyContent: 'flex-end',
            }}
          >
            <button>
              <InstagramIcon />
            </button>
            <button>
              <TikTokIcon />
            </button>
          </div>
        </section>

        <ContactsModal
          isOpen={selectedButton === 'contacts'}
          onClose={() => setSelectedButton(undefined)}
        />
      </main>
      <section
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem',
          width: '900px',
          textAlign: 'start',
          padding: '0.5rem',
          borderRadius: '10px',
        }}
      >
        <h4 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#403020' }}>
          Matilde apresenta “Amar Assim” - o amor que fica, na dissonância e harmonia.
        </h4>
        <p style={{ color: '#40302075' }}>
          Depois do single *“Fim do Mundo”*, Matilde abre um novo capítulo da sua jornada musical
          com *“Amar Assim”*, uma balada pop em português que fala sobre amar de forma inteira -
          fogo e calma, risos e paciência. Com uma sonoridade delicada e emocional, *“Amar Assim”*
          transporta-nos para um lugar de paz, de vulnerabilidade e de harmonia. É uma canção sobre
          não baixar os nossos padrões no amor, porque amar é um compromisso, não só com os outros
          mas também com connosco. Ao longo dos últimos anos, a Matilde tem-se afirmado como uma
          compositora que escreve com o coração na mão, uma tradutora de emoções para canções. Hoje,
          está pronta para criar o seu próprio espaço no mundo da música, onde cada palavra conta e
          cada nota tem intenção. *“Amar Assim”* chega às plataformas digitais no dia 6 de janeiro
          de 2026 e será apresentado ao vivo no concerto de estreia em Lisboa dia 23 de Janeiro na
          x.
        </p>
      </section>
    </div>
  );
}
