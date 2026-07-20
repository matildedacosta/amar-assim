import { VStack, HStack, Text } from '@chakra-ui/react';

const ContactsContent = () => {
  return (
    <VStack
      id="contacts-info-container"
      data-testid="contacts-info-container"
      align="start"
      spacing={{ base: 2, md: 3, lg: 3 }}
      fontSize={{ base: '0.75rem', md: '0.875rem', lg: '1rem' }}
    >
      <HStack spacing={2} id="email-contact" data-testid="email-contact">
        <Text variant="semibold" color="brand.lightBeige">
          email:
        </Text>
        <Text color="brand.lightBeige">matilde.artistmanagement@gmail.com</Text>
      </HStack>
    </VStack>
  );
};

export default ContactsContent;
