import mangoose from "mongoose";
const userSchema = new mangoose.Schema({
    username: String,
    password: String
});

export default mangoose.model('User', userSchema);