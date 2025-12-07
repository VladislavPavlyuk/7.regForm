interface FormFieldProps {
  id: string
  label: string
  type?: 'text' | 'password' | 'select' | 'radio' | 'checkbox'
  value: string | string[]
  onChange: (value: string | string[]) => void
  error?: string
  options?: { value: string; label: string }[]
  radioOptions?: { value: string; label: string }[]
  checkboxOptions?: { value: string; label: string }[]
  name?: string
}

const FormField = ({
  id,
  label,
  type = 'text',
  value,
  onChange,
  error,
  options,
  radioOptions,
  checkboxOptions,
  name
}: FormFieldProps) => {
  const renderInput = () => {
    switch (type) {
      case 'password':
      case 'text':
        return (
          <input
            type={type}
            id={id}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className={error ? 'error' : ''}
          />
        )

      case 'select':
        return (
          <select
            id={id}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className={error ? 'error' : ''}
          >
            {options?.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        )

      case 'radio':
        return (
          <div className="radio-group">
            {radioOptions?.map((option) => (
              <label key={option.value}>
                <input
                  type="radio"
                  name={name || id}
                  value={option.value}
                  checked={value === option.value}
                  onChange={(e) => onChange(e.target.value)}
                />
                {option.label}
              </label>
            ))}
          </div>
        )

      case 'checkbox': {
        const checkedValues = Array.isArray(value) ? value : []
        return (
          <div className="checkbox-group">
            {checkboxOptions?.map((option) => (
              <label key={option.value}>
                <input
                  type="checkbox"
                  name={name || id}
                  value={option.value}
                  checked={checkedValues.includes(option.value)}
                  onChange={(e) => {
                    const currentValues = Array.isArray(value) ? [...value] : []
                    if (e.target.checked) {
                      onChange([...currentValues, option.value])
                    } else {
                      onChange(currentValues.filter((v) => v !== option.value))
                    }
                  }}
                />
                {option.label}
              </label>
            ))}
          </div>
        )
      }

      default:
        return null
    }
  }

  return (
    <div className="form-group">
      {type === 'radio' || type === 'checkbox' ? (
        <label>{label}</label>
      ) : (
        <label htmlFor={id}>{label}</label>
      )}
      {renderInput()}
      {error && <span className="error-message">{error}</span>}
    </div>
  )
}

export default FormField

