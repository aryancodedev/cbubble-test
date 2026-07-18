// Google Apps Script Web App URL
// Replace this with your deployed Apps Script URL
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwJWD8NbXrE9sA0U6i8JmyxA2Jki3Z4ilx1mA9X4ZVpDPPNhrGnKeORG20sajEk07ZB/exec'

import { useState, useCallback } from 'react'

function generateId() {
  return 'CB-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).substring(2, 6).toUpperCase()
}

export default function useSubmitForm() {
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState(null)

  const submit = useCallback(async (data) => {
    if (isLoading) return false

    setIsLoading(true)
    setError(null)

    const payload = {
      responseId: generateId(),
      timestamp: new Date().toISOString(),
      fullName: data.fullName,
      location: data.location,
      usage: data.usage,
      preference: data.preference,
      whatsapp: data.whatsapp || '',
      email: data.email || '',
    }

    try {
      const response = await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', // Google Apps Script requires no-cors for cross-origin
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      // With no-cors, response is opaque — we assume success if no error thrown
      setIsSuccess(true)
      setIsLoading(false)
      return true
    } catch (err) {
      setError('Something went wrong. Please check your connection and try again.')
      setIsLoading(false)
      return false
    }
  }, [isLoading])

  return { submit, isLoading, isSuccess, error }
}
