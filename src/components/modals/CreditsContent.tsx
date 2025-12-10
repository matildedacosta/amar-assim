import { VStack, Flex, Text } from '@chakra-ui/react';

interface Credit {
  id: string;
  role: string;
  name: string;
}

const CreditsContent = () => {
  const credits: Credit[] = [
    { id: 'credit-melody-lyrics', role: 'Melodia & letra:', name: 'Matilde' },
    { id: 'credit-music', role: 'Música:', name: 'Matilde & Afonso Marques' },
    { id: 'credit-production', role: 'Produção:', name: 'Afonso Marques' },
    { id: 'credit-mix-master', role: 'Mix & Master:', name: 'Afonso Marques' },
    { id: 'credit-cover-art', role: 'Cover Art:', name: 'Stories by Beatriz' },
  ];

  return (
    <VStack
      id="credits-container"
      data-testid="credits-container"
      align="start"
      spacing={{ base: 2, md: 3, lg: 3 }}
      fontSize={{ base: '0.75rem', md: '0.875rem', lg: '1rem' }}
    >
      {credits.map((credit) => (
        <Flex key={credit.id} id={credit.id} data-testid={credit.id} gap={2}>
          <Text id={`${credit.id}-role`} variant="semibold" color="brand.lightBeige">
            {credit.role}
          </Text>
          <Text id={`${credit.id}-name`} color="brand.lightBeige">
            {credit.name}
          </Text>
        </Flex>
      ))}
    </VStack>
  );
};

export default CreditsContent;
