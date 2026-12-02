"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userModel = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const userSchema = new mongoose_1.default.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        unique: true,
        required: true
    },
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
    }
}, {
    timestamps: true
});
exports.userModel = mongoose_1.default.model("user", userSchema);
//# sourceMappingURL=user.model.js.map