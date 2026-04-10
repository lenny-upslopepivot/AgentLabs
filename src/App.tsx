import { Box, Typography } from '@mui/material';
import { rootContainerSx } from '@/app-helpers';

export const App = () => {
  return (
    <Box sx={rootContainerSx}>
      <Typography variant="h1" color="primary.dark">
        AgentLabs
      </Typography>
    </Box>
  );
};
