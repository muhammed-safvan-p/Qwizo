export interface ResetPasswordInputDto {
  token: string;
  newPassword: string;
}

export interface ResetPasswordOutputDto {
  message: string;
}
