import React, { useEffect, useState } from "react";
import { Heading, Wrapper } from "./profile.styles";
import {
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  Divider,
  ListItemSecondaryAction,
  IconButton,
} from "@mui/material";
import { Link } from "react-router-dom";
import { Edit, Person } from "@mui/icons-material";
import { read } from "../api-user";
import { useNavigate, useParams } from "react-router";
import DeleteUser from "../delete-user/DeleteUser";
import { useAuthentication } from "../../../hooks";
import { User } from "../../../types/user";

const Profile = () => {
  const [user, setUser] = useState<User>({
    _id: "",
    email: "",
    name: "",
    photo: null,
    about: "",
    created: "",
    updated: "",
  });
  const navigate = useNavigate();
  const params = useParams();
  const [jwt] = useAuthentication();

  useEffect(() => {
    const ctrl = new AbortController();
    const signal = ctrl.signal;

    jwt &&
      read({ userId: params.userId as string }, jwt.token, signal)
        .then((data) => setUser(data))
        .catch((_) => navigate("/sign-in"));

    return () => {
      ctrl.abort();
    };
  }, []);

  return (
    <Wrapper elevation={4}>
      <Heading variant="h6">Profile</Heading>
      <List dense>
        <ListItem>
          <ListItemAvatar>
            <Avatar>
              <Person />
            </Avatar>
          </ListItemAvatar>
          <ListItemText primary={user.name} secondary={user.email} />
          {jwt && jwt.user && jwt.user._id === user._id && (
            <ListItemSecondaryAction>
              <Link to={"/user/edit/" + user._id}>
                <IconButton aria-label="Edit">
                  <Edit />
                </IconButton>
              </Link>
              <DeleteUser />
            </ListItemSecondaryAction>
          )}
        </ListItem>
        <Divider />
        <ListItem>
          <ListItemText
            primary={user.about}
            secondary={
              "Joined: " + new Date(user.created as string).toDateString()
            }
          />
        </ListItem>
      </List>
    </Wrapper>
  );
};

export default Profile;
