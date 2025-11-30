import { Button, SimpleGrid } from '@chakra-ui/react';

export type MenuButtonId = 'about_matilde' | 'about_song' | 'images' | 'contacts';

interface MenuButton {
  id: MenuButtonId;
  label: string;
}

interface MenuProps {
  selectedButton?: MenuButtonId;
  setSelectedButton?: any;
}

const Menu = ({ selectedButton, setSelectedButton }: MenuProps) => {
  const buttons: MenuButton[] = [
    { id: 'about_matilde', label: 'Sobre a Matilde' },
    { id: 'about_song', label: 'A canção' },
    { id: 'images', label: 'Imagens' },
    { id: 'contacts', label: 'Contactos' },
  ];

  return (
    <SimpleGrid
      id="nav-bar-section"
      data-testid="nav-bar-section"
      columns={{ base: 2, lg: 1 }}
      spacing={2}
      width="100%"
    >
      {buttons.map((button) => {
        return (
          <Button
            key={button.id}
            id={button.id}
            data-testid={`menu-button-${button.id}`}
            onClick={() => setSelectedButton(button.id)}
            color="brand.lightBeige"
            borderRadius="0.5rem"
            padding={{ base: '0.25rem 0.5rem', md: '0.5rem 0.75rem', lg: '0.75rem 1rem' }}
            backgroundColor="brand.veryDarkBrownAlpha"
            _hover={{ backgroundColor: 'brand.veryDarkBrown' }}
            width="100%"
            height={{ base: '1.75rem', md: '2.5rem', lg: '3.5rem' }}
            fontSize={{ base: '0.875rem', md: '1rem', lg: '1.125rem' }}
          >
            {button.label}
          </Button>
        );
      })}
    </SimpleGrid>
  );
};

export default Menu;
