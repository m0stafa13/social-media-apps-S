export declare class ApplicationException extends Error {
    status: number;
    constructor(message: string, status: number, cause: unknown);
}
export declare class BadRequestException extends ApplicationException {
    constructor(message?: string, cause?: unknown);
}
export declare class NotFoundException extends ApplicationException {
    constructor(message?: string, cause?: unknown);
}
export declare class UnauthorizedException extends ApplicationException {
    constructor(message?: string, cause?: unknown);
}
export declare class ConflictException extends ApplicationException {
    constructor(message?: string, cause?: unknown);
}
export declare class TooManyRequestsException extends ApplicationException {
    constructor(message?: string, cause?: unknown);
}
//# sourceMappingURL=error.exception.d.ts.map