import {
  styled,
  Button,
  Card,
  Icon,
  TextField,
  Typography,
  FormLabel,
} from "@mui/material";
import "../../../theme";

export const Wrapper = styled(Card)(({ theme }) => ({
  maxWidth: 600,
  margin: "auto",
  textAlign: "center",
  marginTop: theme.spacing(5),
  paddingBottom: theme.spacing(2),
}));

export const Heading = styled(Typography)(({ theme }) => ({
  marginTop: theme.spacing(2),
  color: theme.palette.openTitle,
}));

export const InputField = styled(TextField)(({ theme }) => ({
  marginLeft: theme.spacing(1),
  marginRight: theme.spacing(1),
  width: 300,
}));

export const SubmitButton = styled(Button)(({ theme }) => ({
  margin: "auto",
  marginBottom: theme.spacing(2),
}));

export const UploadFileLabel = styled(FormLabel)(({ theme }) => ({
  display: "flex",
  width: "fit-content",
  margin: "auto",
  alignItems: "center",
  columnGap: theme.spacing(1),
  marginTop: theme.spacing(2),
  marginBottom: theme.spacing(1),
}));

export const ErrorIcon = styled(Icon)(() => ({
  verticalAlign: "middle",
}));

export const ErrorText = styled(Typography)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  columnGap: theme.spacing(0.5),
}));
