import React from 'react';
import styles from './FileInput.module.css';

const FileInput = ({
  label,
  name,
  onChange,
  accept,
  required = false,
  error,
  className = '',
  ...props
}) => {
  return (
    <div className={`${styles.fileInputGroup} ${className}`}>
      {label && (
        <label htmlFor={name} className={styles.label}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </label>
      )}
      <div className={styles.fileInputWrapper}>
        <input
          type="file"
          id={name}
          name={name}
          onChange={onChange}
          accept={accept}
          required={required}
          className={`${styles.fileInput} ${error ? styles.error : ''}`}
          {...props}
        />
        <label htmlFor={name} className={styles.fileInputLabel}>
          Escolher arquivo
        </label>
      </div>
      {error && <span className={styles.errorMessage}>{error}</span>}
    </div>
  );
};

export default FileInput;

