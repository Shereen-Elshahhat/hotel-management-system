// src/components/payment/StripeProvider.jsx
import React from 'react';
import { Elements } from '@stripe/react-stripe-js';
import stripePromise from '../../lib/stripe';

const StripeProvider = ({ children, options }) => {
  const defaultOptions = {
    appearance: {
      theme: 'stripe',
      variables: {
        colorPrimary: '#0066cc',
        colorBackground: '#ffffff',
        colorText: '#333333',
        fontFamily: 'system-ui, sans-serif',
        borderRadius: '8px',
      },
    },
    ...options,
  };

  return (
    <Elements stripe={stripePromise} options={defaultOptions}>
      {children}
    </Elements>
  );
};

export default StripeProvider;


// import { Elements } from "@stripe/react-stripe-js";
// import { loadStripe } from "@stripe/stripe-js";

// const stripePromise = loadStripe("pk_test_51T1FCA2KgyAOsu9QrPFpHQD2UQpaLSM8RXIo2bQ3SjrVYz733nckAJYN2ojeZzqhQVsPhmpDOP7XDyS3iphO7YL600PhBtPiEG");

// <Elements stripe={stripePromise}>
//    <CheckoutForm />
// </Elements>