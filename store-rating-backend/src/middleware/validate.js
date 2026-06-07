const validateName = (name) => {
  if (!name) return 'Name is required';
  if (name.length < 20) return 'Name must be at least 20 characters';
  if (name.length > 60) return 'Name must be at most 60 characters';
  return null;
};

const validateEmail = (email) => {
  if (!email) return 'Email is required';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Invalid email format';
  return null;
};

const validatePassword = (password) => {
  if (!password) return 'Password is required';
  if (password.length < 8 || password.length > 16) return 'Password must be 8–16 characters';
  if (!/[A-Z]/.test(password)) return 'Password must include at least one uppercase letter';
  if (!/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password)) return 'Password must include at least one special character';
  return null;
};

const validateAddress = (address) => {
  if (!address) return 'Address is required';
  if (address.length > 400) return 'Address must be at most 400 characters';
  return null;
};

const validateSignup = (req, res, next) => {
  const { name, email, password, address } = req.body;
  const errors = {};
  const nameErr = validateName(name);
  const emailErr = validateEmail(email);
  const passErr = validatePassword(password);
  const addrErr = validateAddress(address);
  if (nameErr) errors.name = nameErr;
  if (emailErr) errors.email = emailErr;
  if (passErr) errors.password = passErr;
  if (addrErr) errors.address = addrErr;
  if (Object.keys(errors).length) return res.status(400).json({ message: Object.values(errors)[0], errors });
  next();
};

const validateUserCreate = (req, res, next) => {
  const { name, email, password, address } = req.body;
  const errors = {};
  const nameErr = validateName(name);
  const emailErr = validateEmail(email);
  const passErr = validatePassword(password);
  const addrErr = validateAddress(address);
  if (nameErr) errors.name = nameErr;
  if (emailErr) errors.email = emailErr;
  if (passErr) errors.password = passErr;
  if (addrErr) errors.address = addrErr;
  if (Object.keys(errors).length) return res.status(400).json({ message: Object.values(errors)[0], errors });
  next();
};

const validateStoreCreate = (req, res, next) => {
  const { name, email, address } = req.body;
  const errors = {};
  const nameErr = validateName(name);
  const emailErr = validateEmail(email);
  const addrErr = validateAddress(address);
  if (nameErr) errors.name = nameErr;
  if (emailErr) errors.email = emailErr;
  if (addrErr) errors.address = addrErr;
  if (Object.keys(errors).length) return res.status(400).json({ message: Object.values(errors)[0], errors });
  next();
};

module.exports = { validateSignup, validateUserCreate, validateStoreCreate, validatePassword };
