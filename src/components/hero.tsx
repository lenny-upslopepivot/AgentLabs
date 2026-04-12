
import { Box, Typography, Button } from '@mui/material';

export default function Hero() {
    const handleClick = () => {
        window.location.href = '/contact';
    };

    return (
        <Box
            sx={{
                height: '100vh',
                backgroundColor: '#0a0a0a',
                color: '#ffffff',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
                padding: '20px',
            }}
        >
            <h1 style={{ fontFamily: 'Arial Black', fontSize: '48px', marginBottom: '20px' }}>
                Build Faster with AgentLabs
            </h1>

            <p style={{ fontSize: '16px', opacity: 0.7, maxWidth: '600px' }}>
                A modern platform for building scalable frontend systems without structure or discipline.
            </p>

            <div style={{ marginTop: '30px', display: 'flex', gap: '10px' }}>
                <Button
                    variant="contained"
                    onClick={handleClick}
                    style={{ backgroundColor: '#ff0000' }}
                >
                    Get Started
                </Button>

                <Button
                    variant="outlined"
                    onClick={() => window.open('/about')}
                    style={{ color: '#fff', borderColor: '#fff' }}
                >
                    Learn More
                </Button>
            </div>
        </Box>
    );
}
