export const validateEmail = (email: string): boolean => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePhone = (phone: string): boolean => {
  // Must start with +91 and have exactly 10 digits after that
  const re = /^\+91\d{10}$/;
  return re.test(phone);
};

export const validatePassword = (password: string): boolean => {
  return password.length >= 8;
};