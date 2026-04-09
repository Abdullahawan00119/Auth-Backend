import mongoose from "mongoose";

const userSchema = mongoose.Schema({
    userName: String,
    email: String,
    password: String,
    age: String
});

export const registerUsers = mongoose.model("Users", userSchema)