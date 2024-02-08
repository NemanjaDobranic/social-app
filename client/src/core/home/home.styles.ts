import {
  styled,
  Card as PlainCard,
  CardMedia as PlainCardMedia,
  Typography as PlainTypography,
} from "@mui/material";
import "../../theme";

export const Card = styled(PlainCard)(({ theme }) => ({
  maxWidth: 600,
  margin: "auto",
  marginTop: theme.spacing(5),
}));

export const Typography = styled(PlainTypography)(({ theme }) => ({
  padding: `${theme.spacing(3)} ${theme.spacing(2.5)} ${theme.spacing(2)}`,
  color: theme.palette.openTitle,
}));

export const CardMedia = styled(PlainCardMedia)(() => ({
  minHeight: 400,
}));
