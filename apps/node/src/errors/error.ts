export class AppError extends Error {
    constructor(
        readonly statusCode: number,
        message: string,
        cause?: unknown
    ) {
        super(message, { cause });
        this.name = new.target.name;
    }
}
export class BadRequestError extends AppError {
    constructor(message = 'Bad Request', cause?: unknown) {
        super(400, message, cause);
    }
}
export class UnauthorizedError extends AppError {
    constructor(message = 'Unauthorized', cause?: unknown) {
        super(401, message, cause);
    }
}

export class ForbiddenError extends AppError {
    constructor(message = 'Forbidden', cause?: unknown) {
        super(403, message, cause);
    }
}

export class NotFoundError extends AppError {
    constructor(message = 'Not found', cause?: unknown) {
        super(404, message, cause);
    }
}

export class InternalServerError extends AppError {
    constructor(message = 'Internal Server Error', cause?: unknown) {
        super(500, message, cause);
    }
}
