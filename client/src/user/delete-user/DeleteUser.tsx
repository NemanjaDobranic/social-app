import {
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from "@mui/material";
import { Delete } from "@mui/icons-material";
import React, { useState } from "react";
import useAuthentication from "../../hooks/useAuthentication";
import { remove } from "../api-user";
import { useNavigate } from "react-router-dom";

const DeleteUser = () => {
  const [open, setOpen] = useState(false);
  const [jwt, , clearJwt] = useAuthentication();
  const navigate = useNavigate();

  const deleteAccount = () => {
    jwt &&
      remove({ userId: jwt.user._id }, jwt.token)
        .then(() => {
          clearJwt();
          navigate("/");
        })
        .catch((error) => console.log(error));
  };

  return (
    <>
      <IconButton aria-label="Delete" onClick={() => setOpen(true)}>
        <Delete color="secondary" />
      </IconButton>

      <Dialog open={open}>
        <DialogTitle>Delete Account</DialogTitle>
        <DialogContent>
          <DialogContentText>Confirm to delete your account.</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button color="secondary" autoFocus onClick={deleteAccount}>
            Confirm
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default DeleteUser;
