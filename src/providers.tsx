import type { ReactNode } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { agentlabsTheme } from '@/theme/agentlabs.theme';

interface ProvidersProps {
  children: ReactNode;
}

export const Providers = ({ children }: ProvidersProps) => (
  <ThemeProvider theme={agentlabsTheme}>
    <CssBaseline />
    {children}
  </ThemeProvider>
);
