// Form validation and helper utilities

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export const validatePhone = (phone) => {
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/
  return phoneRegex.test(phone.replace(/\s/g, ''))
}

export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input
  return input.trim().replace(/[<>]/g, '')
}

export const createFormData = (initialData) => {
  const sanitized = {}
  Object.keys(initialData).forEach(key => {
    sanitized[key] = sanitizeInput(initialData[key])
  })
  return sanitized
}

export const resetForm = (setFormData, initialState) => {
  setFormData(initialState)
}