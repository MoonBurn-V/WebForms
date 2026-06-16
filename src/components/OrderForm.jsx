import { useState } from 'react'
import { Container, Form, FloatingLabel } from 'react-bootstrap'
import '../styles/OrderForm.css'

const PICKUP_POINTS = {
  'Москва': 'ул. Филиппова 15',
  'Пермь': 'ул. Радиальная 17'
}

const PACKAGING_OPTIONS = [
  { id: 1, name: 'Пакет', price: 1, maxWeight: 100 },
  { id: 2, name: 'Конверт', price: 5, maxWeight: 500 },
  { id: 3, name: 'Коробка XS', price: 20, maxWeight: 500 },
  { id: 4, name: 'Коробка S', price: 50, maxWeight: 2000 },
  { id: 5, name: 'Коробка M', price: 100, maxWeight: 5000 },
  { id: 6, name: 'Коробка L', price: 150, maxWeight: 12000 },
  { id: 7, name: 'Коробка XL', price: 200, maxWeight: 18000 }
]

const TARIFFS = [
  { id: 'standard', name: 'Стандарт', price: 0 },
  { id: 'advanced', name: 'Продвинутый', price: 400 },
  { id: 'express', name: 'Экспресс', price: 800 }
]

const PRICE_PER_GRAM = 1

