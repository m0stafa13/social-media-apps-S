"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.redisService = exports.RedisService = void 0;
const redis_1 = require("redis");
const config_service_1 = require("../../config/config.service");
class RedisService {
    client;
    constructor() {
        this.client = (0, redis_1.createClient)({
            url: config_service_1.env.redisUri
        });
        this.handleConnectionError();
    }
    handleConnectionError() {
        this.client.on("error", (err) => {
            console.log(err, "from redis connection");
        });
    }
    //!connection 
    connect() {
        this.client.connect();
        console.log("redis connected successfully");
    }
    //! redis services
    //get
    get(key) {
        return this.client.get(key);
    }
    //set
    set(key, value, EX) {
        this.client.set(key, value, { EX });
    }
    // delete 
    del(key) {
        this.client.del(key);
    }
    //exists 
    exists(key) {
        this.client.exists(key);
    }
    //ttl 
    ttl(key) {
        this.client.ttl(key);
    }
    // increment
    incr(key) {
        this.client.incr(key);
    }
    //decrement
    decr(key) {
        this.client.decr(key);
    }
}
exports.RedisService = RedisService;
exports.redisService = new RedisService();
//! Retest
// export const redisService = new RedisService()
// import { RedisClientType } from "@redis/client";
// import { createClient } from "redis";
// import { env } from "../../config/config.service";
// export class RedisService {
//     private client: RedisClientType
//     constructor() {
//         this.client = createClient({
//             url: env.redisUri
//         })
//     }
//     errorRedisHandle() {
//         this.client.on("error", (error) => {
//             console.log(error, "from redis connection");
//         })
//     }
//     connect() {
//         this.client.connect()
//         console.log("Redis connected successfully");
//     }
// }
// export const redisService = new RedisService()
//# sourceMappingURL=redis.services.js.map