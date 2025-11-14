import { useState } from 'react';
import { Eye, EyeOff, CheckCircle, XCircle } from 'lucide-react';

const Input = ({ 
  label, 
  type = 'text', 
  value, 
  onChange, 
  error, 
  isValid,
  showValidation = false,
  ...props 
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      <div className="relative">
        <input
          type={isPassword && showPassword ? 'text' : type}
          value={value}
          onChange={onChange}
          className={`
            w-full px-4 py-3 border-2 rounded-xl transition-all duration-300
            focus:outline-none focus:ring-4 bg-white/80 backdrop-blur-sm
            ${error 
              ? 'border-red-400 focus:border-red-500 focus:ring-red-200' 
              : isValid && showValidation
              ? 'border-green-400 focus:border-green-500 focus:ring-green-200'
              : 'border-gray-300 focus:border-primary-500 focus:ring-primary-200'
            }
            ${isPassword ? 'pr-12' : ''}
          `}
          {...props}
        />
        
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        )}
        
        {showValidation && !isPassword && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            {isValid ? (
              <CheckCircle className="text-green-500" size={20} />
            ) : error ? (
              <XCircle className="text-red-500" size={20} />
            ) : null}
          </div>
        )}
      </div>
      
      {error && (
        <p className="text-red-500 text-sm flex items-center gap-1 animate-pulse">
          <XCircle size={16} />
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;