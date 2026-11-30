// Style A "Midnight lime" design tokens (from the approved prototype).
export type Palette = {
  bg: string; card: string; fg: string; mut: string;
  acc: string; on: string; icon: string; line: string;
};

export const dark: Palette = {
  bg: '#0E0F12', card: '#1A1C21', fg: '#F4F4F2', mut: '#8C8F98',
  acc: '#C6F24E', on: '#0E0F12', icon: '#C6F24E', line: '#2A2D34',
};

export const light: Palette = {
  bg: '#F6F7F2', card: '#FFFFFF', fg: '#12130F', mut: '#6B6F62',
  acc: '#C6F24E', on: '#12130F', icon: '#4F6B0A', line: '#E1E4D8',
};

export const radius = { card: 18, button: 14, chip: 999 };
export const space = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };
