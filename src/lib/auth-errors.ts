
export const getAuthErrorMessage = (code: string): string => {
  switch (code) {
    case "auth/email-already-in-use":
      return "This email is already registered with an account.";
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Invalid email or password. Please try again.";
    case "auth/weak-password":
      return "Password must be at least 6 characters.";
    case "auth/popup-closed-by-user":
      return "Google sign-in was cancelled.";
    case "auth/unauthorized-domain":
      return "This domain is not authorized for sign-in. Please add 'localhost' to the authorized domains in your Firebase project settings.";
    case "auth/firebase-app-check-token-is-invalid":
      return "App Check is blocking this request. Please check your Firebase project's App Check settings to ensure enforcement is not blocking development.";
    default:
      return "An unexpected error occurred. Please try again.";
  }
};
