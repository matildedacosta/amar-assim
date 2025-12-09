export type MenuButtonId = 'about_matilde' | 'about_song' | 'credits' | 'images' | 'contacts';

export interface MenuItemConfig {
  id: MenuButtonId;
  label: string;
}

export const MENU_ITEMS: MenuItemConfig[] = [
  { id: 'about_matilde', label: 'Sobre a Matilde' },
  { id: 'about_song', label: 'A canção' },
  { id: 'credits', label: 'Créditos' },
  { id: 'images', label: 'Imagens' },
  { id: 'contacts', label: 'Contactos' },
];
