import { FONT_FAMILY } from "../../config/font";

export const styles =  {
  LogoTextFooter: {
    position: "absolute",
    top: { xs:"2.6rem", md:"1.6rem"},
    left: {xs:"0", md:"2.7rem"},
    fontFamily: FONT_FAMILY.secondary,
    fontWeight: "600",
    textTransform: "capitalize",
    cursor: "pointer",
  },

  LogoFlexFooter: {
    position: "relative",
    display: "flex",          
    alignItems: "center",      
    justifyContent: "center",
  },

  FooterDetail: {
    px: "5px",
    fontSize: "13px",
    fontFamily: FONT_FAMILY.secondary,
    fontWeight: "400",
  },

  FooterItemsTxt: {
    fontSize: "13px",
    fontWeight: 400,
    fontFamily: FONT_FAMILY.secondary,
    padding: "6px 3px"
    
  }

}