import { useState } from 'react'
import { FloatingLabel, Form, Container } from 'react-bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css'
import '../styles/LoginPage.css'

function LoginPage({ onLoginSuccess }) {
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (phone && password) {
      console.log('Телефон:', phone)
      console.log('Пароль:', password)
      onLoginSuccess()
    }
  }

  return (
    <Container className="d-flex justify-content-center align-items-center min-vh-100">
      <form className="auth-form" onSubmit={handleSubmit} style={{ width: '100%', maxWidth: '400px' }}>
        <h2 className="text-center mb-4">Авторизация</h2>
        
        <FloatingLabel
          controlId="phone"
          label="Номер телефона"
          className="mb-3"
        >
          <Form.Control
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Номер телефона"
            required
          />
        </FloatingLabel>

        <FloatingLabel
          controlId="password"
          label="Пароль"
          className="mb-3"
        >
          <Form.Control
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Пароль"
            required
          />
        </FloatingLabel>

        <button type="submit" className="submit-btn">Войти</button>
      </form>
    </Container>
  )
}

export default LoginPage
