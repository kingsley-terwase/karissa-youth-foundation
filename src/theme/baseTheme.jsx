import createTheme from '@mui/material/createTheme';
import responsiveFontSizes from '@mui/material/responsiveFontSizes';
import { PALETTE } from '../config/color';
import { FONT_FAMILY, FONT_SIZE } from '../config/font';
import { letterSpacing } from '@mui/system';

const themeObj = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: PALETTE.primary,
    },
    secondary: {
      main: PALETTE.secondary,
    },
  },
  typography: {
    fontFamily: FONT_FAMILY.primary,
    h1: {
      fontFamily: FONT_FAMILY.secondary,
    },
    h2: {
      fontFamily: FONT_FAMILY.secondary,
    },
    h3: {
      fontFamily: FONT_FAMILY.secondary
    },
    h4: {
      fontFamily: FONT_FAMILY.secondary
    },
    h5: {
      fontFamily: FONT_FAMILY.secondary
    },
    h6: {
      fontFamily: FONT_FAMILY.secondary
    },
    subtitle1: {
      fontFamily: FONT_FAMILY.secondary
    }
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          scrollBehavior: "smooth",
          outline: "none",
          overflowX: "hidden"
        },
        body: {
          fontFamily: FONT_FAMILY.primary,
          fontSize: FONT_SIZE.body,
          margin: 0,
          padding: 0,
          outline: "none",
          lineHeight: 1,
          fontWeight: 400,
        },
        p: {
          margin: 0,
          padding: 0,
        }

     }
    },
    MuiButton: {
      stylesOverrides: {
        root: {
          fontSize: "0.75rem",
          letterSpacing: 0.5,
          fontFamily: FONT_FAMILY.secondary,
        }
      }
    }
  }
})

export const baseTheme = responsiveFontSizes(themeObj)