import { createTheme } from '@mui/material/styles';
import type { Shadows } from '@mui/material/styles';

const agentlabsShadows: Shadows = [
  'none',
  'none',
  'none',
  '0 4px 16px rgba(10,22,40,0.10)',
  '0 8px 32px rgba(10,22,40,0.14)',
  '0 12px 40px rgba(10,22,40,0.18)',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
];

export const agentlabsTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main:         '#1565C0',
      light:        '#1E88E5',
      dark:         '#0A1628',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main:         '#0A1628',
      light:        '#1C2E4A',
      dark:         '#06101C',
      contrastText: '#FFFFFF',
    },
    error:   { main: '#EF5350' },
    warning: { main: '#FFA726' },
    success: { main: '#26A69A' },
    info:    { main: '#42A5F5' },
    background: {
      default: '#F4F6F9',
      paper:   '#FFFFFF',
    },
    text: {
      primary:   '#0A1628',
      secondary: '#546E7A',
      disabled:  '#9EAAB8',
    },
    divider: '#E3E8F0',
  },

  typography: {
    fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
    h1: { fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: '2.25rem',  lineHeight: 1.2 },
    h2: { fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: '1.75rem',  lineHeight: 1.25 },
    h3: { fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: '1.375rem', lineHeight: 1.3 },
    h4: { fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: '1.125rem', lineHeight: 1.4 },
    h5: { fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: '1rem',     lineHeight: 1.4 },
    h6: { fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: '0.875rem', lineHeight: 1.4 },
    subtitle1: { fontWeight: 500, fontSize: '1rem',      lineHeight: 1.5 },
    subtitle2: { fontWeight: 500, fontSize: '0.875rem',  lineHeight: 1.5 },
    body1:     { fontWeight: 400, fontSize: '0.9375rem', lineHeight: 1.6 },
    body2:     { fontWeight: 400, fontSize: '0.8125rem', lineHeight: 1.6 },
    button:    { fontWeight: 500, fontSize: '0.8125rem', textTransform: 'none', letterSpacing: '0.02em' },
    caption:   { fontWeight: 500, fontSize: '0.75rem',   lineHeight: 1.5 },
    overline:  { fontWeight: 500, fontSize: '0.6875rem', letterSpacing: '0.08em', textTransform: 'uppercase' },
  },

  shape: { borderRadius: 8 },

  shadows: agentlabsShadows,

  components: {
    MuiCssBaseline: {
      styleOverrides: `
        * { box-sizing: border-box; }
        body { background-color: #F4F6F9; }
      `,
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 500,
          textTransform: 'none',
          '&.MuiButton-containedPrimary': {
            '&:hover': { backgroundColor: '#1E88E5' },
          },
          '&.MuiButton-outlinedPrimary': {
            borderWidth: '1.5px',
            '&:hover': { borderWidth: '1.5px' },
          },
        },
        sizeLarge:  { padding: '10px 24px', fontSize: '0.9375rem' },
        sizeMedium: { padding: '8px 20px' },
        sizeSmall:  { padding: '5px 14px', fontSize: '0.8125rem' },
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: { root: { border: '1px solid #E3E8F0', borderRadius: 12 } },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root:    { border: '1px solid #E3E8F0' },
        rounded: { borderRadius: 12 },
      },
    },
    MuiTextField: {
      defaultProps: { variant: 'outlined', size: 'small' },
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: '#1565C0',
              borderWidth: '1.5px',
            },
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root:         { fontWeight: 500, borderRadius: 100 },
        colorPrimary: { backgroundColor: '#E3EEFF', color: '#1565C0' },
      },
    },
    MuiAppBar: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        colorPrimary: {
          backgroundColor: '#0A1628',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: { backgroundColor: '#0A1628', color: '#FFFFFF', border: 'none' },
      },
    },
    MuiAlert: {
      styleOverrides: { root: { borderRadius: 8 } },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: { backgroundColor: '#0A1628', fontSize: '0.75rem', borderRadius: 6 },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          '& .MuiTableCell-head': {
            backgroundColor: '#F4F6F9',
            fontWeight: 600,
            fontSize: '0.75rem',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            color: '#546E7A',
          },
        },
      },
    },
  },
});
