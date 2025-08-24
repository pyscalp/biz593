// src/components/FormField.jsx
import React from 'react';
import { cn } from '../utils/helpers';

/**
 * @typedef {Object} FormFieldProps
 * @property {string} name - The name attribute for the input/textarea.
 * @property {string} label - The label text for the field.
 * @property {string} [type='text'] - The type of the input field (e.g., 'text', 'email', 'password'). If 'textarea', a textarea element will be rendered.
 * @property {string} [placeholder=''] - The placeholder text for the input/textarea.
 * @property {boolean} [required=false] - Whether the field is required.
 * @property {string} [error=''] - Error message to display if validation fails.
 * @property {import('react-hook-form').UseFormRegisterReturn} register - The register function from React Hook Form.
 */

/**
 * Reusable FormField component for React Hook Form.
 * @param {FormFieldProps} props - The props for the FormField component.
 * @returns {JSX.Element} The FormField component.
 */
function FormField({ name, label, type = 'text', placeholder = '', required = false, error = '', register }) {
  const inputClasses = cn(
    'mt-1 block w-full px-4 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2',
    error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-accent focus:border-accent',
    'transition-colors duration-200'
  );

  return (
    <div className="mb-4">
      <label htmlFor={name} className="block text-sm font-medium text-text mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {type === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          placeholder={placeholder}
          rows={4}
          className={inputClasses}
          {...register}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          className={inputClasses}
          {...register}
        />
      )}
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}

export default FormField;