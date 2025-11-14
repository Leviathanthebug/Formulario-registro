const Button = ({ 
  children, 
  variant = 'primary', 
  disabled = false, 
  loading = false,
  className = '',
  ...props 
}) => {
  const baseStyles = 'px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform focus:outline-none focus:ring-4';
  
  const variants = {
    primary: `bg-gradient-to-r from-primary-500 to-primary-600 text-white hover:from-primary-600 hover:to-primary-700 shadow-lg hover:shadow-xl hover:scale-105 ${
      disabled ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-primary-500/25'
    }`,
    disabled: 'bg-gray-400 text-gray-200 cursor-not-allowed opacity-60'
  };

  return (
    <button
      className={`${baseStyles} ${variants[disabled ? 'disabled' : variant]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <div className="flex items-center justify-center">
          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
          Procesando...
        </div>
      ) : (
        children
      )}
    </button>
  );
};

export default Button;