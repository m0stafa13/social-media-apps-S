"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_service_1 = __importDefault(require("./auth.service"));
const success_response_1 = require("../../common/Exception/success.response");
const router = (0, express_1.default)();
// *login api 
router.get("/login", async (req, res) => {
    let { message, accessToken, refreshToken } = await auth_service_1.default.login(req.body);
    (0, success_response_1.SuccessResponse)({ res, data: { accessToken, refreshToken }, message });
});
exports.default = router;
//login
// signup
// getUserById
// vACount
// 
//# sourceMappingURL=auth.controller.js.map