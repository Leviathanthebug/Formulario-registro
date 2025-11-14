import { useState } from 'react';
import { useFormValidation } from '../../hooks/useFormValidation';
import Input from '../ui/Input';
import Button from '../ui/Button';
import Alert from '../ui/Alert';
import { User, Mail, Lock, Sparkles } from 'lucide-react';

const RegisterForm = () => {
  const {
    formData,
    errors,
    touched,
    handleChange,
    handleBlur,
    isFormValid,
    setFormData
  } = useFormValidation();

  const [isLoading, setIsLoading] = useState(false);
  const [alert, setAlert] = useState({ show: false, type: '', message: '' });

  const showAlert = (type, message) => {
    setAlert({ show: true, type, message });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!isFormValid) return;

    setIsLoading(true);

    // Simular registro
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      showAlert('success', `¡Registro exitoso! ¡Bienvenido, ${formData.username}!`);
      
      // Reset form
      setFormData({
        username: '',
        email: '',
        password: ''
      });
    } catch (error) {
      showAlert('error', 'Error en el registro. Inténtalo de nuevo.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
   <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-blue-900 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
   
        <div className="bg-gray-800/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-600/30 p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="relative inline-block">
              <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center shadow-lg mx-auto mb-4 animate-float">
                <Sparkles className="text-white" size={28} />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full animate-glow"></div>
            </div>
            <h1 className="text-3xl font-bold text-white">
              Crear Cuenta
            </h1>
            <p className="text-gray-300 mt-2">
              Únete a nuestra plataforma
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Nombre de Usuario"
              name="username"
              type="text"
              value={formData.username}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.username && errors.username}
              isValid={touched.username && !errors.username}
              showValidation={touched.username}
              placeholder="Ingresa tu nombre de usuario"
            />

            <Input
              label="Correo Electrónico"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.email && errors.email}
              isValid={touched.email && !errors.email}
              showValidation={touched.email}
              placeholder="tu@email.com"
            />

            <Input
              label="Contraseña"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.password && errors.password}
              isValid={touched.password && !errors.password}
              showValidation={touched.password}
              placeholder="Crea una contraseña segura"
            />

            <Button
              type="submit"
              disabled={!isFormValid || isLoading}
              loading={isLoading}
              className="w-full py-4 text-lg shadow-lg hover:shadow-xl transition-all duration-300"
            >
              {isLoading ? 'Creando cuenta...' : 'Registrarse'}
            </Button>
          </form>

          {/* Información de la contraseña */}
          <div className="mt-6 p-4 bg-blue-900/50 rounded-xl border border-blue-700">
            <p className="text-sm text-blue-300">
              <strong>Requisitos de contraseña:</strong> Mínimo 6 caracteres, una mayúscula y un número.
            </p>
          </div>
        </div>
      </div>

      {/* Alertas */}
      {alert.show && (
        <Alert
          type={alert.type}
          message={alert.message}
          onClose={() => setAlert({ show: false, type: '', message: '' })}
        />
      )}
    </div>
  );
};

export default RegisterForm;