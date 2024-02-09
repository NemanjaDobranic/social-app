import {
  styled,
  Card ,
  CardMedia ,
  Typography ,
} from "@mui/material";
import "../../theme";

export const Wrapper = styled(Card)(({ theme }) => ({
  maxWidth: 600,
  margin: "auto",
  marginTop: theme.spacing(5),
}));

export const WelcomeText = styled(Typography)(({ theme }) => ({
  padding: `${theme.spacing(3)} ${theme.spacing(2.5)} ${theme.spacing(2)}`,
  color: theme.palette.openTitle,
}));

export const ImageMedia = styled(CardMedia)(() => ({
  minHeight: 400,
}));
