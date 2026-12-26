import mongoose from "mongoose";

const {Schema} = mongoose;

const userSchema = Schema({
    userName : {
        type : String,
        required : true,
        unique : true
    },
    passwordHash : {
        type : String,
        required : true,
    }
});

export default mongoose.model('User',userSchema);