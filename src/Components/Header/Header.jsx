import React, {useState} from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import IconButton from "@mui/material/IconButton";
import Drawer from "@mui/material/Drawer";
import ListItemText from "@mui/material/ListItemText";
import MenuIcon from "@mui/icons-material/Menu";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {HeroData, images, items} from "./static";
import {styles, settings} from "./styles";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import {FONT_FAMILY} from "../../config/font";
import {PALETTE} from "../../config/color";
import {yellow} from "@mui/material/colors";

const Header = () => {
    const [drawerOpen, setDrawerOpen] = useState(false);

    const handleDrawerToggle = () => {
        setDrawerOpen(!drawerOpen);
    };

    return (
        <>
            <Box sx={styles.SliderOverlay} />
            <Box sx={{...styles.ImageContainer}}>
                <Slider {...settings} style={styles.Slider}>
                    {images.map((img, index) => (
                        <div key={index} style={styles.ImageDivStyles}>
                            <img src={img.src} alt={img.alt} style={styles.ImageStyles} />
                        </div>
                    ))}
                </Slider>
                <AppBar position="absolute" sx={styles.AppBarStyles}>
                    <Toolbar sx={{alignItems: "center", justifyContent: "space-between"}}>
                        <Box sx={{...styles.LogoFlex}}>
                            <img style={{width: "60px"}} src="/logo/karissaLogo.png" alt="karissa-logo" />
                            <Typography sx={{...styles.LogoText}} variant="h6" color="white">
                                Karissa
                            </Typography>
                        </Box>
                        <IconButton
                            color="inherit"
                            aria-label="open drawer"
                            edge="end"
                            onClick={handleDrawerToggle}
                            sx={{display: {xs: "block", sm: "none"}}}
                        >
                            <MenuIcon />
                        </IconButton>
                        <List sx={{display: {xs: "none", sm: "flex"}, textAlign: "center"}}>
                            {items.map((item, index) => (
                                <ListItem key={index}>
                                    <Typography variant="body1" sx={styles.ListItemText}>
                                        {item}
                                    </Typography>
                                </ListItem>
                            ))}
                        </List>
                        <Stack spacing={2} direction={{xs: "none", md: "row"}} sx={{display: {xs: "none", sm: "flex"}}}>
                            <Button variant="outlined" sx={{...styles.HeaderBtn}} color="#fff">
                                Donate
                            </Button>
                            <Button variant="outlined" sx={{...styles.HeaderBtn}} color="#fff">
                                Join us
                            </Button>
                        </Stack>
                    </Toolbar>
                </AppBar>

                <Drawer anchor="right" open={drawerOpen} onClose={handleDrawerToggle}>
                    <List>
                        <ListItem button onClick={handleDrawerToggle}>
                            <ListItemText primary="Item 1" />
                        </ListItem>
                        <ListItem button onClick={handleDrawerToggle}>
                            <ListItemText primary="Item 2" />
                        </ListItem>
                        <ListItem button onClick={handleDrawerToggle}>
                            <ListItemText primary="Item 3" />
                        </ListItem>
                        <ListItem button onClick={handleDrawerToggle}>
                            <ListItemText primary="Item 4" />
                        </ListItem>
                        <Stack spacing={2} direction="row">
                            <Button variant="outlined" sx={{...styles.HeaderBtn}} color="#fff">
                                Donate
                            </Button>
                            <Button variant="outlined" sx={{...styles.HeaderBtn}} color="#fff">
                                Join us
                            </Button>
                        </Stack>
                    </List>
                </Drawer>

                <Box sx={{...styles.OverlayContainer}}>
                    <Stack data-aos="fade-left" sx={styles.HeroSection}>
                        <Typography variant="h6" color="white" sx={styles.HeroSectionTxtOne}>
                            Whispers of Tomorrow
                        </Typography>
                        <Typography
                            variant="h3"
                            color="white"
                            sx={{...styles.HeroSectionTxtTwo, fontFamily: FONT_FAMILY.primary}}
                        >
                            Karissa Youth Foundation
                        </Typography>
                        <Box sx={{pt: "10px"}}>
                            <Button variant="contained" sx={styles.HeroSectionBtn}>
                                Donate
                            </Button>
                        </Box>
                    </Stack>
                    <Box sx={styles.HeroCards}>
                        <Stack
                            data-aos="fade-right"
                            direction={{xs: "column", sm: "row"}}
                            spacing={{xs: 2, sm: 2}}
                            sx={{display: {xs: "none", md: "flex"}}}
                        >
                            {HeroData.map((hero, index) => (
                                <Stack
                                    key={index}
                                    direction="row"
                                    sx={{
                                        ...styles.Cards,
                                        gap: {xs: 2, sm: 3},
                                        flexDirection: {xs: "column", sm: "row"},
                                    }}
                                >
                                    <img
                                        style={{
                                            ...styles.HeroCardImg,
                                        }}
                                        src={hero.img}
                                        alt="Hero Image"
                                    />
                                    <Stack sx={{pt: {xs: "10px", sm: "15px"}}}>
                                        <Typography
                                            sx={{
                                                fontFamily: FONT_FAMILY.secondary,
                                                textTransform: "capitalize",
                                                letterSpacing: "0.8px",
                                                fontWeight: "500",
                                                fontSize: {xs: "12px", md: "14px"},
                                            }}
                                            color="white"
                                        >
                                            {hero.herotxt}
                                        </Typography>
                                        <Box>
                                            <Button
                                                sx={{
                                                    fontFamily: FONT_FAMILY.secondary,
                                                    color: "yellow",
                                                    textTransform: "capitalize",
                                                    fontSize: {xs: "9px", md: "9px"},
                                                }}
                                            >
                                                View More
                                            </Button>
                                        </Box>
                                    </Stack>
                                </Stack>
                            ))}
                        </Stack>
                    </Box>
                </Box>
            </Box>
        </>
    );
};

export default Header;
