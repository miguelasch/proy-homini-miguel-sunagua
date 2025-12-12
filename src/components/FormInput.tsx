import './FormInput.css'

interface FormInputProps {
  label: string
  name: string
  type?: 'text' | 'email' | 'tel' | 'number' | 'textarea'
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  placeholder?: string
  required?: boolean
  error?: string
}

export default function FormInput({
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  required,
  error
}: FormInputProps) {
  return (
    <div className="form-input-group">
      <label htmlFor={name}>{label} {required && <span className="required">*</span>}</label>
      {type === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className={error ? 'error' : ''}
        ></textarea>
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className={error ? 'error' : ''}
        />
      )}
      {error && <span className="error-message">{error}</span>}
    </div>
  )
}
