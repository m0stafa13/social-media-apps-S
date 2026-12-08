"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_service_1 = __importDefault(require("./auth.service"));
const success_response_1 = require("../../common/Exception/success.response");
const validation_service_1 = require("../../common/services/validation.service");
const auth_validation_1 = require("./auth.validation");
const auth_middleware_1 = require("./../../common/middleware/auth.middleware");
const multer_1 = require("../../common/utils/multer");
const router = (0, express_1.default)();
// *login api 
router.get("/login", (0, validation_service_1.validation)(auth_validation_1.loginSchema), async (req, res) => {
    let { message, accessToken, refreshToken } = await auth_service_1.default.login(req.body);
    (0, success_response_1.SuccessResponse)({ res, data: { accessToken, refreshToken }, message });
});
// *signup 
router.post("/signup", (0, multer_1.upload)({ dist: "س" }).single("image"), (0, validation_service_1.validation)(auth_validation_1.signUpSchema), async (req, res) => {
    return console.log(req.file);
    let data = await auth_service_1.default.signUp(req.body);
    (0, success_response_1.SuccessResponse)({ res, status: 201, message: "Account crated successfully", data });
});
// * get user by id
router.get("/get-user-by-id", auth_middleware_1.auth, async (req, res) => {
    let data = await auth_service_1.default.getUserById(req.userId);
    (0, success_response_1.SuccessResponse)({ res, message: "user found successfully", data });
});
//* verify account 
router.get("/verify-account", async (req, res) => {
    let data = await auth_service_1.default.verify(req.query);
    (0, success_response_1.SuccessResponse)({ res, data });
});
exports.default = router;
//login
// signup
// getUserById
// vACount
// 
//# sourceMappingURL=auth.controller.js.map