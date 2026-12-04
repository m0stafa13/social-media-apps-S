import mongoose from "mongoose";
import { IUser } from "../../common/interface/user.interface";
import { RoleEnums } from "../../common/enums/user.enums";
const userSchema = new mongoose.Schema<IUser>({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        unique: true,
        required: true
    }
    ,
    age: {
        type: Number,
    },
    password: {
        type: String,
        required: true
    }, isVerified: {
        type: Boolean,
        default: false
    },
    phone: {
        type: String,
        required: true,
        unique: true
    },
    role: {
        type: Number,
        enum: RoleEnums,
        default: RoleEnums.User
    }
}, {
    timestamps: true
})


export const userModel = mongoose.model<IUser>("user", userSchema)