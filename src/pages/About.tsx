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

const About = () => (
  <Box sx={pageContainerSx}>
    <Typography variant="h1" color="primary.dark">
      About
    </Typography>
    <Typography variant="body1" color="text.secondary">
      AgentLabs is a team of engineers and strategists building the infrastructure layer for AI-powered products.
    </Typography>
  </Box>
);

export default About;
