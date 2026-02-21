// src/components/payment/CheckoutForm.jsx
import React, { useState } from 'react';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { baseURL, BOOKING } from '../../constants/api';
import { toast } from 'react-toastify';
import { axiosInstance } from '../../constants/URL';
import { useNavigate } from 'react-router-dom';
// import { baseURL } from './../../constants/api';

// Card Element styling options
const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      color: '#32325d',
      // fontFamily: '"Helvetica Neue", Helvetica, sans-serif',
      fontSmoothing: 'antialiased',
      fontSize: '16px',
      '::placeholder': {
        color: '#5c7d9d',
      },
    },
    invalid: {
      color: '#fa755a',
      iconColor: '#fa755a',
    },
  },
  hidePostalCode: true,
};

const CheckoutForm = ({ bookingId,amount, currency = 'usd', onSuccess, onError }) => {
  const navigate = useNavigate();
  const stripe = useStripe();
  const elements = useElements();

  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [isCardComplete, setIsCardComplete] = useState(false);

const handleSubmit = async (event) => {
  event.preventDefault();
   if (!stripe || !elements) return;

    // اختار عنصر البطاقة
    const card = elements.getElement(CardElement);

    // توليد Token
    const { token, error } = await stripe.createToken(card);
    if (error) {
      console.error(error);
      alert(error.message);
      return;
    }
    else{
        console.log('Generated Token:', token.id);
        try{
          let response = axiosInstance.post(BOOKING.PAY_BOOKING(bookingId),token.id);
          console.log(response)
           toast.success("success Payment")
            navigate(`/paymentsuccess/${bookingId}`)
        }
        catch(error){
          console.log(error)
        }
      }
  
};

  const handleCardChange = (event) => {
    setIsCardComplete(event.complete);
    if (event.error) setErrorMessage(event.error.message);
    else setErrorMessage(null);
  };

  const formatAmount = (amount, currency) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: currency.toUpperCase() }).format(amount / 100);

  return (
    <form onSubmit={handleSubmit} className="checkout-form">
      <div className="amount-display">
        <span>Total:</span>
        <span className="amount">{formatAmount(amount, currency)}</span>
      </div>

      <div className="card-element-container">
        {/* <label htmlFor="card-element">Card Details</label> */}
        <CardElement id="card-element" options={CARD_ELEMENT_OPTIONS} onChange={handleCardChange}  />
      </div>

      {errorMessage && (
        <div className="error-message" role="alert">
          <span className="error-icon">⚠️</span>
          {errorMessage}
        </div>
      )}

      <button type="submit" disabled={!stripe || isProcessing || !isCardComplete} className="submit-button">
        {isProcessing ? (
          <>
            <span className="spinner"></span>
            Processing...
          </>
        ) : (
          `Pay ${formatAmount(amount, currency)}`
        )}
      </button>

      <div className="security-badge">
        <span className="lock-icon">🔒</span>
        <span style={{ color: "rgba(0,0,0,0.6)" }}>Secured by Stripe</span>
      </div>
    </form>
  );
};

export default CheckoutForm;


