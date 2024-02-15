import { orange, teal } from "@mui/material/colors";
import { createTheme } from "@mui/material/styles";

declare module "@mui/material/styles/createPalette" {
  interface Palette {
    openTitle: string;
    protectedTitle: string;
  }
  interface PaletteOptions {
    openTitle?: string;
    protectedTitle?: string;
  }
}

const theme = createTheme({
  typography: {
    fontFamily: "Roboto",
  },
  palette: {
    primary: {
      light: "#52c7b8",
      main: "#009688",
      dark: "#00675b",
      contrastText: "#fff",
    },
    secondary: {
      light: "#ffd95b",
      main: "#ffa726",
      dark: "#c77800",
      contrastText: "#000",
    },
    openTitle: teal[700],
    protectedTitle: orange[700],
    mode: "light",
  },

  components: {
    MuiTextField: {
      defaultProps: {
        variant: "standard",
      },
    },
  },
});

export default theme;
