import type { SxProps, Theme } from '@mui/material';
import { Box, Typography } from '@mui/material';

const pageContainerSx: SxProps<Theme> = {
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  bgcolor: 'background.default',
  p: 4,
};

const Home = () => (
  <Box sx={pageContainerSx}>
    <Typography variant="h1" color="primary.dark">
      Home
    </Typography>
    <Typography variant="body1" color="text.secondary">
      Welcome to AgentLabs — intelligent agents built to power your next-generation workflow.
    </Typography>
  </Box>
);

export default Home;
