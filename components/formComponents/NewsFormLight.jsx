"use client"

import React, { useState } from 'react'
import Button from './Button'

import './NewsFormLight.scss'

const NewsFormLight = () => {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    setSuccess(false)

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!email.trim()) {
      setError('Wpisz adres e-mail.')
      return
    }

    if (!emailRegex.test(email)) {
      setError('Wpisz poprawny adres e-mail.')
      return
    }

    setSuccess(true)
    setEmail('')
  }

  return (
    <form className="news-form-light" onSubmit={handleSubmit} noValidate>
      <div className="news-form-light__group">
        <input
          type="email"
          className="news-form-light__input"
          placeholder="Twój adres e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {/* Przycisk ciemny (bez propsa light) */}
        <Button dark type="submit">Zapisz się</Button>
      </div>

      {error && <span className="news-form-light__error">{error}</span>}
      {success && <span className="news-form-light__success">Adres został zapisany.</span>}
    </form>
  )
}

export default NewsFormLight