import React from 'react';
import styles from './Select.module.css';

const Select = ({
  label,
  name,
  value,
  onChange,
  options = [],
  required = false,
  error,
  className = '',
  placeholder = 'Selecione uma opção',
  ...props
}) => {
  return (
    <div className={`${styles.selectGroup} ${className}`}>
      {label && (
        <label htmlFor={name} className={styles.label}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </label>
      )}
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className={`${styles.select} ${error ? styles.error : ''}`}
        {...props}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <span className={styles.errorMessage}>{error}</span>}
    </div>
  );
};

export default Select;

