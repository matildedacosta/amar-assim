'use client';
import { ChakraProvider, extendTheme } from '@chakra-ui/react';

const theme = extendTheme({
  colors: {
    brand: {
      darkBrown: '#403020',
      darkBrownAlpha: '#40302075',
      lightBeige: '#E6E2DC',
      veryDarkBrown: '#311E0B',
      veryDarkBrownAlpha: '#311E0B75',
      creamBg: '#E7E3D9',
    },
  },
  fonts: {
    heading: `var(--font-montserrat), sans-serif`,
    body: `var(--font-montserrat), sans-serif`,
  },
  components: {
    Heading: {
      variants: {
        benguiat: {
          fontFamily: `var(--font-benguiat), serif`,
          fontWeight: '700',
        },
        franklinGothic: {
          fontFamily: `var(--font-franklin-gothic), sans-serif`,
          fontWeight: '400',
        },
      },
    },
    Text: {
      variants: {
        semibold: {
          fontWeight: 600,
        },
      },
    },
  },
  styles: {
    global: {
      body: {
        bg: 'brand.creamBg',
      },
      // Hide scrollbars globally while keeping scroll functionality
      '*::-webkit-scrollbar': {
        display: 'none',
      },
      '*': {
        scrollbarWidth: 'none',
        msOverflowStyle: 'none',
      },
    },
  },
});

export function Providers({ children }: { children: React.ReactNode }) {
  return <ChakraProvider theme={theme}>{children}</ChakraProvider>;
}
