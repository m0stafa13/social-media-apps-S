"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_controller_1 = __importDefault(require("./module/auth/auth.controller"));
const handlingError_1 = require("./common/utils/handlingError");
const cors_1 = __importDefault(require("cors"));
const express_rate_limit_1 = require("express-rate-limit");
const config_service_1 = require("./config/config.service");
const connection_1 = require("./database/connection");
const redis_services_1 = require("./common/services/redis.services");
const app = (0, express_1.default)();
// how many req in time 
const Limit = (0, express_rate_limit_1.rateLimit)({
    windowMs: 10 * 60 * 1000, // every 10 min
    limit: 200, // number of req in this time
    message: "to many req"
});
// cors to select the uri's to access you 
// your front end ip address
app.use((0, cors_1.default)({
    origin: "*"
}));
app.use(express_1.default.json());
// dataBase connection
(0, connection_1.DataBaseConnection)();
redis_services_1.redisService.connect();
app.use("/auth", auth_controller_1.default);
app.get("/", (req, res) => {
    res.json("server is running");
});
// global error 
app.use(handlingError_1.globalHandlingError);
app.listen(config_service_1.env.port, () => {
    console.log(`server is running on port ${config_service_1.env.port} `);
});
//# sourceMappingURL=main.js.map