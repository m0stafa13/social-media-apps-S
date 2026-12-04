import { createClient, RedisClientType } from "redis";
import { env } from "../../config/config.service";

export class RedisService {
    private client: RedisClientType
    constructor() {
        this.client = createClient({
            url: env.redisUri
        })
        this.handleConnectionError()
    }
    handleConnectionError() {
        this.client.on("error", (err) => {
            console.log(err, "from redis connection");
        })
    }
    //!connection 
    connect() {
        this.client.connect()
        console.log("redis connected successfully");
    }
    //! redis services
    //get
    get(key: string) {
        return this.client.get(key)
    }
    //set
    set(key: string, value: string, EX: number) {
        this.client.set(key, value, { EX })
    }
    // delete 
    del(key: string) {
        this.client.del(key)
    }
    //exists 
    exists(key: string) {
        this.client.exists(key)
    }
    //ttl 
    ttl(key: string) {
        this.client.ttl(key)
    }
    // increment
    incr(key: string) {
        this.client.incr(key)
    }
    //decrement
    decr(key: string) {
        this.client.decr(key)
    }
}
export const redisService = new RedisService()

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