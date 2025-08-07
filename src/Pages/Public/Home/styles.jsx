import {grey, yellow} from "@mui/material/colors";
import {FONT_FAMILY} from "../../../config/font";

export const styles = {
    CardContainer: {
        borderRadius: 0,
        height: "400px",
        maxWidth: {xs: 400, sm: "100%", lg: "100%", md: 320},
        boxShadow: 3,
        flexGrow: 1,
    },

    cardsBtn: {
        textTranform: "uppercase",
        fontSize: "12px",
        fontFamily: FONT_FAMILY.primary,
        borderRadius: 0,
        color: "#000",
        backgroundColor: "gold",
    },

    CardFirstTxt: {
        fontFamily: FONT_FAMILY.secondary,
        fontWeight: "700",
        px: "1rem",
    },

    CardDescTxt: {
        fontFamily: FONT_FAMILY.secondary,
        fontSize: "13px",
        px: "1rem",
    },

    RegistDetails: {
        zIndex: 2,
    },
    RegistImg: {
        width: "100%",
        height: "500px",
        objectFit: "cover",
    },
    Subscription: {
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "500px",
        backgroundColor: "rgba(0, 0, 0, 0.4)",
        zIndex: 1,
    },

    FormContainer: {
        display: "flex",
        flexDirection: "column",
        gap: "15px",
        width: "100%",
        backgroundColor: "white",
        padding: "2rem",
        mt: 2,
    },

    CustomTextField: {
        width: "100%",
        "& .MuiOutlinedInput-root": {
            height: "35px",
            backgroundColor: "whitesmoke",
            py: "1.5rem",
            "& fieldset": {
                borderColor: "#fff",
            },
            "&:hover fieldset": {
                borderColor: "#fff",
            },
            "&.Mui-focused fieldset": {
                borderColor: "gold",
            },
        },
        "& .MuiInputLabel-root": {
            fontFamily: FONT_FAMILY.secondary,
            color: "#888",
        },
        "& .MuiInputBase-input": {
            fontFamily: FONT_FAMILY.secondary,
        },
    },

    SocialIcons: {
        border: "1px solid white",
        borderRadius: "50%",
        width: {xs: "35px", md: "70px"},
        height: {xs: "35px", md: "70px"},
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "transparent",
    },

    SocialIconStyle: {
        fontSize: {xs: "20px", md: "35px"},
        color: "#fff",
        mx: 6,
    },

    WrapSubs: {
        justifyContent: "space-between",
        alignItems: "center",
        position: "absolute",
        top: {xs: 0, md: 55},
        width: "100%",
        zIndex: "2",
        padding: {xs: "0px 9px", md: "20px 9px"},
        boxSizing: "border-box",
        right: {xs: 0, md: 0},
        left: {xs: 0, md: 0},
    },
    SubsBtn: {
        fontSize: "14px",
        borderRadius: 0,
        color: "white",
        textTransform: "capitalize",
        backgroundColor: "gold",
        mt: "1rem",
        py: "10px",
    },

    EventTxt: {
        fontWeight: "700",
        fontFamily: FONT_FAMILY.secondary,
    },

    EventSubTxt: {
        fontFamily: FONT_FAMILY.secondary,
    },

    EventBtn: {
        border: "1px solid grey",
        textTransform: "capitalize",
        fontFamily: FONT_FAMILY.secondary,
        borderRadius: 0,
        color: "grey",
    },

    EventSubWrap: {
        justifyContent: "space-between",
        alignItems: "center",
        py: "1rem",
        borderBottom: "1px solid whitesmoke",
    },

    EventDesc: {
        fontFamily: FONT_FAMILY.secondary,
        // width: "400px",
    },

    EventsImg: {
        width: "300px",
        height: "170px",
    },

    EventSubTxtTwo: {
        fontFamily: FONT_FAMILY.secondary,
        fontWeight: 800,
        textTransform: "capitalize",
        color: grey[900],
        pt: "1rem",
    },

    // MarqueData
    MarqueWrap: {
        background: "linear-gradient(90deg, #F09819 0%, #EDDE5D 100%)",
        py: "1rem",
        my: "3rem",
    },

    sliderContainer: {
        position: "relative",
        width: "80%",
        backgroundColor: "#C5C5C5",
        margin: "auto",
        padding:{ xs: "30px", md:"50px"},
    },
    imageSlide: {
        position: "relative",
        padding: "10px",
    },
    imageOverlay: {
        position: "relative",
        overflow: "hidden",
    },
    carouselImage: {
        width: "100%",
        height: "550px",
        display: "block",
        objectFit: "cover",
        transition: "transform 0.3s ease",
    },
    imageOverlayBefore: {
        content: '""',
        position: "absolute",
        top: "0",
        left: "0",
        width: "100%",
        height: "100%",
        background: "rgba(0, 0, 0, 0.5)",
        zIndex: 1,
    },
    hoverZoom: {
        transform: "scale(1.1)",
    },
    slideText: {
        position: "absolute",
        bottom: "20px",
        left: "20px",
        zIndex: 2,
        color: "white",
        fontSize: "24px",
        fontWeight: "bold",
    },
};
