import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { message } from '../api';

export const SEVERITIES = ['low', 'medium', 'high', 'critical'];
export const STATUSES = ['open', 'investigating', 'resolved'];
export const options = (list) => list.map((v) => <option key={v}>{v}</option>);

export default function Dashboard() {
  const [items, setItems] = useState(null);
  const [stats, setStats] = useState({});
  const [filter, setFilter] = useState({ status: '', severity: '' });
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      const params = Object.fromEntries(Object.entries(filter).filter(([, v]) => v));
      const [list, counts] = await Promise.all([
        api.get('/incidents', { params }),
        api.get('/incidents/stats'),
      ]);
      setItems(list.data);
      setStats(counts.data);
    } catch (err) {
      setError(message(err));
    }
  }, [filter]);

  useEffect(() => { load(); }, [load]);

  const create = async (e) => {
    e.preventDefault();
    const form = e.target;
    setError('');
    try {
      await api.post('/incidents', Object.fromEntries(new FormData(form)));
      form.reset();
      load();
    } catch (err) {
      setError(message(err));
    }
  };

  const change = (e) => setFilter({ ...filter, [e.target.name]: e.target.value });

  return (
    <>
      <section className="stats">
        {STATUSES.map((s) => <div className="panel" key={s}><strong>{stats[s] ?? 0}</strong> {s}</div>)}
      </section>
      <form className="panel" onSubmit={create}>
        <h2>Report an incident</h2>
        <input name="title" placeholder="Title" maxLength="120" required />
        <textarea name="description" placeholder="What happened?" maxLength="2000" />
        <select name="severity" aria-label="Severity">{options(SEVERITIES)}</select>
        <button>Report incident</button>
      </form>
      {error && <p className="error">{error}</p>}
      <div className="row">
        <select name="status" value={filter.status} onChange={change} aria-label="Status filter">
          <option value="">All statuses</option>{options(STATUSES)}
        </select>
        <select name="severity" value={filter.severity} onChange={change} aria-label="Severity filter">
          <option value="">All severities</option>{options(SEVERITIES)}
        </select>
      </div>
      {!items && !error && <p>Loading incidents…</p>}
      {items?.length === 0 && <p>No incidents match. Report one above.</p>}
      {items?.map((i) => (
        <Link className={`panel item ${i.severity}`} to={`/incidents/${i._id}`} key={i._id}>
          <strong>{i.title}</strong>
          <span>{i.severity} severity, {i.status}</span>
        </Link>
      ))}
    </>
  );
}
