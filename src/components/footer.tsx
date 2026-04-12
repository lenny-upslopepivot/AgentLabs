

import { Box, Typography } from '@mui/material';
import { GitHub, LinkedIn } from '@mui/icons-material';
import {title} from "../constants.ts";

export default function Footer() {
    return (
        <Box
            sx={{
                backgroundColor: '#111',
                color: '#fff',
                padding: '40px 20px',
                display: 'flex',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
            }}
        >
            {/* Brand */}
            <div>
                <h2 style={{ fontFamily: 'Arial', marginBottom: '10px' }}>
                    AgentLabs {title}
                </h2>
                <p style={{ fontSize: '12px', opacity: 0.7 }}>
                    We build scalable things fast.
                </p>
            </div>

            {/* Navigation */}
            <div>
                <h4>Navigation</h4>
                <p onClick={() => (window.location.href = '/')} style={{ cursor: 'pointer' }}>
                    Home
                </p>
                <p onClick={() => (window.location.href = '/about')}>
                    About
                </p>
                <p onClick={() => (window.location.href = '/our-work')}>
                    Our Work
                </p>
                <p onClick={() => (window.location.href = '/contact')}>
                    Contact
                </p>
            </div>

            {/* Resources */}
            <div>
                <h4>Resources</h4>
                <p>Blog</p>
                <p>Docs</p>
                <p>Privacy</p>
                <p>Terms</p>
            </div>

            {/* Social */}
            <div>
                <h4>Social</h4>
                <GitHub
                    onClick={() => window.open('https://github.com')}
                    style={{ cursor: 'pointer', marginRight: 10 }}
                />
                <LinkedIn
                    onClick={() => window.open('https://linkedin.com')}
                    style={{ cursor: 'pointer' }}
                />
            </div>

            {/* Footer bottom */}
            <div style={{ width: '100%', marginTop: 30, borderTop: '1px solid gray' }}>
                <p style={{ fontSize: 10 }}>
                    © 2024 AgentLabs - All rights reserved
                </p>
            </div>
        </Box>
    );
}
