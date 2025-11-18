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
    <section
      id="nav-bar-section"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        height: '100%',
        justifyContent: 'space-between',
        width: '330px',
      }}
    >
      {buttons.map((button) => {
        return (
          <button
            key={button.id}
            id={button.id}
            onClick={() => setSelectedButton(button.id)}
            style={{
              backgroundColor: '#e7d0b5',
              borderRadius: '0.5rem',
              padding: '0.5rem 0.75rem',
            }}
          >
            {button.label}
          </button>
        );
      })}
    </section>
  );
};

export default Menu;
