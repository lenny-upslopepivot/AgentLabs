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

const OurWork = () => (
  <Box sx={pageContainerSx}>
    <Typography variant="h1" color="primary.dark">
      Our Work
    </Typography>
    <Typography variant="body1" color="text.secondary">
      We partner with ambitious teams to design and ship autonomous agent systems that deliver measurable outcomes.
    </Typography>
  </Box>
);

export default OurWork;
