import { Text, Box } from '@chakra-ui/react';
import Image from 'next/image';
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
      <Box
        float={{ base: 'none', md: 'left' }}
        width={{ base: '100%', md: '300px', lg: '350px' }}
        height={{ base: '250px', md: '300px', lg: '350px' }}
        position="relative"
        mr={{ base: 0, md: 4 }}
        mb={{ base: 4, md: 2 }}
        borderRadius="md"
        overflow="hidden"
        id="about-matilde-image"
        data-testid="about-matilde-image"
      >
        <Image
          src="/matilde-na-lua-optimized.jpg"
          alt="Matilde na Lua"
          fill
          style={{ objectFit: 'cover' }}
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 300px, 350px"
        />
      </Box>
      <Text mb={3} color="brand.lightBeige">
        Matilde é{' '}
        <Text as="span" variant="semibold">
          cantora e compositora portuguesa
        </Text>
        , nascida em Moçambique e criada em Setúbal. Desde cedo encontrou na{' '}
        <Text as="span" variant="semibold">
          música uma forma de expressão
        </Text>{' '}
        - primeiro a cantar e a inventar melodias, mais tarde a escrever canções, uma paixão que
        descobriu aos 15 anos e mais tarde perseguiu com tudo quando decidiu ir estudar música para
        Londres.
      </Text>
      <Text mb={3} color="brand.lightBeige">
        Já de volta a Portugal, hoje o seu trabalho vive no território do pop emocional, onde a
        letra assume sempre o protagonismo. Para Matilde, escrever é um ato visceral:{' '}
        <Text as="span" variant="semibold">
          traduz emoções para canções
        </Text>
        , guiada tanto pela técnica que foi desenvolvendo ao longo dos últimos anos como pelo seu
        gut feeling,{' '}
        <Text as="span" variant="semibold">
          essa certeza íntima de quando uma canção encontrou a sua forma final
        </Text>
        . As suas{' '}
        <Text as="span" variant="semibold">
          referências
        </Text>{' '}
        - Jorge Palma, Lizzy McAlpine, Taylor Swift, Carolina Deslandes ou NF - refletem-se
        sobretudo na{' '}
        <Text as="span" variant="semibold">
          autenticidade e força narrativa que imprime às suas histórias
        </Text>
        .
      </Text>
      <Text mb={0} color="brand.lightBeige">
        Depois de lançamentos esporádicos,{' '}
        <Text as="span" variant="semibold">
          Matilde prepara agora um novo ciclo artístico que marca uma nova fase da sua carreira,
          mais consistente, intencional e alinhada com a identidade que tem vindo a construir
        </Text>
        .
      </Text>
    </ScrollShadowBox>
  );
};

export default AboutMatildeContent;
