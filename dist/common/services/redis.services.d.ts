export declare class RedisService {
    private client;
    constructor();
    handleConnectionError(): void;
    connect(): void;
    get(key: string): Promise<string | null>;
    set(key: string, value: string, EX: number): void;
    del(key: string): void;
    exists(key: string): void;
    ttl(key: string): void;
    incr(key: string): void;
    decr(key: string): void;
}
export declare const redisService: RedisService;
//# sourceMappingURL=redis.services.d.ts.map