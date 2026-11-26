export interface ApiFieldError {
  path: string;
  message: string;
}

export class ApiClientError extends Error {
  statusCode: number;
  code: string;
  details?: ApiFieldError[];

  constructor(params: {
    message: string;
    statusCode: number;
    code: string;
    details?: ApiFieldError[];
  }) {
    super(params.message);
    this.name = 'ApiClientError';
    this.statusCode = params.statusCode;
    this.code = params.code;
    this.details = params.details;
  }
}
