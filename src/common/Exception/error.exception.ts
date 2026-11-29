
// global error
export class ApplicationException extends Error {
    constructor(message: string, public status: number, cause: unknown) {
        super(message, { cause })
        this.name = this.constructor.name
    }
}
// bad request exception 
export class BadRequestException extends ApplicationException {
    constructor(message: string = "Bad request Exception", cause?: unknown) {
        super(message, 400, { cause })
    }
}
// not found exception 
export class NotFoundException extends ApplicationException {
    constructor(message: string = "Not found Error", cause?: unknown) {
        super(message, 404, { cause })
    }
}
// UnauthorizedException 
export class UnauthorizedException extends ApplicationException {
    constructor(message: string = "Not authorize exception", cause?: unknown) {
        super(message, 401, { cause })
    }
}
//conflict exception 
export class ConflictException extends ApplicationException {
    constructor(message: string = "Conflict Exception", cause?: unknown) {
        super(message, 409, { cause })
    }
}
// TooManyRequestsException 
export class TooManyRequestsException extends ApplicationException {
    constructor(message: string = "TooManyRequestsException", cause?: unknown) {
        super(message, 429, { cause })
    }
}





















