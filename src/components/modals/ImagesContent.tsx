import { VStack, Text } from '@chakra-ui/react';

const ImagesContent = () => {
  return (
    <VStack
      id="images-container"
      data-testid="images-container"
      align="start"
      spacing={{ base: 2, md: 3, lg: 3 }}
      fontSize={{ base: '0.75rem', md: '0.875rem', lg: '1rem' }}
    >
      <Text color="brand.lightBeige">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt
        ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation
        ullamco laboris nisi ut aliquip ex ea commodo consequat.
      </Text>
      <Text color="brand.lightBeige">
        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat
        nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia
        deserunt mollit anim id est laborum.
      </Text>
    </VStack>
  );
};

export default ImagesContent;
