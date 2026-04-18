import { useEffect, useRef, useState } from 'react'

export function useLocalStorage<T>(key: string, initialValue: T) {
  const skipNextWrite = useRef(false)
  const [value, setValue] = useState<T>(() => {
    try {
      const rawValue = window.localStorage.getItem(key)
      return rawValue ? (JSON.parse(rawValue) as T) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    if (skipNextWrite.current) {
      skipNextWrite.current = false
      return
    }

    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Ignore storage errors so the quiz still works in restricted browsers.
    }
  }, [key, value])

  const removeValue = () => {
    try {
      window.localStorage.removeItem(key)
    } catch {
      // Ignore storage errors so the quiz still works in restricted browsers.
    }
    skipNextWrite.current = true
    setValue(initialValue)
  }

  return { value, setValue, removeValue }
}
