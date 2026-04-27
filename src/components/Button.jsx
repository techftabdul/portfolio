import { forwardRef } from 'react';

const Button = forwardRef(({ 
  children, 
  variant = 'primary', 
  isLoading, 
  icon: Icon, 
  className = '', 
  ...props 
}, ref) => {
  const baseClasses = "inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-md group disabled:opacity-70 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-black dark:hover:bg-gray-200",
    secondary: "bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-700",
    outline: "border-2 border-gray-900 dark:border-white text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-900"
  };

  return (
    <button 
      ref={ref}
      className={`${baseClasses} ${variants[variant]} ${className}`}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? (
        <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : null}
      {!isLoading && children}
      {!isLoading && Icon && (
        <Icon size={20} className="group-hover:translate-x-1 transition-transform" />
      )}
    </button>
  );
});

Button.displayName = 'Button';
export default Button;
