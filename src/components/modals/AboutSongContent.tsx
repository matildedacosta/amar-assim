import { Box, Heading, Text } from '@chakra-ui/react';
import ScrollShadowBox from '@/components/ScrollShadowBox';

const AboutSongContent = () => {
  return (
    <Box
      id="about-song-container"
      data-testid="about-song-container"
      display="grid"
      gridTemplateRows="auto auto 1fr"
      gap={{ base: 3, md: 4, lg: 4 }}
      width="100%"
      height="100%"
    >
      {/* Audio Player */}
      <Box
        as="audio"
        id="song-audio-player"
        data-testid="song-audio-player"
        controls
        controlsList="nodownload noplaybackrate"
        onContextMenu={(e: React.MouseEvent) => e.preventDefault()}
        width="100%"
        src="/audio/matilde-amar-assim-master.m4a"
        sx={{
          width: '100%',
          '&::-webkit-media-controls-panel': {
            backgroundColor: 'brand.lightBeige',
          },
        }}
      />

      {/* Fixed Title */}
      <Heading
        as="h4"
        fontSize={{ base: '0.875rem', md: '1rem', lg: '1.125rem' }}
        fontWeight={600}
        color="brand.lightBeige"
      >
        Amar Assim
      </Heading>

      {/* Scrollable Lyrics Container */}
      <ScrollShadowBox
        id="lyrics-container"
        data-testid="lyrics-container"
        overflowY="auto"
        width="100%"
        height={{ base: '70vh', lg: '50vh' }}
      >
        <Text
          fontSize={{ base: '0.75rem', md: '0.875rem', lg: '1rem' }}
          color="brand.lightBeige"
          whiteSpace="pre-line"
          width="100%"
        >
          {`[Verso 1]
Eu decoro as tuas datas
E celebro as tuas faixas
Vejo a alma nas palavras
Traçadas no teu jeito

Pergunto pelo que te move
E anseio pelo toque
E só sei
Amar Assim

[Refrão]
Eu sei que nem sempre
Me fez feliz
Mas eu só sei
Amar Assim

É legado que corre
Dentro de mim
Que me faz
Amar Assim

Já me fechei e sofri
E depois percebi
Que eu só quero
Amar Assim

E é clichê, mas um dia
Sei que vou ter
Alguém que quer
Amar Assim

[Verso 2]
As tuas dores são as minhas
A solução está na partilha
Sermos o que alivia
E um dia criar vida

Conversar e ir ao pão
Sussurrar no serão
Responder às picardias
Tão bem que só nos rimos

Gosto do compromisso
E este eu faço comigo
Só vou Amar Assim

[Refrão]
Eu sei que nem sempre
Me fez feliz
Mas eu só sei
Amar Assim

É legado que corre
Dentro de mim
Que me faz
Amar Assim

Já me fechei e sofri
E depois percebi
Que eu só quero
Amar Assim

E é clichê, mas um dia
Sei que vou ter
Alguém que quer
Amar Assim

[Bridge]
Amar Assim,
Vou Amar Assim
Amar Assim
Só sei

Amar Assim,
Vou Amar Assim
Amar Assim
Só sei

[Outro]
Que há um tudo
No futuro há mais
E o meu escudo
Aguarda o ritmo da paz

E é um sonho
Ainda nenhum foi capaz
Mas tenho em mim
Tudo o que um dia darás`}
        </Text>
      </ScrollShadowBox>
    </Box>
  );
};

export default AboutSongContent;
