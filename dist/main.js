"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_controller_1 = __importDefault(require("./module/auth/auth.controller"));
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use("/auth", auth_controller_1.default);
app.get("/", (req, res, next) => {
    res.json("server is running");
});
app.listen(3000, () => {
    console.log("server is running on port 3000");
});
//# sourceMappingURL=main.js.map