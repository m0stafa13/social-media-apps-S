"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_service_1 = __importDefault(require("./auth.service"));
const success_response_1 = require("../../common/Exception/success.response");
const auth_validation_1 = require("./auth.validation");
const validation_service_1 = require("../../common/services/validation.service");
const router = (0, express_1.default)();
router.post("/", (0, validation_service_1.validation)(auth_validation_1.signUpSchema), async (req, res) => {
    let data = await auth_service_1.default.login(req.body);
    (0, success_response_1.SuccessResponse)({ res, data });
});
// generate Access token from refresh token 
router.get("/access-token", async (req, res, next) => {
    let newToken = await auth_service_1.default.generateAccessToken(req.body);
    (0, success_response_1.SuccessResponse)({ res, data: newToken });
});
exports.default = router;
//# sourceMappingURL=auth.controller.js.map