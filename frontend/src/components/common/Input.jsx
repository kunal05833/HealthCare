import React from 'react';

const Input = ({ 
  label, 
  type = 'text', 
  placeholder, 
  value, 
  onChange, 
  icon: Icon, 
  error,
  required = false,
  disabled = false,
  name
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <Icon 
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" 
            size={20} 
          />
        )}
        <input
          type={type}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className={`
            w-full 
            ${Icon ? 'pl-10' : 'pl-4'} 
            pr-4 py-3 
            rounded-xl 
            border-2 
            ${error ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'} 
            bg-white dark:bg-gray-800 
            text-gray-900 dark:text-gray-100 
            focus:border-blue-500 
            focus:outline-none 
            transition-all
            disabled:opacity-50 disabled:cursor-not-allowed
          `}
        />
      </div>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default Input;