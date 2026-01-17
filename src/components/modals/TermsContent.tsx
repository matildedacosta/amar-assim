import { VStack, Text, Box, UnorderedList, ListItem } from '@chakra-ui/react';
import ScrollShadowBox from '../ScrollShadowBox';

const TermsContent = () => {
  return (
    <ScrollShadowBox overflowY="auto" height="100%">
      <VStack align="start" spacing={{ base: '1rem', md: '1.25rem', lg: '1.5rem' }} width="100%">
        <Box>
          <Text
            fontSize={{ base: '0.875rem', md: '1rem', lg: '1.125rem' }}
            lineHeight="1.6"
            mb="0.75rem"
          >
            Este press kit foi criado para apoiar a divulgação promocional do lançamento de{' '}
            <strong>Amar Assim</strong> (9 de Janeiro de 2026).
          </Text>
        </Box>

        <Box>
          <Text
            fontSize={{ base: '0.875rem', md: '1rem', lg: '1.125rem' }}
            fontWeight="600"
            mb="0.5rem"
          >
            Permissões de Uso
          </Text>
          <UnorderedList
            spacing="0.5rem"
            fontSize={{ base: '0.875rem', md: '1rem', lg: '1.125rem' }}
            lineHeight="1.6"
            pl="1rem"
          >
            <ListItem>
              Curadores de playlists, revistas digitais, rádios e meios de comunicação são
              bem-vindos a usar estes materiais para fins promocionais e editoriais
            </ListItem>
            <ListItem>
              Por favor, faça download e use as fotos e informações biográficas livremente para
              cobertura
            </ListItem>
            <ListItem>Por favor, forneça crédito apropriado ao usar os materiais</ListItem>
            <ListItem>
              Por favor, não publique faixas completas ou materiais antes de 9 de Janeiro de 2026
            </ListItem>
          </UnorderedList>
        </Box>

        <Box>
          <Text
            fontSize={{ base: '0.875rem', md: '1rem', lg: '1.125rem' }}
            fontWeight="600"
            mb="0.5rem"
          >
            Direitos de Autor
          </Text>
          <Text fontSize={{ base: '0.875rem', md: '1rem', lg: '1.125rem' }} lineHeight="1.6">
            © 2026 Matilde Costa. Todos os direitos reservados.
          </Text>
          <Text
            fontSize={{ base: '0.875rem', md: '1rem', lg: '1.125rem' }}
            lineHeight="1.6"
            mt="0.5rem"
          >
            Fotografia por Stories by Beatriz.
          </Text>
        </Box>

        <Box>
          <Text fontSize={{ base: '0.875rem', md: '1rem', lg: '1.125rem' }} lineHeight="1.6">
            Para uso comercial além da cobertura promocional, ou para quaisquer questões, por favor
            contacte:{' '}
            <Text
              as="a"
              href="mailto:matilde.artistmanagement@gmail.com"
              textDecoration="underline"
              _hover={{ color: 'brand.creamBg' }}
            >
              matilde.artistmanagement@gmail.com
            </Text>
          </Text>
        </Box>
      </VStack>
    </ScrollShadowBox>
  );
};

export default TermsContent;
