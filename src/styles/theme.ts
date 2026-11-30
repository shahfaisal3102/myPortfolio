import {createTheme, type MantineColorsTuple} from '@mantine/core';

const brandGold: MantineColorsTuple = [
  '#fdf7e7',
  '#f6ebd0',
  '#ebd69e',
  '#e5b94c',
  '#d7a52f',
  '#cf9a1e',
  '#b88513',
  '#9e700b',
  '#7e5807',
  '#5e4004',
];

export const mantineTheme = createTheme({
  primaryColor: 'gold',
  colors: {
    gold: brandGold,
  },
  fontFamily:
    "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  fontFamilyMonospace:
    "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace",
  headings: {
    fontFamily:
      "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    fontWeight: '600',
  },
  defaultRadius: 'sm',
  cursorType: 'pointer',
});
