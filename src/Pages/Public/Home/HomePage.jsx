import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import {FONT_FAMILY} from "../../../config/font";
import Cards from "../../../Components/Home/Cards";
import {styles} from "./styles";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import TextField from "@mui/material/TextField";
import {grey} from "@mui/material/colors";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import TwitterIcon from "@mui/icons-material/Twitter";
import FacebookOutlinedIcon from "@mui/icons-material/FacebookOutlined";
import {CardsData, EventsData, imageData, MarqueData, sliderSettings, TeamsData} from "./static";
import NewsSlider from "../../../Components/Home/NewsSlider";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Marquee from "react-fast-marquee";
import TeamsCard from "../../../Components/Home/TeamCards";

function HomePage() {
    return (
        <>
            <Box sx={{px: {xs: "1rem", md: "2rem"}, py: {xs: "1rem", md: "3rem"}}}>
                <Stack
                    direction={{xs: "column", md: "row"}}
                    sx={{justifyContent: {md: "center"}, alignItems: {xs: "center", md: "center"}, gap: {xs: 2, md: 0}}}
                >
                    <Box sx={{textAlign: "center"}}>
                        <Typography
                            variant="h6"
                            sx={{fontFamily: FONT_FAMILY.secondary, fontWeight: "700"}}
                            color="initial"
                        >
                            Main Areas of Focus
                        </Typography>
                        <Typography variant="body2" sx={{fontFamily: FONT_FAMILY.secondary, color: "grey"}}>
                            Non-profit organization empowering youth potential.
                        </Typography>
                    </Box>
                </Stack>
            </Box>
            <Cards cardsData={CardsData} />
            <Stack sx={{position: "relative"}}>
                <Box sx={styles.Subscription} />
                <img style={{...styles.RegistImg}} src="/images/students4.jpg" alt="student" />
                <Box>
                    <Stack
                        direction={{xs: "column", md: "row"}}
                        sx={{
                            ...styles.WrapSubs,
                        }}
                    >
                        <Box
                            data-aos="fade-right"
                            sx={{
                                width: "100%",
                                mx: "3rem",
                            }}
                        >
                            <Typography
                                variant="h6"
                                sx={{textTransform: "capitalize", fontWeight: "400", fontFamily: FONT_FAMILY.tertiary}}
                                color="#fff"
                            >
                                Join Karissa as we make the leaders today
                            </Typography>
                            <Typography
                                sx={{
                                    fontSize: {xs: "1.5rem", md: "3.125rem"},
                                    textTransform: "capitalize",
                                    fontWeight: "600",
                                    fontFamily: FONT_FAMILY.secondary,
                                }}
                                color="#fff"
                            >
                                Karissa youth foundation
                            </Typography>
                            <Stack direction="row" spacing={4} sx={{alignItems: "center", py: {md: "10px", xs: 0}}}>
                                <Box
                                    sx={{
                                        ...styles.SocialIcons,
                                    }}
                                >
                                    <FacebookOutlinedIcon sx={{fontSize: {xs: "20px", md: "35px"}, color: "#fff"}} />
                                </Box>
                                <Box
                                    sx={{
                                        ...styles.SocialIcons,
                                    }}
                                >
                                    <TwitterIcon sx={{...styles.SocialIconStyle}} />
                                </Box>
                                <Box
                                    sx={{
                                        ...styles.SocialIcons,
                                    }}
                                >
                                    <InstagramIcon sx={{...styles.SocialIconStyle}} />
                                </Box>
                                <Box
                                    sx={{
                                        ...styles.SocialIcons,
                                    }}
                                >
                                    <LinkedInIcon sx={{...styles.SocialIconStyle}} />
                                </Box>
                            </Stack>
                        </Box>

                        <Box
                            data-aos="flip-down"
                            sx={{
                                display: "flex",
                                justifyContent: "start",
                                width: "100%",
                                mx: "2rem",
                            }}
                        >
                            <Box component="form" sx={styles.FormContainer}>
                                <Box sx={{pb: "1rem"}}>
                                    <Typography
                                        variant="body2"
                                        sx={{
                                            color: grey[600],
                                            textTransform: "uppercase",
                                            fontWeight: "600",
                                            fontFamily: FONT_FAMILY.secondary,
                                        }}
                                    >
                                        Become part of Karissa
                                    </Typography>
                                </Box>
                                <TextField label="Name" variant="outlined" fullWidth sx={styles.CustomTextField} />
                                <TextField label="Email" variant="outlined" fullWidth sx={styles.CustomTextField} />
                                <TextField
                                    label="Phone Number"
                                    variant="outlined"
                                    fullWidth
                                    sx={styles.CustomTextField}
                                />
                                <Button
                                    sx={{
                                        ...styles.SubsBtn,
                                    }}
                                >
                                    Join Now
                                </Button>
                            </Box>
                        </Box>
                    </Stack>
                </Box>
            </Stack>
            <Container sx={{py: "2rem"}}>
                <Stack direction={{xs: "column", md: "row"}} sx={{...styles.EventSubWrap}}>
                    <Box>
                        <Typography variant="h5" sx={{...styles.EventTxt}} color="initial">
                            Events
                        </Typography>
                        <Typography variant="body1" sx={{...styles.EventSubTxt}} color="initial">
                            Our Future activities take a look at where we are going
                        </Typography>
                    </Box>
                    <Box>
                        <Button sx={{...styles.EventBtn}}>View all</Button>
                    </Box>
                </Stack>
                {EventsData.map((e, index) => (
                    <Stack
                        data-aos="zoom-in"
                        key={index}
                        direction={{xs: "column", md: "row"}}
                        sx={{py: "3rem", alignItems: "center", justifyContent: "space-between"}}
                        spacing={3}
                    >
                        <Box sx={{display: "flex", flexDirection: "column", alignItems: "center"}}>
                            <Typography variant="h2" color="gold">
                                {e.day}
                            </Typography>
                            <Typography variant="body1" color="grey">
                                {e.month}
                            </Typography>
                        </Box>
                        <Box>
                            <Typography variant="h6" sx={{...styles.EventSubTxtTwo}}>
                                {e.label}
                            </Typography>
                            <Stack direction="row" spacing={2} sx={{pt: "1rem"}}>
                                <Stack direction="row" sx={{color: "grey"}} spacing={2}>
                                    {e.icon}
                                    {e.iconTxt}
                                </Stack>
                                <Stack direction="row" sx={{color: "grey"}} spacing={2}>
                                    {e.locationIcon} {e.address}
                                </Stack>
                            </Stack>
                            <Typography variant="body1" color="grey" sx={{pt: "1rem", ...styles.EventDesc}}>
                                {e.Description}
                            </Typography>
                        </Box>
                        <Box>
                            <img style={{...styles.EventsImg}} src={e.src} alt="events-img" />
                        </Box>
                    </Stack>
                ))}
            </Container>
            <Box sx={styles.MarqueWrap}>
                <Marquee speed={50} direction="right" gradient={false}>
                    {MarqueData.map((mq, index) => (
                        <Stack key={index} direction="row" spacing={2}>
                            <Typography color="initial">{mq.label}</Typography>
                            <Box>{mq.mqIcon}</Box>
                        </Stack>
                    ))}
                </Marquee>
            </Box>
            <Stack sx={{justifyContent: "center", alignItems: "center"}}>
                <Box sx={{textAlign: "center"}}>
                    <Typography
                        variant="h6"
                        sx={{fontFamily: FONT_FAMILY.secondary, fontWeight: "700"}}
                        color="initial"
                    >
                        The Journey so far with karissa
                    </Typography>
                    <Typography variant="body2" sx={{fontFamily: FONT_FAMILY.secondary, color: "grey"}}>
                        and its stupendous achievements in such a short amount of time
                    </Typography>
                </Box>
            </Stack>
            <Box sx={{...styles.sliderContainer, my: "4rem"}}>
                <Slider {...sliderSettings}>
                    {imageData.map((image) => (
                        <Box key={image.id} sx={styles.imageSlide}>
                            <Box sx={styles.imageOverlay}>
                                <img
                                    src={image.src}
                                    alt={image.alt}
                                    style={styles.carouselImage}
                                    className="carousel-image"
                                />
                                <Box sx={styles.imageOverlayBefore} />
                            </Box>
                        </Box>
                    ))}
                </Slider>
            </Box>
            <Container maxWidth="xl" sx={{ py: "4rem"}} data-aos="fade-down">
                <Box sx={{textAlign: "center"}}>
                    <Typography
                        variant="h6"
                        sx={{fontFamily: FONT_FAMILY.secondary, fontWeight: "700"}}
                        color="initial"
                    >
                        Meet our Team
                    </Typography>
                    <Typography variant="body2" sx={{ width: "600px", margin: "auto", fontFamily: FONT_FAMILY.secondary, color: "grey"}}>
                        Our team is made up of dynamic blend of individuals dedicated to excellence in talent hunt and
                        refining. With collaborative, innovative and diverse background, we foster a culture of
                        creativity growth and sucess
                    </Typography>
                </Box>
                <Stack direction="row" sx={{justifyContent: "center", alignItems: "center"}} spacing={4}>
                    {TeamsData.map((team, index) => (
                        <Box key={index} sx={{py: "4rem"}}>
                            <TeamsCard imageSrc={team.img} title={team.title} subtitle={team.subtitle} />
                        </Box>
                    ))}
                </Stack>
            </Container>
        </>
    );
}
export default HomePage;
