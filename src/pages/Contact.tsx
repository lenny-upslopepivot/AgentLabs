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

const Contact = () => (
  <Box sx={pageContainerSx}>
    <Typography variant="h1" color="primary.dark">
      Contact
    </Typography>
    <Typography variant="body1" color="text.secondary">
      Have a project in mind? We'd love to hear from you — reach out and let's start a conversation.
    </Typography>
  </Box>
);

export default Contact;
