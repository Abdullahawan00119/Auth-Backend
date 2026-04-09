import express from "express";
import { registerUsers } from "../Model/User.js";
import bcrypt from "bcrypt"
export const UserForm = (req, res) => {
    res.render("index.ejs")
}
export const UserCreated = async (req, res) => {


    const { username, email, password, age } = req.body;
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);

    const newUser = new registerUsers({
        username,
        email,
        password: hash,
        age
    })
    await newUser.save()
    res.send(newUser)








}
