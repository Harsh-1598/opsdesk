import { useState } from 'react';
import api, { message } from '../api';

export default function AuthPage({ onLogin }) {
  const [isNew, setIsNew] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const form = Object.fromEntries(new FormData(e.target));
      const { data } = await api.post(isNew ? '/auth/register' : '/auth/login', form);
      onLogin(data.token);
    } catch (err) {
      setError(message(err));
      setBusy(false);
    }
  };

  return (
    <form className="panel narrow" onSubmit={submit}>
      <h1>OpsDesk</h1>
      <p>Track production incidents from report to resolution.</p>
      {isNew && <input name="name" placeholder="Name" required />}
      <input name="email" type="email" placeholder="Email" required />
      <input name="password" type="password" placeholder="Password" minLength="6" required />
      {error && <p className="error">{error}</p>}
      <button disabled={busy}>{isNew ? 'Create account' : 'Log in'}</button>
      <button type="button" className="link" onClick={() => setIsNew(!isNew)}>
        {isNew ? 'I already have an account' : 'Create a new account'}
      </button>
    </form>
  );
}
