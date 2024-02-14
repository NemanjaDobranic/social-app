import React from "react";
import { useState, useEffect } from "react";
import { list } from "../api-user";
import { User } from "../../../types/user";
import { ListItemText, Paper, Typography } from "./users.styles";
import {
  Avatar,
  IconButton,
  List,
  ListItem,
  ListItemAvatar,
  ListItemSecondaryAction,
} from "@mui/material";
import { Link } from "react-router-dom";
import { Person, ArrowForward } from "@mui/icons-material";

const Users = () => {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    const ctrl = new AbortController();
    const signal = ctrl.signal;
    list(signal).then((data) => setUsers(data));

    return () => {
      ctrl.abort();
    };
  }, []);

  return (
    <Paper elevation={4}>
      <Typography variant="h6">All Users</Typography>
      <List dense>
        {users.map((user) => (
          <Link
            to={"/user/" + user._id}
            key={user._id}
            style={{ textDecoration: "none" }}
          >
            <ListItem>
              <ListItemAvatar>
                <Avatar>
                  <Person />
                </Avatar>
              </ListItemAvatar>
              <ListItemText primary={user.name} />
              <ListItemSecondaryAction>
                <IconButton>
                  <ArrowForward />
                </IconButton>
              </ListItemSecondaryAction>
            </ListItem>
          </Link>
        ))}
      </List>
    </Paper>
  );
};

export default Users;
