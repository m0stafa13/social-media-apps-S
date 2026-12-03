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
    //!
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
//# sourceMappingURL=redis.services.js.map