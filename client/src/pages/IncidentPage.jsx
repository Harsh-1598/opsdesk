import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api, { message } from '../api';
import { SEVERITIES, STATUSES, options } from './Dashboard.jsx';

export default function IncidentPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [incident, setIncident] = useState(null);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    api.get(`/incidents/${id}`).then((r) => setIncident(r.data)).catch((e) => setError(message(e)));
  }, [id]);

  const send = async (request, form) => {
    setError('');
    setSaved(false);
    try {
      const { data } = await request();
      setIncident(data);
      form.reset();
      setSaved(true);
    } catch (err) {
      setError(message(err));
    }
  };

  const save = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    // reset() would restore old values, so pass a no-op form
    send(() => api.patch(`/incidents/${id}`, data), { reset() {} });
  };

  const addNote = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    send(() => api.post(`/incidents/${id}/notes`, data), e.target);
  };

  const remove = async () => {
    if (!window.confirm('Delete this incident?')) return;
    try {
      await api.delete(`/incidents/${id}`);
      navigate('/');
    } catch (err) {
      setError(message(err));
    }
  };

  if (!incident) return <p className={error ? 'error' : ''}>{error || 'Loading incident…'}</p>;

  return (
    <>
      <form className="panel" onSubmit={save}>
        <input name="title" defaultValue={incident.title} required />
        <textarea name="description" defaultValue={incident.description} />
        <div className="row">
          <select name="severity" defaultValue={incident.severity}>{options(SEVERITIES)}</select>
          <select name="status" defaultValue={incident.status}>{options(STATUSES)}</select>
        </div>
        <button>Save changes</button>
        {saved && <p role="status">Saved</p>}
      </form>
      {error && <p className="error">{error}</p>}
      <section className="panel">
        <h2>Notes</h2>
        {incident.notes.map((n) => (
          <p key={n._id}>{n.text} <small>{new Date(n.createdAt).toLocaleString()}</small></p>
        ))}
        <form className="row" onSubmit={addNote}>
          <input name="text" placeholder="Add a note" maxLength="500" required />
          <button>Add note</button>
        </form>
      </section>
      <button className="danger" onClick={remove}>Delete incident</button>
    </>
  );
}
