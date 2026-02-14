import { model, type HydratedDocument } from "mongoose";
import { Schema } from "mongoose";
import type { IUser } from "../types";

export type UserDocument = HydratedDocument<IUser>;

const userSchema = new Schema<IUser>({
    name: { 
      type: String, 
      required: true 
    },
    email: { 
      type: String, 
      required: true, 
      unique: true 
    },
    image: { 
      type: String,
      require: true
    },
    googleId: { 
      type: String, 
      unique: true, 
      required: true 
    },
    driveRootFolderId: {
      type: String,
    },
    googleRefreshToken: {
      type: String,
    },
    role: {
      type: String,
      enum: ["SUPER_ADMIN", "SUBJECT_ADMIN", "STUDENT"],
      default: "STUDENT",
    }
  },
  { 
    timestamps: true ,
    versionKey: false
});

export const User = model<IUser>("User", userSchema);