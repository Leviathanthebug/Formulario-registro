export const validateUsername = (username) => {
  if (!username.trim()) {
    return 'El nombre de usuario es requerido';
  }
  if (username.length < 3) {
    return 'El nombre debe tener al menos 3 caracteres';
  }
  if (!/^[a-zA-Z0-9_]+$/.test(username)) {
    return 'Solo se permiten letras, números y guiones bajos';
  }
  return '';
};

export const validateEmail = (email) => {
  if (!email.trim()) {
    return 'El correo electrónico es requerido';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return 'Por favor ingresa un correo electrónico válido';
  }
  return '';
};

export const validatePassword = (password) => {
  if (!password) {
    return 'La contraseña es requerida';
  }
  if (password.length < 6) {
    return 'La contraseña debe tener al menos 6 caracteres';
  }
  if (!/(?=.*[A-Z])/.test(password)) {
    return 'La contraseña debe contener al menos una letra mayúscula';
  }
  if (!/(?=.*\d)/.test(password)) {
    return 'La contraseña debe contener al menos un número';
  }
  return '';
};