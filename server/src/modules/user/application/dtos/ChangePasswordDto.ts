export interface ChangePasswordInputDto {
  userId: string;
  currentPassword: string;
  newPassword: string;
}

export interface ChangePasswordOutputDto {
  message: string;
}
