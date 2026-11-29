"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const router = (0, express_1.default)();
router.post("/", (req, res) => {
    let data = req.body;
    console.log(data);
    res.json(data);
});
exports.default = router;
//# sourceMappingURL=auth.controller.js.map