import { Text, Image } from '@chakra-ui/react';
import ScrollShadowBox from '@/components/ScrollShadowBox';

const AboutMatildeContent = () => {
  return (
    <ScrollShadowBox
      id="about-matilde-container"
      data-testid="about-matilde-container"
      maxHeight={{ base: '85vh', md: '80vh', lg: '600px' }}
      overflowY="auto"
      fontSize={{ base: '0.75rem', md: '0.875rem', lg: '1rem' }}
    >
      <Image
        src="/matilde-na-lua.JPG"
        alt="Matilde na Lua"
        float={{ base: 'none', md: 'left' }}
        width={{ base: '100%', md: '300px', lg: '350px' }}
        height="auto"
        mr={{ base: 0, md: 4 }}
        mb={{ base: 4, md: 2 }}
        rounded="md"
        id="about-matilde-image"
        data-testid="about-matilde-image"
      />
      <Text mb={3} color="brand.lightBeige">
        Matilde é <span style={{ fontWeight: 'bold' }}>cantora e compositora portuguesa</span>,
        nascida em Moçambique e criada em Setúbal. Desde cedo encontrou na{' '}
        <span style={{ fontWeight: 'bold' }}>música uma forma de expressão</span> - primeiro a
        cantar e a inventar melodias, mais tarde a escrever canções, uma paixão que descobriu aos 15
        anos e mais tarde perseguiu com tudo quando decidiu ir estudar música para Londres.
      </Text>
      <Text mb={3} color="brand.lightBeige">
        Já de volta a Portugal, hoje o seu trabalho vive no território do pop emocional, onde a
        letra assume sempre o protagonismo. Para Matilde, escrever é um ato visceral:{' '}
        <span style={{ fontWeight: 'bold' }}>traduz emoções para canções</span>, guiada tanto pela
        técnica que foi desenvolvendo ao longo dos últimos anos como pelo seu gut feeling,{' '}
        <span style={{ fontWeight: 'bold' }}>
          essa certeza íntima de quando uma canção encontrou a sua forma final
        </span>
        . As suas <span style={{ fontWeight: 'bold' }}>referências</span> - Jorge Palma, Lizzy
        McAlpine, Taylor Swift, Carolina Deslandes ou NF - refletem-se sobretudo na{' '}
        <span style={{ fontWeight: 'bold' }}>
          autenticidade e força narrativa que imprime às suas histórias
        </span>
        .
      </Text>
      <Text mb={0} color="brand.lightBeige">
        Depois de lançamentos esporádicos,{' '}
        <span style={{ fontWeight: 'bold' }}>
          Matilde prepara agora um novo ciclo artístico que marca uma nova fase da sua carreira,
          mais consistente, intencional e alinhada com a identidade que tem vindo a construir
        </span>
        .
      </Text>
    </ScrollShadowBox>
  );
};

export default AboutMatildeContent;
