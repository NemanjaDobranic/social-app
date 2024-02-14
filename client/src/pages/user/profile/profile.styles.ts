import { styled, Paper, Typography } from "@mui/material";
import "../../../theme";

export const Wrapper = styled(Paper)(({ theme }) => ({
  maxWidth: 600,
  margin: "auto",
  padding: theme.spacing(3),
  marginTop: theme.spacing(5),
}));

export const Heading = styled(Typography)(({ theme }) => ({
  marginTop: theme.spacing(3),
  color: theme.palette.protectedTitle,
}));