function OrderForm() {
  const [city, setCity] = useState('')
  const [pickupPoint, setPickupPoint] = useState('')
  const [weight, setWeight] = useState('')
  const [packaging, setPackaging] = useState('')
  const [tariff, setTariff] = useState('standard')
  const [senderName, setSenderName] = useState('')
  const [senderPhone, setSenderPhone] = useState('')
  const [recipientName, setRecipientName] = useState('')
  const [recipientPhone, setRecipientPhone] = useState('')

  const handleCityChange = (e) => {
    const selectedCity = e.target.value
    setCity(selectedCity)
    setPickupPoint('')
  }

  const handleWeightChange = (e) => {
    const newWeight = e.target.value
    setWeight(newWeight)
    // Сбрасываем выбор упаковки при изменении веса
    setPackaging('')
  }

  const getTotalCost = () => {
    if (!weight || !packaging) {
      return 0
    }

    const weightNum = parseFloat(weight)
    const selectedPackaging = PACKAGING_OPTIONS.find(p => p.id === parseInt(packaging))
    const selectedTariff = TARIFFS.find(t => t.id === tariff)

    if (!selectedPackaging || !selectedTariff) {
      return 0
    }

    const weightCost = weightNum * PRICE_PER_GRAM
    const packagingCost = selectedPackaging.price
    const tariffCost = selectedTariff.price

    return weightCost + packagingCost + tariffCost
  }

  const getAvailablePackaging = () => {
    if (!weight) {
      return []
    }
    const weightNum = parseFloat(weight)
    return PACKAGING_OPTIONS.filter(pkg => pkg.maxWeight >= weightNum)
  }

  const handleAddOrder = (e) => {
    e.preventDefault()
    
    if (!city || !pickupPoint || !weight || !packaging || !senderName || !senderPhone || !recipientName || !recipientPhone) {
      alert('Пожалуйста, заполните все поля')
      return
    }

    const selectedPackaging = PACKAGING_OPTIONS.find(p => p.id === parseInt(packaging))
    const totalCost = getTotalCost()
    
    const orderData = {
      city,
      pickupPoint,
      weight: parseFloat(weight),
      packaging: selectedPackaging.name,
      tariff,
      senderName,
      senderPhone,
      recipientName,
      recipientPhone,
      cost: totalCost
    }

    console.log('Заказ создан:', orderData)
    alert('Заказ успешно добавлен!')
    
    // Очистка формы
    setCity('')
    setPickupPoint('')
    setWeight('')
    setPackaging('')
    setTariff('standard')
    setSenderName('')
    setSenderPhone('')
    setRecipientName('')
    setRecipientPhone('')
  }

  return (
    <Container className="order-form-container">
      <div className="order-form-wrapper">
        <h2 className="form-title">Создание заказа</h2>

        <form onSubmit={handleAddOrder} className="order-form">
          {/* City Selection */}
          <FloatingLabel
            controlId="city"
            className="mb-3"
          >
            <Form.Select
              value={city}
              onChange={handleCityChange}
              required
            >
              <option value="" hidden>Выберите город</option>
              <option value="Москва">Москва</option>
              <option value="Пермь">Пермь</option>
            </Form.Select>
          </FloatingLabel>

          {/* Pickup Point Selection */}
          <FloatingLabel
            controlId="pickupPoint"
            className="mb-3"
          >
            <Form.Select
              value={pickupPoint}
              onChange={(e) => setPickupPoint(e.target.value)}
              disabled={!city}
              required
            >
              <option value="" hidden>Выберите пункт выдачи</option>
              {city && (
                <option value={PICKUP_POINTS[city]}>
                  {PICKUP_POINTS[city]}
                </option>
              )}
            </Form.Select>
          </FloatingLabel>

          {/* Weight Input */}
          <FloatingLabel
            controlId="weight"
            label="Вес посылки (г)"
            className="mb-3"
          >
            <Form.Control
              type="number"
              value={weight}
              onChange={handleWeightChange}
              placeholder="Введите вес посылки"
              min="1"
              required
            />
          </FloatingLabel>

          {/* Packaging Selection */}
          <FloatingLabel
            controlId="packaging"
            className="mb-3"
          >
            <Form.Select
              value={packaging}
              onChange={(e) => setPackaging(e.target.value)}
              disabled={!weight}
              required
            >
              <option value="" hidden>Выберите упаковку</option>
              {getAvailablePackaging().map(pkg => (
                <option key={pkg.id} value={pkg.id}>
                  {pkg.name} – {pkg.price}р – до {pkg.maxWeight}г
                </option>
              ))}
            </Form.Select>
          </FloatingLabel>

          {/* Tariff Selection */}
          <div className="form-group tariff-group">
            <label className="tariff-label">Выберите тариф</label>
            <div className="tariff-options">
              {TARIFFS.map(tariffOption => (
                <Form.Check
                  key={tariffOption.id}
                  type="radio"
                  id={tariffOption.id}
                  label={tariffOption.name}
                  name="tariff"
                  value={tariffOption.id}
                  checked={tariff === tariffOption.id}
                  onChange={(e) => setTariff(e.target.value)}
                  className="tariff-radio"
                />
              ))}
            </div>
          </div>

          {/* Sender Information */}
          <FloatingLabel
            controlId="senderName"
            label="ФИО отправителя"
            className="mb-3"
          >
            <Form.Control
              type="text"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder="Введите ФИО отправителя"
              required
            />
          </FloatingLabel>

          <FloatingLabel
            controlId="senderPhone"
            label="Номер телефона отправителя"
            className="mb-3"
          >
            <Form.Control
              type="tel"
              value={senderPhone}
              onChange={(e) => setSenderPhone(e.target.value)}
              placeholder="Введите номер телефона отправителя"
              required
            />
          </FloatingLabel>

          {/* Recipient Information */}
          <FloatingLabel
            controlId="recipientName"
            label="ФИО получателя"
            className="mb-3"
          >
            <Form.Control
              type="text"
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
              placeholder="Введите ФИО получателя"
              required
            />
          </FloatingLabel>

          <FloatingLabel
            controlId="recipientPhone"
            label="Номер телефона получателя"
            className="mb-3"
          >
            <Form.Control
              type="tel"
              value={recipientPhone}
              onChange={(e) => setRecipientPhone(e.target.value)}
              placeholder="Введите номер телефона получателя"
              required
            />
          </FloatingLabel>

          {/* Total Cost */}
          {packaging && (
            <div className="form-group total-cost">
              <h4>Итоговая стоимость: <span className="cost-value">{getTotalCost().toFixed(2)}</span> ₽</h4>
            </div>
          )}

          {/* Submit Button */}
          <button type="submit" className="submit-btn">Добавить заказ</button>
        </form>
      </div>
    </Container>
  )
}

export default OrderForm
