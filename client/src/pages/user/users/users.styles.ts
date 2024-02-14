import { styled } from "@mui/material";
import {
  Paper as PlainPaper,
  Typography as PlainTypography,
  ListItemText as PlainListItemText,
} from "@mui/material";
import "../../../theme";

export const Paper = styled(PlainPaper)(({ theme }) => ({
  padding: theme.spacing(1),
  margin: theme.spacing(5),
}));

export const Typography = styled(PlainTypography)(({ theme }) => ({
  margin: theme.spacing(2),
  color: theme.palette.openTitle,
}));

export const ListItemText = styled(PlainListItemText)(({ theme }) => ({
  color: theme.palette.primary.main,
  textDecoration: "none",
}));
