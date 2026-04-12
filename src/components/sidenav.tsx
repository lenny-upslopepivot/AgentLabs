import { Box, Container, Grid, Typography, Link, IconButton, Stack } from '@mui/material';
import { GitHub, LinkedIn, Twitter } from '@mui/icons-material';
// import { Link as RouterLink } from 'react-router-dom';

export default function footer() {
    const year = new Date().getFullYear();

    return (
        <Box
            component="footer"
            sx={{
                bgcolor: 'primary.main',
                color: 'primary.contrastText',
                mt: 'auto',
                py: 6,
                fontFamily: 'Inter, sans-serif',
            }}
        >
            <Container maxWidth="lg">
                <Grid container spacing={4}>

                    {/* Brand */}
                    <Grid size={{ xs: 12, md: 4 }}>
                        <Typography
                            variant="h6"
                            gutterBottom
                            sx={{
                                fontFamily: 'Poppins, sans-serif',
                                fontWeight: 600,
                                letterSpacing: '0.5px',
                            }}
                        >
                            AgentLabs
                        </Typography>

                        <Typography
                            variant="body2"
                            sx={{
                                fontFamily: 'Inter, sans-serif',
                                opacity: 0.85,
                                lineHeight: 1.6,
                            }}
                        >
                            Building modern AI-powered applications with scalable architecture.
                        </Typography>
                    </Grid>

                    {/* Navigation */}
                    <Grid size={{ xs: 12, sm: 6, md: 2 }}>
                        <Typography
                            variant="subtitle1"
                            gutterBottom
                            sx={{
                                fontFamily: 'Poppins, sans-serif',
                                fontWeight: 600,
                            }}
                        >
                            Navigation
                        </Typography>

                        <Stack spacing={1}>
                            {[
                                { label: 'Home', to: '/' },
                                { label: 'About', to: '/about' },
                                { label: 'Our Work', to: '/our-work' },
                                { label: 'Contact', to: '/contact' },
                            ].map((link) => (
                                <Link
                                    key={link.label}
                                    component={RouterLink}
                                    to={link.to}
                                    underline="none"
                                    sx={{
                                        fontFamily: 'Inter, sans-serif',
                                        color: 'primary.contrastText',
                                        opacity: 0.85,
                                        transition: 'all 0.2s ease',
                                        '&:hover': {
                                            opacity: 1,
                                            textDecoration: 'underline',
                                        },
                                    }}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </Stack>
                    </Grid>

                    {/* Resources */}
                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Typography
                            variant="subtitle1"
                            gutterBottom
                            sx={{
                                fontFamily: 'Poppins, sans-serif',
                                fontWeight: 600,
                            }}
                        >
                            Resources
                        </Typography>

                        <Stack spacing={1}>
                            {['Blog', 'Documentation', 'Privacy Policy', 'Terms of Service'].map((item) => (
                                <Link
                                    key={item}
                                    href="#"
                                    underline="none"
                                    sx={{
                                        fontFamily: 'Inter, sans-serif',
                                        color: 'primary.contrastText',
                                        opacity: 0.85,
                                        transition: 'all 0.2s ease',
                                        '&:hover': {
                                            opacity: 1,
                                            textDecoration: 'underline',
                                        },
                                    }}
                                >
                                    {item}
                                </Link>
                            ))}
                        </Stack>
                    </Grid>

                    {/* Social */}
                    <Grid size={{ xs: 12, md: 3 }}>
                        <Typography
                            variant="subtitle1"
                            gutterBottom
                            sx={{
                                fontFamily: 'Poppins, sans-serif',
                                fontWeight: 600,
                            }}
                        >
                            Connect
                        </Typography>

                        <Stack direction="row" spacing={1}>
                            {[GitHub, LinkedIn, Twitter].map((Icon, index) => (
                                <IconButton
                                    key={index}
                                    href="#"
                                    aria-label="social link"
                                    sx={{
                                        color: 'primary.contrastText',
                                        transition: 'all 0.2s ease',
                                        '&:hover': {
                                            bgcolor: 'rgba(255,255,255,0.1)',
                                            transform: 'translateY(-2px)',
                                        },
                                    }}
                                >
                                    <Icon />
                                </IconButton>
                            ))}
                        </Stack>
                    </Grid>

                </Grid>

                {/* Bottom Bar */}
                <Box
                    sx={{
                        mt: 5,
                        pt: 3,
                        borderTop: '1px solid rgba(255,255,255,0.2)',
                        textAlign: 'center',
                    }}
                >
                    <Typography
                        variant="body2"
                        sx={{
                            fontFamily: 'Inter, sans-serif',
                            opacity: 0.7,
                            letterSpacing: '0.3px',
                        }}
                    >
                        © {year} AgentLabs. All rights reserved.
                    </Typography>
                </Box>
            </Container>
        </Box>
    );
}
