import { VStack, Text, SimpleGrid, Box } from '@chakra-ui/react';
import Image from 'next/image';
import ScrollShadowBox from '../ScrollShadowBox';

// TODO: Optimize image files before deployment (current files are 17MB+)
const ImagesContent = () => {
  return (
    <Box position="relative" height="100%">
      <ScrollShadowBox
        maxHeight={{
          base: 'calc(100vh - 180px)',
          md: 'calc(100vh - 180px)',
          lg: 'calc(85vh - 120px)',
        }}
        overflowY="auto"
      >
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
              <Box position="relative" width="100%" height="auto">
                <Image
                  src="/matilde-amar-assim-bucolico.jpg"
                  alt="Amar Assim - Bucólico"
                  width={800}
                  height={600}
                  style={{
                    width: '100%',
                    height: 'auto',
                    borderRadius: '6px',
                  }}
                />
              </Box>
              <Box position="relative" width="100%" height="auto">
                <Image
                  src="/matilde-amar-assim-paz.jpg"
                  alt="Amar Assim - Paz"
                  width={800}
                  height={600}
                  style={{
                    width: '100%',
                    height: 'auto',
                    borderRadius: '6px',
                  }}
                />
              </Box>
            </SimpleGrid>

            <Text color="brand.lightBeige">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </Text>
          </VStack>

          {/* Second image pair + text block */}
          <VStack spacing={{ base: 2, md: 3 }} width="100%" align="start">
            <SimpleGrid columns={2} spacing={{ base: 2, md: 3 }} width="100%">
              <Box position="relative" width="100%" height="auto">
                <Image
                  src="/matilde-amar-assim-vinho.JPG"
                  alt="Amar Assim - Vinho"
                  width={800}
                  height={600}
                  style={{
                    width: '100%',
                    height: 'auto',
                    borderRadius: '6px',
                  }}
                />
              </Box>
              <Box position="relative" width="100%" height="auto">
                <Image
                  src="/matilde-amar-assim-espelho.JPG"
                  alt="Amar Assim - Espelho"
                  width={800}
                  height={600}
                  style={{
                    width: '100%',
                    height: 'auto',
                    borderRadius: '6px',
                  }}
                />
              </Box>
            </SimpleGrid>

            <Text color="brand.lightBeige">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.
            </Text>
          </VStack>
        </VStack>
      </ScrollShadowBox>

      {/* Sticky credits footer */}
      <Box
        position="sticky"
        bottom={0}
        backgroundColor="brand.darkBrown"
        borderTop="1px solid"
        borderColor="brand.lightBeige"
        opacity={0.95}
        py={3}
        px={4}
      >
        <Text color="brand.lightBeige" fontSize="0.75rem" textAlign="center">
          Photography by Beatriz Costa
        </Text>
      </Box>
    </Box>
  );
};

export default ImagesContent;
