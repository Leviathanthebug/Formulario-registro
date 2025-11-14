import { useState, useCallback } from 'react';
import { validateEmail, validatePassword, validateUsername } from '../utils/validators';

export const useFormValidation = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });

  const [errors, setErrors] = useState({
    username: '',
    email: '',
    password: ''
  });

  const [touched, setTouched] = useState({
    username: false,
    email: false,
    password: false
  });

  const validateField = useCallback((name, value) => {
    let error = '';

    switch (name) {
      case 'username':
        error = validateUsername(value);
        break;
      case 'email':
        error = validateEmail(value);
        break;
      case 'password':
        error = validatePassword(value);
        break;
      default:
        break;
    }

    return error;
  }, []);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (touched[name]) {
      const error = validateField(name, value);
      setErrors(prev => ({
        ...prev,
        [name]: error
      }));
    }
  }, [touched, validateField]);

  const handleBlur = useCallback((e) => {
    const { name, value } = e.target;
    
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));

    const error = validateField(name, value);
    setErrors(prev => ({
      ...prev,
      [name]: error
    }));
  }, [validateField]);

  const isFormValid = () => {
    return Object.values(errors).every(error => error === '') && 
           Object.values(formData).every(value => value.trim() !== '');
  };

  return {
    formData,
    errors,
    touched,
    handleChange,
    handleBlur,
    isFormValid: isFormValid(),
    setFormData
  };
};