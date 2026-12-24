import { useState } from 'react';
//=== Material UI
import { Container, Stack, Grid, Box, Typography, Card, CardMedia, CardActionArea, Chip, Tooltip, useTheme } from '@mui/material';
import { styled } from '@mui/material/styles';
//== Components
import ImageDisplaySection from '../Components/ImageDisplaySection'
// === Constants
import {CROCHET_SAMPLES} from '../Constants';

const COLOR_SWATCHES = {
    Purple: '#7B1FA2',
    'Lime Green': '#8BC34A',
    Green: '#2E7D32',
    Maroon: '#800000',
    Black: '#212121',
    White: '#FFFFFF',
    'Forest Green': '#1B5E20',
    'Deep Blue': '#1A3A6B',
    Yellow: '#FBC02D',
    'Light Blue': '#90CAF9',
    Plum: '#8E4585',
    'Multi-Purple': 'linear-gradient(135deg, #7B1FA2 50%, #CE93D8 50%)',
    'Multi-Blue': 'linear-gradient(135deg, #1565C0 50%, #90CAF9 50%)',
};

const CrochetSelectScreen = () => {
    const theme = useTheme();

    const getSwatchBackground = (color) => COLOR_SWATCHES[color] ?? theme.palette.grey[400];

    const getSwatchTextColor = (color) => {
        const swatch = COLOR_SWATCHES[color];

        if (!swatch) {
            return theme.palette.getContrastText(theme.palette.grey[400]);
        }

        if (swatch.startsWith('linear-gradient')) {
            return color === 'Multi-Blue' ? '#0D2B45' : '#FFFFFF';
        }

        return theme.palette.getContrastText(swatch);
    };

    //=== State Variables
    const [selectedImage, setSelectedImage] = useState(() => {
        const randomIndex = Math.floor(Math.random() * CROCHET_SAMPLES.length);
        return CROCHET_SAMPLES[randomIndex];
    });
    const [showAltImage, setShowAltImage] = useState(false);

    //==== Handler Functions
    const handleImageSelect = (image) => {
        setSelectedImage(image);
        setShowAltImage(false);
    };
    const handleDisplayImageToggle = () => {
        if (selectedImage && selectedImage.srcAlt) {
            setShowAltImage(prev => !prev);
    }};
    const handleDotClick = (isAlt) => {
        setShowAltImage(isAlt);
    };

    // Styled CardMedia component for custom height/width
    const StyledCardMedia = styled(CardMedia)({
        height: 150,
        width: 115,
        objectFit: 'cover',
        
        // Modifying height/width based on desktop
        [theme.breakpoints.up('md')]: {
            height: 180,
            width: 150,
        },
    });

    // Displays only src image when alt src isn't included in the data
    const curDisplayImageSrc = showAltImage && selectedImage.srcAlt
        ? selectedImage.srcAlt
        : selectedImage.src;

    return (
        <Container
            maxWidth="lg"
            sx={{
            mt: { xs: 2, md: 3 },
            mb: 4,
        }}>
            <Stack direction="column" spacing={{ xs: 3, md: 4 }}>
            {/* The Textbox Section */}
                {/* The Section displaying the selected crochet item */}
                <ImageDisplaySection
                    selectedImage={selectedImage}
                    showAltImage={showAltImage}
                    currentDisplayImageSrc={curDisplayImageSrc}
                    handleDotClick={handleDotClick}
                    handleDisplayImageToggle={handleDisplayImageToggle}/>
                
                {/* The Crochet item detail Section */}
                <Box
                    sx={{
                        border: `1px solid ${theme.palette.divider}`,
                        borderRadius: theme.shape.borderRadius,
                        p: { xs: 2, md: 2.8 },
                        backgroundColor: theme.palette.background.paper,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'flex-start',
                        alignItems: 'center',
                    }}>
                    <Typography variant="h5" component="h2" gutterBottom>
                        {selectedImage.alt}
                    </Typography>
                    <Typography variant="body1" color="text.primary">
                        {selectedImage.description}
                    </Typography>
                    {selectedImage.colors?.length > 0 && (
                        <Box sx={{ mt: 2, width: '100%' }}>
                            <Typography
                                variant="subtitle2"
                                color="text.secondary"
                                align="center"
                                gutterBottom
                            >
                                Color options
                            </Typography>
                            <Stack
                                direction="row"
                                useFlexGap
                                flexWrap="wrap"
                                spacing={1}
                                justifyContent="center"
                            >
                                {selectedImage.colors.map((color) => (
                                    <Chip
                                        key={color}
                                        label={color}
                                        size="small"
                                        sx={{
                                            background: getSwatchBackground(color),
                                            color: getSwatchTextColor(color),
                                            border: 1,
                                            borderColor: 'divider',
                                            fontWeight: 600,
                                        }}
                                    />
                                ))}
                            </Stack>
                        </Box>
                    )}
                </Box>

                {/* The Pattern Preview Section */}
                <Grid sx={{ mt: { xs: 2, md: 4 } }}>
                    <Typography variant="h6" component="h3" gutterBottom sx={{ mb: 2 }}>
                        Previous Crochet Pieces:
                    </Typography>
                    <Grid
                        container
                        spacing={{ xs: 1.5, sm: 2, md: 3 }}
                        sx={{ justifyContent: 'center' }}
                    >
                    {CROCHET_SAMPLES.map((image) => (
                        <Grid key={image.id} size={{ xs: 6, md: 4 }}>
                            <Card 
                                sx={{
                                    width: { xs: 115, md: 150 },
                                    mx: 'auto',
                                    border: image.id === selectedImage.id
                                    ? `2px solid ${theme.palette.primary.main}`
                                    : `1px solid ${theme.palette.divider}`,
                                    boxShadow: image.id === selectedImage.id ? theme.shadows[6] : theme.shadows[1],
                                    cursor: 'pointer',
                                    transition: 'box-shadow 0.3s ease-in-out, border-color 0.3s ease-in-out',
                                    '&:hover': {
                                    boxShadow: theme.shadows[4],
                                    }
                                }}>
                                <CardActionArea onClick={() => handleImageSelect(image)}>
                                    <StyledCardMedia
                                        component="img"
                                        image={image.srcCover}
                                        alt={image.alt}
                                    />
                                    <Box sx={{ p: 1 }}>
                                        <Typography variant="subtitle2" component="div" noWrap>
                                            {image.alt}
                                        </Typography>
                                        {image.colors?.length > 0 && (
                                            <Stack
                                                direction="row"
                                                spacing={0.5}
                                                useFlexGap
                                                flexWrap="wrap"
                                                sx={{ mt: 0.75 }}
                                            >
                                                {image.colors.map((color) => (
                                                    <Tooltip key={color} title={color} arrow>
                                                        <Box
                                                            role="img"
                                                            aria-label={color}
                                                            sx={{
                                                                width: 10,
                                                                height: 10,
                                                                borderRadius: '50%',
                                                                background: getSwatchBackground(color),
                                                                border: 1,
                                                                borderColor: 'divider',
                                                                flexShrink: 0,
                                                            }}
                                                        />
                                                    </Tooltip>
                                                ))}
                                            </Stack>
                                        )}
                                    </Box>
                                </CardActionArea>
                            </Card>
                        </Grid>
                    ))}
                    </Grid>
                </Grid>
            </Stack>
        </Container>
    );
};

export default CrochetSelectScreen;