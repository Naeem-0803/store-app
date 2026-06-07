export const validators = {
  name: (value) => {
    if (!value) return 'Name is required';
    if (value.length < 20) return 'Name must be at least 20 characters';
    if (value.length > 60) return 'Name must be at most 60 characters';
    return '';
  },
  email: (value) => {
    if (!value) return 'Email is required';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) return 'Enter a valid email address';
    return '';
  },
  password: (value) => {
    if (!value) return 'Password is required';
    if (value.length < 8) return 'Password must be at least 8 characters';
    if (value.length > 16) return 'Password must be at most 16 characters';
    if (!/[A-Z]/.test(value)) return 'Password must include at least one uppercase letter';
    if (!/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(value))
      return 'Password must include at least one special character';
    return '';
  },
  address: (value) => {
    if (!value) return 'Address is required';
    if (value.length > 400) return 'Address must be at most 400 characters';
    return '';
  },
  rating: (value) => {
    const num = Number(value);
    if (!value) return 'Rating is required';
    if (num < 1 || num > 5) return 'Rating must be between 1 and 5';
    return '';
  },
};

export const validateForm = (fields) => {
  const errors = {};
  let isValid = true;
  for (const [field, value] of Object.entries(fields)) {
    if (validators[field]) {
      const error = validators[field](value);
      if (error) {
        errors[field] = error;
        isValid = false;
      }
    }
  }
  return { errors, isValid };
};
