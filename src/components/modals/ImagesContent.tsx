import { VStack, Text, SimpleGrid, Box } from '@chakra-ui/react';
import ScrollShadowBox from '../ScrollShadowBox';
import DownloadableImage from '../DownloadableImage';

const ImagesContent = () => {
  return (
    <Box
      display="grid"
      gridTemplateRows="1fr auto"
      width="100%"
      height="100%"
      maxHeight="100vh"
      gap={0}
    >
      <ScrollShadowBox overflowY="auto" height={{ base: '70vh', lg: '60vh' }}>
        <VStack
          id="images-container"
          data-testid="images-container"
          align="start"
          spacing={{ base: 4, md: 5, lg: 6 }}
          fontSize={{ base: '0.75rem', md: '0.875rem', lg: '1rem' }}
          pb={4}
        >
          {/* First image pair + text block */}
          <VStack spacing={{ base: 2, md: 3 }} width="100%" align="start">
            <SimpleGrid columns={2} spacing={{ base: 2, md: 3 }} width="100%">
              <DownloadableImage
                optimizedSrc="/matilde-amar-assim-bucolico-optimized.jpg"
                originalSrc="/downloads/matilde-amar-assim-bucolico.jpg"
                alt="Amar Assim - Bucólico"
                width={800}
                height={600}
              />
              <DownloadableImage
                optimizedSrc="/matilde-amar-assim-paz-optimized.jpg"
                originalSrc="/downloads/matilde-amar-assim-paz.jpg"
                alt="Amar Assim - Paz"
                width={800}
                height={600}
              />
            </SimpleGrid>

            <Text color="brand.lightBeige">Um lugar de paz, de vulnerabilidade e de harmonia.</Text>
          </VStack>

          {/* Second image pair + text block */}
          <VStack spacing={{ base: 2, md: 3 }} width="100%" align="start">
            <SimpleGrid columns={2} spacing={{ base: 2, md: 3 }} width="100%">
              <DownloadableImage
                optimizedSrc="/matilde-amar-assim-vinho-optimized.jpg"
                originalSrc="/downloads/matilde-amar-assim-vinho.JPG"
                alt="Amar Assim - Vinho"
                width={800}
                height={600}
              />
              <DownloadableImage
                optimizedSrc="/matilde-amar-assim-espelho-optimized.jpg"
                originalSrc="/downloads/matilde-amar-assim-espelho.JPG"
                alt="Amar Assim - Espelho"
                width={800}
                height={600}
              />
            </SimpleGrid>

            <Text color="brand.lightBeige">
              {' '}
              Amar é um compromisso, não só com os outros mas também connosco.
            </Text>
          </VStack>
        </VStack>
      </ScrollShadowBox>
      {/* Credits footer */}
      <Box
        backgroundColor="brand.darkBrown"
        borderTop="1px solid"
        borderColor="brand.lightBeige"
        py={3}
        px={4}
      >
        <VStack spacing={1}>
          <Text color="brand.lightBeige" fontSize="0.75rem" textAlign="center">
            Disponível para uso promocional e editorial
          </Text>
          <Text color="brand.lightBeige" fontSize="0.75rem" textAlign="center">
            Photography by Stories by Beatriz
          </Text>
        </VStack>
      </Box>
    </Box>
  );
};

export default ImagesContent;
