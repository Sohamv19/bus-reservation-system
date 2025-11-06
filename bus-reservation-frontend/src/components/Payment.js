import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import api from '../services/api';
import './Payment.css';

const Payment = () => {
  const { bookingId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [booking, setBooking] = useState(null);
  const [amount, setAmount] = useState(searchParams.get('amount') || 0);
  const [loading, setLoading] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('card');

  const [cardDetails, setCardDetails] = useState({
    cardNumber: '4111111111111111',
    expiry: '12/25',
    cvv: '123',
    cardholderName: 'TEST USER'
  });

  const handlePayment = async () => {
    if (!cardDetails.cardNumber || !cardDetails.expiry || !cardDetails.cvv || !cardDetails.cardholderName) {
      alert('Please fill all card details');
      return;
    }

    setProcessing(true);

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    try {
      // Mock success response (90% success)
      const isSuccess = Math.random() < 0.9;

      if (isSuccess) {
        const paymentData = {
          bookingId: parseInt(bookingId),
          amount: parseFloat(amount),
          paymentMethod: paymentMethod,
          transactionId: 'TXN' + Date.now(),
          status: 'SUCCESS'
        };

        await api.post('/payment', paymentData);

        setPaymentStatus('SUCCESS');
        setTimeout(() => {
          navigate('/booking-success/' + bookingId);
        }, 2000);
      } else {
        setPaymentStatus('FAILED');
      }
    } catch (error) {
      console.error('Payment error:', error);
      setPaymentStatus('FAILED');
    } finally {
      setProcessing(false);
    }
  };

  if (paymentStatus === 'SUCCESS') {
    return (
      <div className="payment-container">
        <div className="success-animation">
          <div className="checkmark">✓</div>
          <h2>Payment Successful!</h2>
          <p>Your booking has been confirmed.</p>
          <p className="amount">Amount Paid: ₹{amount}</p>
        </div>
      </div>
    );
  }

  if (paymentStatus === 'FAILED') {
    return (
      <div className="payment-container">
        <div className="failed-animation">
          <div className="cross">✕</div>
          <h2>Payment Failed!</h2>
          <p>Please try again or use a different payment method.</p>
          <button onClick={() => setPaymentStatus(null)} className="retry-btn">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-container">
      <div className="payment-wrapper">
        <div className="payment-header">
          <h1>💳 Complete Payment</h1>
          <p>Secure payment with encryption</p>
        </div>

        <div className="payment-content">
          {/* Order Summary */}
          <div className="order-summary">
            <h3>Order Summary</h3>
            <div className="summary-item">
              <span>Booking ID</span>
              <strong>#{bookingId}</strong>
            </div>
            <div className="summary-item">
              <span>Total Amount</span>
              <strong className="amount">₹{amount}</strong>
            </div>
            <div className="summary-divider"></div>
            <div className="payment-method">
              <label>
                <input
                  type="radio"
                  value="card"
                  checked={paymentMethod === 'card'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span>💳 Debit/Credit Card</span>
              </label>
              <label>
                <input
                  type="radio"
                  value="upi"
                  checked={paymentMethod === 'upi'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span>📱 UPI</span>
              </label>
              <label>
                <input
                  type="radio"
                  value="wallet"
                  checked={paymentMethod === 'wallet'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span>💰 Digital Wallet</span>
              </label>
            </div>
          </div>

          {/* Payment Form */}
          <div className="payment-form">
            <h3>Payment Details</h3>

            {paymentMethod === 'card' && (
              <div className="card-form">
                <div className="form-group">
                  <label>Cardholder Name</label>
                  <input
                    type="text"
                    value={cardDetails.cardholderName}
                    onChange={(e) => setCardDetails({...cardDetails, cardholderName: e.target.value})}
                    placeholder="Enter cardholder name"
                  />
                </div>

                <div className="form-group">
                  <label>Card Number</label>
                  <input
                    type="text"
                    value={cardDetails.cardNumber}
                    onChange={(e) => setCardDetails({...cardDetails, cardNumber: e.target.value.replace(/\s/g, '').slice(0, 16)})}
                    placeholder="1234 5678 9012 3456"
                    maxLength="19"
                  />
                  <small>Test: 4111 1111 1111 1111</small>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Expiry Date</label>
                    <input
                      type="text"
                      value={cardDetails.expiry}
                      onChange={(e) => setCardDetails({...cardDetails, expiry: e.target.value})}
                      placeholder="MM/YY"
                      maxLength="5"
                    />
                  </div>
                  <div className="form-group">
                    <label>CVV</label>
                    <input
                      type="password"
                      value={cardDetails.cvv}
                      onChange={(e) => setCardDetails({...cardDetails, cvv: e.target.value.slice(0, 4)})}
                      placeholder="123"
                      maxLength="4"
                    />
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === 'upi' && (
              <div className="upi-form">
                <div className="form-group">
                  <label>UPI ID</label>
                  <input type="email" placeholder="yourname@upi" />
                </div>
                <small>💡 Enter your UPI ID (e.g., name@okhdfcbank)</small>
              </div>
            )}

            {paymentMethod === 'wallet' && (
              <div className="wallet-form">
                <p>Select your digital wallet:</p>
                <div className="wallet-options">
                  <button className="wallet-btn">Google Pay</button>
                  <button className="wallet-btn">PhonePe</button>
                  <button className="wallet-btn">Paytm</button>
                </div>
              </div>
            )}

            <button
              className="pay-btn"
              onClick={handlePayment}
              disabled={processing}
            >
              {processing ? (
                <>
                  <span className="spinner-mini"></span>
                  Processing Payment...
                </>
              ) : (
                `Pay ₹${amount}`
              )}
            </button>
          </div>
        </div>

        <div className="security-info">
          <p>🔒 Your payment is 100% secure and encrypted</p>
        </div>
      </div>
    </div>
  );
};

export default Payment;
