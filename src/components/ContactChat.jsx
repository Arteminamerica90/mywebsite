import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, MessageCircle, Phone, Send, Video, X } from 'lucide-react';
import { requestContactDraft } from '../utils/contactDraft';
import { GOALS, trackGoal } from '../utils/analytics';

const PHONE_DISPLAY = '+7 915 033 1967';
const PHONE_HREF = 'tel:+79150331967';
const EMAIL = 'arteminamerica@mail.ru';
const EMAIL_HREF = `mailto:${EMAIL}?subject=${encodeURIComponent('Обсуждение задачи с adcparium')}`;
const VIDEO_DRAFT = 'Хочу созвониться в Zoom или Google Meet. Удобное время: ';

const RING_RADIUS = 33;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;
const RING_DASH_ARRAY = RING_LENGTH.toFixed(2);

function ContactChat() {
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    const [mode, setMode] = useState('actions');
    const [message, setMessage] = useState('');
    const rootRef = useRef(null);
    const launcherRef = useRef(null);
    const closeRef = useRef(null);
    const inputRef = useRef(null);
    const progressRef = useRef(null);

    // Прогресс прокрутки страницы в кольце вокруг кнопки: чат остаётся
    // на экране и показывает, сколько страницы уже пройдено.
    useEffect(() => {
        let frame = 0;
        const update = () => {
            frame = 0;
            const circle = progressRef.current;
            if (!circle) return;
            const doc = document.documentElement;
            const maxScroll = doc.scrollHeight - window.innerHeight;
            const progress = maxScroll > 0
                ? Math.min(1, Math.max(0, window.scrollY / maxScroll))
                : 0;
            circle.style.strokeDashoffset = String(RING_LENGTH * (1 - progress));
        };
        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };

        update();
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        return () => {
            if (frame) cancelAnimationFrame(frame);
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
        };
    }, []);

    useEffect(() => {
        if (!open) return undefined;

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setOpen(false);
                launcherRef.current?.focus({ preventScroll: true });
            }
        };
        const handlePointerDown = (event) => {
            if (rootRef.current && !rootRef.current.contains(event.target)) {
                setOpen(false);
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        document.addEventListener('pointerdown', handlePointerDown);
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.removeEventListener('pointerdown', handlePointerDown);
        };
    }, [open]);

    // При открытии переводим фокус в панель, чтобы ей было удобно
    // пользоваться с клавиатуры; при переключении на сообщение — в поле.
    useEffect(() => {
        if (!open) return;
        if (mode === 'message') {
            inputRef.current?.focus({ preventScroll: true });
        } else {
            closeRef.current?.focus({ preventScroll: true });
        }
    }, [open, mode]);

    const closeAndReturnFocus = () => {
        setOpen(false);
        launcherRef.current?.focus({ preventScroll: true });
    };

    const goToContact = (draft, focus = 'name', placement) => {
        if (placement) trackGoal(GOALS.CTA_CLICK, { placement });
        if (draft) requestContactDraft(draft, focus);
        setOpen(false);
        setMode('actions');
        setMessage('');

        const contact = document.getElementById('contact');
        if (contact) {
            const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
            contact.scrollIntoView({
                behavior: reduceMotion ? 'auto' : 'smooth',
                block: 'start',
            });
        } else {
            navigate('/#contact');
        }
    };

    const handleVideo = () => {
        goToContact(VIDEO_DRAFT, 'message', 'chat-video');
    };

    const handleMessageSubmit = (event) => {
        event.preventDefault();
        const text = message.trim();
        if (!text) return;
        goToContact(text, 'name', 'chat-message');
    };

    const handleComposerKeyDown = (event) => {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            if (message.trim()) handleMessageSubmit(event);
        }
    };

    const progressOffset = RING_LENGTH;

    return (
        <div
            className={`contact-chat ${open ? 'contact-chat-open' : ''}`}
            ref={rootRef}
        >
            <button
                type="button"
                ref={launcherRef}
                className="contact-chat-launcher"
                aria-label={open ? 'Закрыть чат' : 'Открыть чат: связаться с adcparium'}
                aria-expanded={open}
                aria-controls="contact-chat-panel"
                onClick={() => (open ? closeAndReturnFocus() : setOpen(true))}
            >
                <svg className="contact-chat-progress" viewBox="0 0 72 72" aria-hidden="true" focusable="false">
                    <circle className="contact-chat-progress-track" cx="36" cy="36" r={RING_RADIUS} />
                    <circle
                        ref={progressRef}
                        className="contact-chat-progress-bar"
                        cx="36"
                        cy="36"
                        r={RING_RADIUS}
                        strokeDasharray={RING_DASH_ARRAY}
                        style={{ strokeDashoffset: progressOffset }}
                    />
                </svg>
                <span className="contact-chat-launcher-icon" aria-hidden="true">
                    {open ? <X size={26} /> : <MessageCircle size={27} />}
                </span>
                {!open && <span className="contact-chat-launcher-label" aria-hidden="true">Обсудить задачу</span>}
            </button>

            {open && (
                <div
                    id="contact-chat-panel"
                    className="contact-chat-panel"
                    role="dialog"
                    aria-modal="false"
                    aria-labelledby="contact-chat-title"
                >
                    <div className="contact-chat-head">
                        <span className="contact-chat-avatar" aria-hidden="true">
                            <MessageCircle size={19} />
                        </span>
                        <div className="contact-chat-head-copy">
                            <strong id="contact-chat-title">Связаться с adcparium</strong>
                            <span>Выберите удобный способ</span>
                        </div>
                        <button
                            type="button"
                            ref={closeRef}
                            className="contact-chat-close"
                            aria-label="Закрыть чат"
                            onClick={closeAndReturnFocus}
                        >
                            <X size={18} />
                        </button>
                    </div>

                    <div className="contact-chat-body">
                        <p className="contact-chat-bubble">
                            Здравствуйте! Как удобнее обсудить задачу?
                        </p>

                        {mode === 'actions' && (
                            <div className="contact-chat-options">
                                <a
                                    href={PHONE_HREF}
                                    className="contact-chat-option"
                                    data-placement="chat-call"
                                    onClick={closeAndReturnFocus}
                                >
                                    <span className="contact-chat-option-icon" aria-hidden="true">
                                        <Phone size={18} />
                                    </span>
                                    <span className="contact-chat-option-copy">
                                        <strong>Позвонить</strong>
                                        <small>{PHONE_DISPLAY}</small>
                                    </span>
                                </a>

                                <a
                                    href={EMAIL_HREF}
                                    className="contact-chat-option"
                                    data-placement="chat-email"
                                    onClick={closeAndReturnFocus}
                                >
                                    <span className="contact-chat-option-icon" aria-hidden="true">
                                        <Mail size={18} />
                                    </span>
                                    <span className="contact-chat-option-copy">
                                        <strong>Написать на почту</strong>
                                        <small>{EMAIL}</small>
                                    </span>
                                </a>

                                <button
                                    type="button"
                                    className="contact-chat-option"
                                    data-placement="chat-video"
                                    onClick={handleVideo}
                                >
                                    <span className="contact-chat-option-icon" aria-hidden="true">
                                        <Video size={18} />
                                    </span>
                                    <span className="contact-chat-option-copy">
                                        <strong>Zoom / Google Meet</strong>
                                        <small>Созвон по видео — оставьте удобное время в форме</small>
                                    </span>
                                </button>

                                <button
                                    type="button"
                                    className="contact-chat-option"
                                    onClick={() => setMode('message')}
                                >
                                    <span className="contact-chat-option-icon" aria-hidden="true">
                                        <Send size={18} />
                                    </span>
                                    <span className="contact-chat-option-copy">
                                        <strong>Написать сообщение</strong>
                                        <small>Откроется форма заявки</small>
                                    </span>
                                </button>
                            </div>
                        )}

                        {mode === 'message' && (
                            <form className="contact-chat-composer" onSubmit={handleMessageSubmit}>
                                <p className="contact-chat-bubble">
                                    Напишите сообщение здесь — дальше откроется форма заявки, где нужно указать имя и контакты.
                                </p>
                                <label className="contact-chat-sr-only" htmlFor="contact-chat-message">Сообщение</label>
                                <textarea
                                    id="contact-chat-message"
                                    ref={inputRef}
                                    rows={3}
                                    maxLength={4000}
                                    placeholder="Ваше сообщение…"
                                    value={message}
                                    onChange={(event) => setMessage(event.target.value)}
                                    onKeyDown={handleComposerKeyDown}
                                />
                                <div className="contact-chat-composer-actions">
                                    <button
                                        type="button"
                                        className="contact-chat-back"
                                        onClick={() => setMode('actions')}
                                    >
                                        ← Другие способы
                                    </button>
                                    <button
                                        type="submit"
                                        className="contact-chat-send"
                                        disabled={!message.trim()}
                                    >
                                        <Send size={15} aria-hidden="true" />
                                        Продолжить
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>

                    <p className="contact-chat-footnote">
                        Сообщение перенесётся в форму заявки. Данные отправятся только после нажатия «Отправить заявку».
                    </p>
                </div>
            )}
        </div>
    );
}

export default ContactChat;
