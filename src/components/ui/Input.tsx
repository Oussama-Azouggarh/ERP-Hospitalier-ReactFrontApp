import React from 'react'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  leftIcon?: React.ReactNode
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, leftIcon, className = '', id, ...props }, ref) => {
    // Génère un id aléatoire si non fourni
    const inputId = id || `input-${Math.random().toString(36).substring(2, 9)}`

    return (
      <div className={`w-full ${className}`}>
        {label && (
          <label htmlFor={inputId} className="form-label">
            {label} 
            {props.required && <span className="text-danger ml-1">*</span>}
          </label>
        )}
        
        <div className="relative">
          {leftIcon && (
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-muted-color">
              {leftIcon}
            </div>
          )}
          
          <input
            id={inputId}
            ref={ref}
            className={`input ${error ? 'input-error' : ''} ${leftIcon ? 'pl-10' : ''}`}
            {...props}
          />
        </div>

        {error && (
          <p className="mt-1.5 text-xs text-danger font-medium animate-fade-in flex items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            {error}
          </p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'
