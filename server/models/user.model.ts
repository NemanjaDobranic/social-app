import {
  Document,
  Model,
  model,
  Query,
  Schema,
  Types,
  UpdateQuery,
} from "mongoose";
import { createHmac } from "crypto";

export interface User {
  name: String;
  email: String;
  about: String;
  photo: {
    data: Buffer;
    contentType: String;
  };
  created: Date;
  updated: Date;
  hashed_password: String;
  salt: String;
}

interface UserBaseDocument extends User, Document {
  _password: String;
  authenticate(plainText: String): Boolean;
  encryptPassword(password: String, salt?: String): String;
  makeSalt(): String;
}

export interface UserDocument extends UserBaseDocument {}

export interface UserModel extends Model<UserDocument> {}

const UserSchema = new Schema<UserDocument, UserModel>({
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
    required: [true, "Email is required"],
  },
  about: {
    type: String,
    trim: true,
  },
  photo: {
    data: Buffer,
    contentType: String,
  },
  hashed_password: {
    type: String,
    required: [true, "Password is required"],
  },
  salt: String,
  created: {
    type: Date,
    default: Date.now,
  },
  updated: Date,
});

UserSchema.pre("findOneAndUpdate", async function (next) {
  const update = this.getUpdate() as UpdateQuery<UserBaseDocument>;
  if (update.password) {
    update.hashed_password = UserSchema.methods.encryptPassword(
      update.password,
      update.salt
    );
  }
  next();
});

//Virtual
UserSchema.virtual("password")
  .set(function (password: String) {
    this._password = password;
    this.salt = this.makeSalt();
    this.hashed_password = this.encryptPassword(password);
  })
  .get(function (this: UserDocument) {
    return this._password;
  });

//Methods
UserSchema.methods = {
  encryptPassword: function (password, salt) {
    try {
      const key = Buffer.from(this?.salt || salt);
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

//Validators
UserSchema.path("hashed_password").validate(function () {
  if (this._password && this._password.length < 6) {
    this.invalidate("password", "Password must be at least 6 characters.");
  }

  if (this.isNew && !this._password?.trim()) {
    this.invalidate("password", "Password is required");
  }
});

export default model<UserDocument, UserModel>("User", UserSchema);
