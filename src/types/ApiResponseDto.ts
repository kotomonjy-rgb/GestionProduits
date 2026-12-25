export interface ApiResponseDto<T> {
    Success: boolean;
    Message: string;
    Data: T | null;
    Errors: string[] | null;
}