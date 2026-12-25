import React, { useRef, useState } from 'react';
import axios from 'axios';
import { acceptDataConsent, hasDataConsent } from '../utils/consent';
import { GOALS, trackGoal } from '../utils/analytics';

const MAX_FILE_BYTES = 3 * 1024 * 1024;
const EMAIL = 'arteminamerica@mail.ru';

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(',')[1] || '');
    reader.onerror = () => reject(new Error('Не удалось прочитать файл'));
    reader.readAsDataURL(file);
  });
}

function CareerForm({ vacancies = [] }) {
  const [consentGiven, setConsentGiven] = useState(hasDataConsent);
  const [form, setForm] = useState({
    name: '',
    contact: '',
    vacancy: '',
    message: '',
    cloudLink: '',
    consent: hasDataConsent()
  });
  const [file, setFile] = useState(null);
  const [fileError, setFileError] = useState('');
  const [status, setStatus] = useState('');
  const [warning, setWarning] = useState('');
  const fileInputRef = useRef(null);

  const setField = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleFileChange = (e) => {
    const selected = e.target.files?.[0] || null;
    if (selected && selected.size > MAX_FILE_BYTES) {
      setFileError(`Файл больше 3 МБ. Дайте ссылку на облако или напишите на ${EMAIL}.`);
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }
    setFileError('');
    setFile(selected);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setWarning('');

    try {
      const payload = { ...form, consent: true };
      if (file) {
        payload.file = {
          name: file.name,
          type: file.type,
          data: await readFileAsBase64(file)
        };
      }

      const response = await axios.post('/api/career', payload);
      trackGoal(GOALS.CAREER_SUBMIT);
      setWarning(response.data?.details || '');
      setStatus('success');
      setForm({ name: '', contact: '', vacancy: '', message: '', cloudLink: '', consent: true });
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (error) {
      console.error('Career application error:', error);
      setStatus('error');
    }
  };

  const vacancyName = form.vacancy || 'Открытый отклик';
  const emailBody = [
    `Вакансия: ${vacancyName}`,
    `Имя: ${form.name || '—'}`,
    `Способ связи: ${form.contact || '—'}`,
    '',
    form.message || 'Прикладываю резюме/сопроводительное письмо.'
  ].join('\n');
  const emailHref = `mailto:${EMAIL}?subject=${encodeURIComponent('Отклик на вакансию: ' + vacancyName)}&body=${encodeURIComponent(emailBody)}`;

  return (
    <div className="career-apply">
      <h2>Отправить резюме или CV</h2>
      <p className="career-apply-intro">
        Отправьте резюме через форму или напишите напрямую на <a href={`mailto:${EMAIL}`} data-placement="career-form">{EMAIL}</a>.
        В форме можно приложить файл до 3 МБ или дать ссылку на резюме в облаке.
      </p>

      <div className="career-apply-links">
        <a className="career-apply-link" href={emailHref}>
          Отправить резюме на email →
        </a>
      </div>

      <form className="contact-form career-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="text"
            placeholder="Ваше имя"
            required
            value={form.name}
            onChange={(e) => setField('name', e.target.value)}
          />
        </div>
        <div className="form-group">
          <input
            type="text"
            placeholder="Email или телефон для связи"
            required
            value={form.contact}
            onChange={(e) => setField('contact', e.target.value)}
          />
        </div>
        <div className="form-group">
          <select value={form.vacancy} onChange={(e) => setField('vacancy', e.target.value)}>
            <option value="">Открытый отклик (без конкретной вакансии)</option>
            {vacancies.map((vacancy) => (
              <option key={vacancy.title} value={vacancy.title}>{vacancy.title}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <textarea
            placeholder="Пара слов о себе и опыте"
            value={form.message}
            onChange={(e) => setField('message', e.target.value)}
          />
        </div>
        <div className="form-group">
          <input
            type="url"
            placeholder="Ссылка на резюме в облаке (необязательно)"
            value={form.cloudLink}
            onChange={(e) => setField('cloudLink', e.target.value)}
          />
        </div>
        <div className="form-group file-input-group">
          <label htmlFor="career-file" className="file-label">
            <span aria-hidden="true">📎</span> {file ? file.name : 'Прикрепить резюме/CV (до 3 МБ)'}
          </label>
          <input
            id="career-file"
            type="file"
            ref={fileInputRef}
            accept=".pdf,.doc,.docx,.rtf,.txt,.jpg,.jpeg,.png"
            onChange={handleFileChange}
            className="visually-hidden-file"
          />
          {fileError && <p className="error-msg">{fileError}</p>}
        </div>
        {!consentGiven && (
          <label className="consent-label">
            <input
              type="checkbox"
              required
              checked={form.consent}
              onChange={(e) => {
                const checked = e.target.checked;
                setField('consent', checked);
                if (checked) {
                  acceptDataConsent();
                  setConsentGiven(true);
                }
              }}
            />
            <span>Я согласен(на) на обработку моих данных для ответа на отклик согласно <a href="/privacy">политике конфиденциальности</a>.</span>
          </label>
        )}
        <button type="submit" className="btn-primary" disabled={status === 'sending' || !!fileError}>
          {status === 'sending' ? 'Отправка...' : 'Отправить отклик'}
        </button>
        {status === 'success' && (
          <p className="success-msg">
            Отклик отправлен{warning ? `, но файл не приложился: ${warning}` : ''}. По вопросам пишите на {EMAIL}.
          </p>
        )}
        {status === 'error' && (
          <p className="error-msg">Не удалось отправить отклик. Напишите на {EMAIL}.</p>
        )}
      </form>
    </div>
  );
}

export default CareerForm;
