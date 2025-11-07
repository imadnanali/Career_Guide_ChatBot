import mongoose from "mongoose";

const authSchema = new mongoose.Schema({
    username: { type: String, unique: true, required: true },
    classes: { type: String, default: "10th" },
    interest: { type: String, default: "science" },
    password: { type: String, required: true },
});

const Auth = mongoose.model("Auth", authSchema);
export default Auth;