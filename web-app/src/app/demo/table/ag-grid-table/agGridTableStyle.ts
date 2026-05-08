import { themeAlpine } from 'ag-grid-community';

export function createAgGridTheme(isDarkMode: string) {
  return themeAlpine.withParams({
    accentColor: 'var(--bs-gray-200)',
    backgroundColor: isDarkMode === 'dark' ? '#2a3139' : '#fff',
    borderColor: 'var(--bs-border-color)',
    browserColorScheme: isDarkMode === 'dark' ? 'dark' : 'light',
    wrapperBorder: false,
    chromeBackgroundColor: {
      ref: 'foregroundColor',
      mix: 0.07,
      onto: 'backgroundColor'
    },
    fontFamily: {
      googleFont: 'Poppins, sans-serif'
    },
    headerFontFamily: {
      googleFont: 'Poppins, sans-serif '
    },
    foregroundColor: 'var(--bs-table-color)',
    rowHoverColor: 'var(--bs-table-color)',
    iconButtonHoverColor: 'var(--bs-table-color)',
    headerBackgroundColor: isDarkMode === 'dark' ? 'transparent' : '#f6f7fb80',
    menuBackgroundColor: isDarkMode === 'dark' ? '#2a3139' : '#fff',
    headerRowBorder: true,
    rowBorder: true,
    headerFontSize: 11,
    headerTextColor: 'var(--bs-table-color)',
    spacing: '8px',
    dataFontSize: 11
  });
}
