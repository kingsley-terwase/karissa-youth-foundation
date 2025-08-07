import { FONT_FAMILY } from "../../config/font";

export const styles = {
  AppBarStyles: {
    top: 0,
    left: 0,
    width: '100%',
    backgroundColor: 'transparent',
    boxShadow: 'none',
    zIndex: 2,
  },

  ListItemText: {
    textTransform: "capitalize",
    fontFamily: FONT_FAMILY.secondary,
    fontWeight: "500",
    cursor: "pointer",
  },

  LogoStyles: {
    height: "50px",
    width: "20%",
    position: "relative",
  },

  LogoText: {
    position: "absolute",
    left: "4.3rem",
    bottom: "0.6rem",
    letterSpacing: "0.5px",
    fontWeight: "600",
    fontFamily: FONT_FAMILY.secondary,
    textTransform: "capitalize"
  },

  HeaderBtn: {
    fontSize: "14px",
    textTransform: "capitalize",
    borderRadius: "50px",
    px: "1rem"
  },

  Cards: {
    backgroundColor: "rgba( 0, 0, 0, 0.5)",
    py: "2rem",
    px: "1rem",
    width: "320px"
  },

  ImageContainer: {
    position: 'relative',
    height: '600px',
    width: '100%',
    overflow: 'hidden',
  },

  OverlayContainer: {
    position: 'absolute',
    top: { xs: 30, md: 134},
    left: 0,
    right: 0,
    bottom: 0,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'start',
    zIndex: 2, 
    padding: '15rem  2rem',
  },

  LogoFlex: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  SliderOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '600px',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    zIndex: 1,
  },

  HeroSection: {
    marginBottom: '2rem',
  },

  HeroSectionTxtOne: {
    fontFamily: FONT_FAMILY.tertiary,
    letterSpacing: '0.3rem',
    py:{ xs:"1rem", md: 0,}
  },

  HeroSectionBtn: {
    backgroundColor: 'gold',
    borderRadius: 0,
    fontSize: '16px',
    textTransform: 'capitalize',
    color: "#000",
    px: "2rem",
    py: "10px",
  },

  HeroCards: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '1.5rem',
  },

  HeroSectionTxtTwo: {
    pb:{ xs:"1rem", md:0},
  },
  
  HeroCardText: {
    fontFamily: FONT_FAMILY.secondary,
    textTransform: 'uppercase',
    letterSpacing: '0.4px',
    fontWeight: '550',
    margin: '1rem 0',
  },

  ViewMoreBtn: {
    color: 'yellow',
    fontSize: '10px',
    textTransform: 'capitalize',
  },


  HeroCardImg: {
    width: "14%",
    objectFit: "contain",
  },

  ImageDivStyles: {
    height: '600px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },

  ImageStyles: {
    width: '100%',
    height: '600px',
    objectFit: 'cover',
    display: 'block',
  },

  Slider: {
    position: 'relative',
    width: '100%',
    minHeight: '500px',
    overflow: 'hidden'
  }

};


export const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  autoplay: true,
  autoplaySpeed: 5000,
  pauseOnHover: false,
};