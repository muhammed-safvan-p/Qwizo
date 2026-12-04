export const USER_MESSAGES = {
  // Errors
  OAUTH_PASSWORD_CHANGE_UNAVAILABLE: 'Password change is not available for Google/OAuth accounts',
  CURRENT_PASSWORD_INCORRECT: 'Current password is incorrect',
  NEW_PASSWORD_SAME_AS_CURRENT: 'New password must be different from current password',
  AT_LEAST_ONE_PROFILE_FIELD: 'At least one field (fullName or avatarUrl) must be provided',

  // Successes
  PROFILE_RETRIEVED: 'User profile retrieved successfully',
  PROFILE_UPDATED: 'Profile updated successfully',
  PASSWORD_CHANGED: 'Password changed successfully',
} as const;
