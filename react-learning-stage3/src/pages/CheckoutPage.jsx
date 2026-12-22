import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import styles from './CheckoutPage.module.css';

const CheckoutPage = () => {
  const { cart, handleClearCart } = useCart();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    comment: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price * item.count, 0);

  const formatPhone = (value) => {
    // Убираем всё, кроме цифр
    const digits = value.replace(/\D/g, '');
    
    // Если первая цифра 7 или 8, убираем её (добавим +7 автоматически)
    let cleaned = digits;
    if (digits.startsWith('7') || digits.startsWith('8')) {
      cleaned = digits.slice(1);
    }
    
    // Ограничиваем до 10 цифр (код + номер)
    cleaned = cleaned.slice(0, 10);
    
    // Форматируем
    let formatted = '+7';
    if (cleaned.length > 0) {
      formatted += ` (${cleaned.slice(0, 3)}`;
    }
    if (cleaned.length >= 3) {
      formatted += `) ${cleaned.slice(3, 6)}`;
    }
    if (cleaned.length >= 6) {
      formatted += `-${cleaned.slice(6, 8)}`;
    }
    if (cleaned.length >= 8) {
      formatted += `-${cleaned.slice(8, 10)}`;
    }
    
    return formatted;
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Введите имя';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Имя должно содержать минимум 2 символа';
    }

    if (!formData.phone) {
      newErrors.phone = 'Введите телефон';
    } else if (formData.phone.replace(/\D/g, '').length < 11) {
      newErrors.phone = 'Введите корректный номер телефона';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      newErrors.email = 'Введите email';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Введите корректный email';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'Введите адрес доставки';
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Если это телефон — форматируем
    if (name === 'phone') {
      const formatted = formatPhone(value);
      setFormData((prev) => ({ ...prev, [name]: formatted }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
    
    // Убираем ошибку поля при изменении
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      handleClearCart();
      setIsSubmitted(true);
    }
  };

  // 1. Заказ оформлен
  if (isSubmitted) {
    return (
      <section className={styles.checkout}>
        <div className="container">
          <h1>Оформление заказа</h1>
          <div className={styles.success}>
            <h2>✅ Заказ оформлен!</h2>
            <p>Мы свяжемся с вами в ближайшее время для подтверждения.</p>
            <Link to="/catalog" className={styles.backLink}>
              ← Вернуться в каталог
            </Link>
          </div>
        </div>
      </section>
    );
  }

  // 2. Корзина пуста
  if (cart.length === 0) {
    return (
      <section className={styles.checkout}>
        <div className="container">
          <h1>Оформление заказа</h1>
          <p className={styles.empty}>Корзина пуста</p>
          <Link to="/catalog" className={styles.backLink}>
            ← Перейти в каталог
          </Link>
        </div>
      </section>
    );
  }

  // 3. Основная форма
  return (
    <section className={styles.checkout}>
      <div className="container">
        <h1>Оформление заказа</h1>

        {/* Сводка заказа */}
        <div className={styles.orderSummary}>
          <h2>Ваш заказ</h2>

          <div className={styles.items}>
            {cart.map((item) => (
              <div key={item.id} className={styles.item}>
                <div className={styles.itemInfo}>
                  <h3>{item.name}</h3>
                  <p className={styles.quantity}>
                    {item.count} шт. × {item.price} руб.
                  </p>
                </div>
                <div className={styles.itemTotal}>
                  {item.price * item.count} руб.
                </div>
              </div>
            ))}
          </div>

          <div className={styles.total}>
            <span>Итого:</span>
            <span className={styles.totalPrice}>{total} руб.</span>
          </div>
        </div>

        {/* Форма */}
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <h2>Данные для доставки</h2>

          <div className={styles.field}>
            <label htmlFor="name">Имя *</label>
            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              className={errors.name ? styles.inputError : ''}
            />
            {errors.name && <span className={styles.errorText}>{errors.name}</span>}
          </div>

          <div className={styles.field}>
            <label htmlFor="phone">Телефон *</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="+7 (___) ___-__-__"
              value={formData.phone}
              onChange={handleChange}
              className={errors.phone ? styles.inputError : ''}
            />
            {errors.phone && <span className={styles.errorText}>{errors.phone}</span>}
          </div>

          <div className={styles.field}>
            <label htmlFor="email">Email *</label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? styles.inputError : ''}
            />
            {errors.email && <span className={styles.errorText}>{errors.email}</span>}
          </div>

          <div className={styles.field}>
            <label htmlFor="address">Адрес доставки *</label>
            <input
              id="address"
              name="address"
              type="text"
              value={formData.address}
              onChange={handleChange}
              className={errors.address ? styles.inputError : ''}
            />
            {errors.address && (
              <span className={styles.errorText}>{errors.address}</span>
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor="comment">Комментарий к заказу</label>
            <textarea
              id="comment"
              name="comment"
              rows={3}
              value={formData.comment}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className={styles.submitBtn}>
            Оформить заказ
          </button>
        </form>

        <Link to="/cart" className={styles.backLink}>
          ← Вернуться в корзину
        </Link>
      </div>
    </section>
  );
};

export default CheckoutPage;