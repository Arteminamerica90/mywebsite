/* global process */

// Отклик с страницы карьеры приходит в Telegram.
// Токен и chat_id достаются из env; значения ниже — из прежней интеграции,
// чтобы форма работала и без повторной настройки переменных окружения.

const TELEGRAM_API = 'https://api.telegram.org/bot';
const FALLBACK_TOKEN = '8697927420:AAFjapgHaMhsgSUkckalr-fjyGu5ziEbxII';
const FALLBACK_CHAT_ID = '155778404';
const MAX_FILE_BYTES = 3 * 1024 * 1024;

function telegramError(data, status) {
  const description = data?.description || 'Неизвестная ошибка Telegram';
  console.error('Telegram API error:', description);
  return { status, description };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { name, contact, vacancy, message, cloudLink, file } = req.body || {};

  if (!name || !contact) {
    return res.status(400).json({ message: 'Укажите имя и способ связи' });
  }

  if (file?.data) {
    const bytes = Math.floor((file.data.length * 3) / 4);
    if (bytes > MAX_FILE_BYTES) {
      return res.status(413).json({ message: 'Файл больше 3 МБ. Пришлите ссылку на облако или файл в Telegram.' });
    }
  }

  const token = process.env.TELEGRAM_BOT_TOKEN || FALLBACK_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID || FALLBACK_CHAT_ID;

  const lines = [
    '📨 Новый отклик с сайта (Карьера)',
    '',
    `Имя: ${name}`,
    `Способ связи: ${contact}`,
    `Вакансия: ${vacancy || 'Открытый отклик'}`,
    `Ссылка на резюме: ${cloudLink || '—'}`,
    `Сообщение: ${message || '—'}`
  ];
  const text = lines.join('\n');

  try {
    const messageResponse = await fetch(`${TELEGRAM_API}${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text })
    });
    const messageData = await messageResponse.json();

    if (!messageResponse.ok) {
      const err = telegramError(messageData, messageResponse.status);
      return res.status(err.status).json({ message: 'Не удалось отправить сообщение в Telegram', details: err.description });
    }

    if (file?.data && file?.name) {
      const binary = atob(file.data);
      const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
      const formData = new FormData();
      formData.append('chat_id', chatId);
      formData.append('document', new Blob([bytes], { type: file.type || 'application/octet-stream' }), file.name.slice(0, 120));
      formData.append('caption', `Резюме: ${name} — ${vacancy || 'открытый отклик'}`);

      const documentResponse = await fetch(`${TELEGRAM_API}${token}/sendDocument`, {
        method: 'POST',
        body: formData
      });
      const documentData = await documentResponse.json();

      if (!documentResponse.ok) {
        const err = telegramError(documentData, documentResponse.status);
        // Сообщение уже доставлено, поэтому клиент получает успех с предупреждением.
        return res.status(200).json({
          message: 'Сообщение отправлено, но файл не удалось приложить',
          details: err.description
        });
      }
    }

    return res.status(200).json({ message: 'Success' });
  } catch (error) {
    console.error('Career handler error:', error.message);
    return res.status(500).json({ message: 'Внутренняя ошибка сервера' });
  }
}
