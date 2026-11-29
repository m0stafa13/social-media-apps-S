"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TooManyRequestsException = exports.ConflictException = exports.UnauthorizedException = exports.NotFoundException = exports.BadRequestException = exports.ApplicationException = void 0;
// global error
class ApplicationException extends Error {
    status;
    constructor(message, status, cause) {
        super(message, { cause });
        this.status = status;
        this.name = this.constructor.name;
    }
}
exports.ApplicationException = ApplicationException;
// bad request exception 
class BadRequestException extends ApplicationException {
    constructor(message = "Bad request Exception", cause) {
        super(message, 400, { cause });
    }
}
exports.BadRequestException = BadRequestException;
// not found exception 
class NotFoundException extends ApplicationException {
    constructor(message = "Not found Error", cause) {
        super(message, 404, { cause });
    }
}
exports.NotFoundException = NotFoundException;
// UnauthorizedException 
class UnauthorizedException extends ApplicationException {
    constructor(message = "Not authorize exception", cause) {
        super(message, 401, { cause });
    }
}
exports.UnauthorizedException = UnauthorizedException;
//conflict exception 
class ConflictException extends ApplicationException {
    constructor(message = "Conflict Exception", cause) {
        super(message, 409, { cause });
    }
}
exports.ConflictException = ConflictException;
// TooManyRequestsException 
class TooManyRequestsException extends ApplicationException {
    constructor(message = "TooManyRequestsException", cause) {
        super(message, 429, { cause });
    }
}
exports.TooManyRequestsException = TooManyRequestsException;
//# sourceMappingURL=error.exception.js.map