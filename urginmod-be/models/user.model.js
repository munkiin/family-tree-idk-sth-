import mongoose from "mongoose"

const Users = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
      select: false,
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
    },

    treeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Tree',
      default: null,
    },
    personId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Person',
      default: null, 
    },
    canEdit: {
      type: Boolean,
      default: false,
    },
  },
  {
   timestamps: true 
  }
);

export const UserModel = mongoose.model("User", Users);