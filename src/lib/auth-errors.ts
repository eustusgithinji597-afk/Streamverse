
export const getAuthErrorMessage = (code: string): string => {
  switch (code) {
    case "auth/email-already-in-use":
      return "This email address is already in use by another account.";
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/weak-password":
      return "Password should be at least 6 characters long.";
    case "auth/user-not-found":
    case "auth/wrong-password":
    case "auth/invalid-credential":
      return "Invalid email or password. Please try again.";
    case "auth/popup-closed-by-user":
      return "The sign-in popup was closed before completion. Please try again.";
    case "auth/account-exists-with-different-credential":
        return "An account already exists with the same email address but different sign-in credentials.";
    default:
      return "An unexpected error occurred. Please try again.";
  }
};
