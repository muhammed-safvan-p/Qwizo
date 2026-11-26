export interface VerifyResetTokenInputDto {
  token: string;
}

export interface VerifyResetTokenOutputDto {
  valid: boolean;
  message: string;
}
