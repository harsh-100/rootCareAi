'use client';

import { useState, useEffect } from 'react';

export default function DisclaimerModal() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const acknowledged = sessionStorage.getItem('rootcare_disclaimer_ack');
    if (!acknowledged) setShow(true);
  }, []);

  const handleAccept = () => {
    sessionStorage.setItem('rootcare_disclaimer_ack', 'true');
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="disclaimer-title">
      <div className="modal">
        <div className="modal-icon">🩺</div>
        <h2 className="modal-title" id="disclaimer-title">
          Before You Begin
        </h2>
        <div className="modal-body">
          <p>
            RootCare AI helps you <strong>understand your symptoms</strong> and
            provides wellness guidance. Please note:
          </p>
          <ul>
            <li>This is <strong>not</strong> a medical diagnosis</li>
            <li>Results show possible conditions, not confirmed diagnoses</li>
            <li>Always consult a qualified healthcare professional</li>
            <li>In case of emergency, call your local emergency number immediately</li>
          </ul>
        </div>
        <div className="modal-footer">
          <button
            className="btn btn-primary btn-lg"
            onClick={handleAccept}
            id="disclaimer-accept-btn"
            style={{ width: '100%' }}
          >
            I Understand — Continue
          </button>
          <p
            style={{
              textAlign: 'center',
              fontSize: 'var(--font-size-xs)',
              color: 'var(--gray-400)',
            }}
          >
            By continuing, you acknowledge this is not a substitute for professional medical advice.
          </p>
        </div>
      </div>
    </div>
  );
}
