import {
  styled,
  Button as PlainButton,
  Card as PlainCard,
  Icon as PlainIcon,
  TextField as PlainTextField,
  Typography as PlainTypography,
} from "@mui/material";
import "../../theme";

export const Card = styled(PlainCard)(({ theme }) => ({
  maxWidth: 600,
  margin: "auto",
  textAlign: "center",
  marginTop: theme.spacing(5),
  paddingBottom: theme.spacing(2),
}));

export const Typography = styled(PlainTypography)(({ theme }) => ({
  marginTop: theme.spacing(2),
  color: theme.palette.openTitle,
}));

export const TextField = styled(PlainTextField)(({ theme }) => ({
  marginLeft: theme.spacing(1),
  marginRight: theme.spacing(1),
  width: 300,
}));

export const Button = styled(PlainButton)(({ theme }) => ({
  margin: "auto",
  marginBottom: theme.spacing(2),
}));

export const Icon = styled(PlainIcon)(() => ({
  verticalAlign: "middle",
}));

export const ErrorTypography = styled(PlainTypography)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  columnGap: theme.spacing(0.5),
}));
