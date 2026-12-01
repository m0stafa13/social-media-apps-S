"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DataBaseConnection = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const config_service_1 = require("../config/config.service");
const DataBaseConnection = () => {
    mongoose_1.default.connect(config_service_1.env.uri).then(() => {
        console.log("database connected successfully");
    }).catch((err) => {
        console.log(err, "from connection");
    });
};
exports.DataBaseConnection = DataBaseConnection;
//# sourceMappingURL=connection.js.map