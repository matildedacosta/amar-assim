'use client';
import { Box, Flex, VStack, HStack, Heading, Text, IconButton, Divider } from '@chakra-ui/react';
import TikTokIcon from '@/assets/TikTok.icon';
import InstagramIcon from '@/assets/Instagram.icon';
import SpotifyIcon from '@/assets/Spotify.icon';
import YouTubeIcon from '@/assets/YouTube.icon';
import Menu from '@/components/Menu';
import { MENU_ITEMS, MenuButtonId } from '@/config/menuConfig';
import { useState } from 'react';
import AppModal from '@/components/AppModal';
import AboutMatildeContent from '@/components/modals/AboutMatildeContent';
import AboutSongContent from '@/components/modals/AboutSongContent';
import ImagesContent from '@/components/modals/ImagesContent';
import ContactsContent from '@/components/modals/ContactsContent';
import CreditsContent from '@/components/modals/CreditsContent';
import DownloadableImage from '@/components/DownloadableImage';
import Footer from '@/components/Footer';

export default function Home() {
  const [selectedButton, setSelectedButton] = useState<MenuButtonId | undefined>(undefined);

  const getModalTitle = (id: MenuButtonId): string => {
    const item = MENU_ITEMS.find((item) => item.id === id);
    return item?.label || '';
  };

  const modalConfig: Record<MenuButtonId, { title: string; content: React.ReactNode }> = {
    about_matilde: { title: getModalTitle('about_matilde'), content: <AboutMatildeContent /> },
    about_song: { title: getModalTitle('about_song'), content: <AboutSongContent /> },
    credits: { title: getModalTitle('credits'), content: <CreditsContent /> },
    images: { title: getModalTitle('images'), content: <ImagesContent /> },
    contacts: { title: getModalTitle('contacts'), content: <ContactsContent /> },
  };

  const currentModal = selectedButton ? modalConfig[selectedButton] : null;

  return (
    <Box
      id="page-container"
      data-testid="page-container"
      minH="100vh"
      minW="100vw"
      bg="brand.creamBg"
    >
      <VStack
        id="unified-content-container"
        data-testid="unified-content-container"
        width="100%"
        maxW="1400px"
        minH="100vh"
        align="center"
        justify={{ base: 'flex-start', lg: 'center' }}
        mx="auto"
        px={{ base: 10, md: 24, lg: 50 }}
        py={{ base: 9, md: 8 }}
        pb={{ base: '6rem', md: '4rem' }}
        spacing={{ base: 2.5, md: 4, lg: 6 }}
      >
        {/* Upper Section: Cover Art + Title + Menu + Social Media */}
        <Flex
          as="main"
          id="main-content"
          data-testid="main-content"
          align="center"
          justify="space-between"
          gap={{ base: 4, md: 6, lg: 8 }}
          direction={{ base: 'column', lg: 'row' }}
          width="100%"
        >
          <Box
            width={{ base: '250px', md: '350px', lg: '500px' }}
            id="cover-image"
            data-testid="cover-image"
          >
            <DownloadableImage
              optimizedSrc="/matilde-amar-assim-cover-art-optimized.jpg"
              originalSrc="/downloads/matilde-amar-assim-cover-art.jpeg"
              alt="Matilde Amar Assim"
              width={500}
              height={500}
            />
          </Box>

          <VStack
            id="content-section"
            data-testid="content-section"
            spacing={{ base: 2.5, md: 4, lg: 6 }}
            align="stretch"
            flex="1"
            minW="0"
            width="100%"
          >
            <VStack
              id="title-container"
              data-testid="title-container"
              spacing={{ base: 1, md: 2, lg: 2 }}
              color="brand.darkBrown"
              align={{ base: 'center', lg: 'flex-start' }}
            >
              <Heading
                as="h1"
                variant="benguiat"
                id="main-title"
                data-testid="main-title"
                fontSize={{ base: '2rem', md: '3rem', lg: '3.5rem' }}
                fontWeight={800}
              >
                Amar Assim
              </Heading>
              <Heading
                as="h2"
                variant="franklinGothic"
                id="subtitle"
                data-testid="subtitle"
                fontSize={{ base: '0.875rem', md: '1.25rem', lg: '1.125rem' }}
                fontWeight="normal"
                color="brand.darkBrownAlpha"
                textTransform="uppercase"
                textAlign="center"
              >
                O amor que fica, na dissonância e harmonia.
              </Heading>
            </VStack>

            <VStack
              id="menu-and-social-container"
              data-testid="menu-and-social-container"
              spacing={{ base: 2, md: 4, lg: 4 }}
              width="100%"
              align="stretch"
            >
              <Menu setSelectedButton={setSelectedButton} />

              <HStack
                id="social-media-buttons-container"
                data-testid="social-media-buttons"
                spacing={{ base: 1, md: 2 }}
                justify="flex-end"
              >
                <IconButton
                  aria-label="Instagram"
                  icon={<InstagramIcon size={{ base: '14px', md: '22px', lg: '22px' }} />}
                  variant="ghost"
                  id="instagram-button"
                  data-testid="instagram-button"
                  as="a"
                  href="https://instagram.com/matildenalua"
                  target="_blank"
                  rel="noopener noreferrer"
                  padding={0}
                  minW="auto"
                  minH="auto"
                  height="auto"
                  width="auto"
                  color="brand.darkBrown"
                  _hover={{ bg: 'transparent', color: 'brand.veryDarkBrown' }}
                />
                <IconButton
                  aria-label="TikTok"
                  icon={<TikTokIcon size={{ base: '12px', md: '20px', lg: '20px' }} />}
                  variant="ghost"
                  id="tiktok-button"
                  data-testid="tiktok-button"
                  as="a"
                  href="https://tiktok.com/@matildenalua"
                  target="_blank"
                  rel="noopener noreferrer"
                  padding={0}
                  minW="auto"
                  minH="auto"
                  height="auto"
                  width="auto"
                  color="brand.darkBrown"
                  _hover={{ bg: 'transparent', color: 'brand.veryDarkBrown' }}
                />{' '}
                <IconButton
                  aria-label="Spotify"
                  icon={<SpotifyIcon size={{ base: '12px', md: '20px', lg: '20px' }} />}
                  variant="ghost"
                  id="spotify-button"
                  data-testid="spotify-button"
                  as="a"
                  href="https://open.spotify.com/artist/6k5suR9VW94cqebhOpwNvy?si=ThjaGrRCSeWaNELFeQK6Uw"
                  target="_blank"
                  rel="noopener noreferrer"
                  padding={0}
                  minW="auto"
                  minH="auto"
                  height="auto"
                  width="auto"
                  color="brand.darkBrown"
                  _hover={{ bg: 'transparent', color: 'brand.veryDarkBrown' }}
                />
                <IconButton
                  aria-label="YouTube"
                  icon={<YouTubeIcon size={{ base: '12px', md: '20px', lg: '20px' }} />}
                  variant="ghost"
                  id="youtube-button"
                  data-testid="youtube-button"
                  as="a"
                  href="https://www.youtube.com/@matildenalua"
                  target="_blank"
                  rel="noopener noreferrer"
                  padding={0}
                  minW="auto"
                  minH="auto"
                  height="auto"
                  width="auto"
                  color="brand.darkBrown"
                  _hover={{ bg: 'transparent', color: 'brand.veryDarkBrown' }}
                />
              </HStack>
            </VStack>
          </VStack>

          <AppModal
            isOpen={!!currentModal}
            onClose={() => setSelectedButton(undefined)}
            title={currentModal?.title || ''}
          >
            {currentModal?.content}
          </AppModal>
        </Flex>

        {/* Divider between sections */}
        <Divider
          id="section-divider"
          data-testid="section-divider"
          borderColor="brand.darkBrownAlpha"
          borderWidth="1px"
        />

        {/* Lower Section: Description */}
        <VStack
          id="description-section"
          data-testid="description-section"
          spacing={{ base: 2, md: 3, lg: 4 }}
          width="100%"
          textAlign="start"
          align="flex-start"
        >
          <Heading
            as="h3"
            id="description-title"
            data-testid="description-title"
            fontSize={{ base: '0.875rem', md: '1.25rem', lg: '1.25rem' }}
            fontWeight={600}
            color="brand.darkBrown"
          >
            Matilde apresenta &quot;Amar Assim&quot; - o amor que fica, na dissonância e harmonia.
          </Heading>
          <Text
            id="description-text"
            data-testid="description-text"
            color="brand.darkBrownAlpha"
            fontSize={{ base: '0.75rem', md: '1rem', lg: '1rem' }}
          >
            Depois do single &quot;Fim do Mundo&quot;, Matilde abre um{' '}
            <Text as="span" variant="semibold">
              novo capítulo da sua jornada musical
            </Text>{' '}
            com &quot;Amar Assim&quot;, uma{' '}
            <Text as="span" variant="semibold">
              balada pop em português
            </Text>{' '}
            que fala sobre amar de forma inteira - fogo e calma, risos e paciência. Com uma
            sonoridade delicada e emocional,{' '}
            <Text as="span" variant="semibold">
              &quot;Amar Assim&quot; transporta-nos para um lugar de paz, de vulnerabilidade e de
              harmonia
            </Text>
            . É uma canção sobre não baixar os nossos padrões no amor, porque amar é um compromisso,
            não só com os outros mas também connosco. Ao longo dos últimos anos, entre colaborações
            e muita escrita, a Matilde tem desenvolvido a sua voz enquanto compositora: escreve com
            o coração na mão, uma{' '}
            <Text as="span" variant="semibold">
              tradutora de emoções para canções
            </Text>
            . Hoje, está pronta para criar o seu próprio espaço no mundo da música, onde cada
            palavra conta e cada nota tem intenção.
          </Text>
          <Text
            color="brand.darkBrownAlpha"
            fontSize={{ base: '0.75rem', md: '1rem', lg: '1rem' }}
            mt={1}
            variant="semibold"
          >
            &quot;Amar Assim&quot; chega às plataformas digitais no dia 9 de janeiro e será
            apresentado ao vivo no concerto de estreia em Lisboa dia 23 de Janeiro no Centro
            Cultural de Carnide, pelas 21h.
          </Text>
        </VStack>
      </VStack>
      <Footer />
    </Box>
  );
}
