import { Schema, Model } from "mongoose";
import { createHmac } from "crypto";

interface IUser {
  name: String;
  email: String;
  created: Date;
  updated: Date;
  _password?: String;
  hashed_password: String;
  salt: String;
}

interface IUserMethods {
  authenticate(plainText: String): Boolean;
  encryptPassword(password: String): String;
  makeSalt(): String;
}

type UserModel = Model<IUser, {}, IUserMethods>;

const UserSchema = new Schema<IUser, UserModel, IUserMethods>({
  name: {
    type: String,
    trim: true,
    required: [true, "Name is required"],
  },
  email: {
    type: String,
    trim: true,
    unique: true,
    match: [/.+\@.+\..+/, "Please fill a valid email address"],
    rquired: [true, "Email is required"],
  },
  created: {
    type: Date,
    default: Date.now,
  },
  updated: Date,
  hashed_password: {
    type: String,
    required: [true, "Password is required"],
  },
  salt: String,
});

UserSchema.virtual("password")
  .set(function (password: String) {
    this._password = password;
    this.salt = this.makeSalt();
    this.hashed_password = this.encryptPassword(password);
  })
  .get(function () {
    return this._password;
  });

UserSchema.methods = {
  encryptPassword: function (password) {
    try {
      const key = Buffer.from(this.salt);
      const data = Buffer.from(password);
      return createHmac("sha512", key).update(data).digest("hex");
    } catch (_) {
      return "";
    }
  },
  authenticate: function (plainText) {
    return this.encryptPassword(plainText) === this.hashed_password;
  },
  makeSalt: function () {
    return Math.round(new Date().valueOf() * Math.random()).toString();
  },
};

UserSchema.path("hashed_password").validate(function () {
  if (this._password && this._password.length < 6) {
    this.invalidate("_password", "Password must be at least 6 characters.");
  }

  if (this.isNew && !this._password?.trim()) {
    this.invalidate("_password", "Password is required");
  }
});

export default UserSchema;
