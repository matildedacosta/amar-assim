'use client';

import { Box, HStack, Text, Link } from '@chakra-ui/react';
import { useState } from 'react';
import AppModal from './AppModal';
import TermsContent from './modals/TermsContent';

const Footer = () => {
  const [isTermsOpen, setIsTermsOpen] = useState(false);

  return (
    <>
      <Box
        as="footer"
        position="fixed"
        bottom="0"
        left="0"
        right="0"
        width="100%"
        bg="brand.creamBg"
        borderTop="1px solid"
        borderColor="brand.darkBrown"
        py={{ base: '0.5rem', md: '0.75rem' }}
        px={{ base: '1rem', md: '2rem' }}
        zIndex="1000"
      >
        <HStack
          justify="space-between"
          align="center"
          flexDirection={{ base: 'column', md: 'row' }}
          gap={{ base: '0.25rem', md: '1rem' }}
        >
          <Text
            fontSize={{ base: '0.625rem', md: '0.75rem' }}
            color="brand.darkBrown"
            textAlign={{ base: 'center', md: 'left' }}
          >
            © 2026 Matilde Costa. Todos os direitos reservados. Fotografia por
            Stories by Beatriz
          </Text>
          <Link
            fontSize={{ base: '0.625rem', md: '0.75rem' }}
            color="brand.darkBrown"
            textDecoration="underline"
            cursor="pointer"
            onClick={() => setIsTermsOpen(true)}
            _hover={{ color: 'brand.veryDarkBrown' }}
          >
            Termos de Uso
          </Link>
        </HStack>
      </Box>

      <AppModal
        isOpen={isTermsOpen}
        onClose={() => setIsTermsOpen(false)}
        title="Termos de Uso"
      >
        <TermsContent />
      </AppModal>
    </>
  );
};

export default Footer;
