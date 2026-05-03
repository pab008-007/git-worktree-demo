import { useState, useEffect } from 'react';

const STORAGE_KEY = 'cookie_consent';

function CookieConsent() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem(STORAGE_KEY);
        if (!consent) {
            const timer = setTimeout(() => setVisible(true), 800);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ accepted: true, timestamp: Date.now() }));
        setVisible(false);
    };

    const handleNecessary = () => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ accepted: false, necessaryOnly: true, timestamp: Date.now() }));
        setVisible(false);
    };

    if (!visible) return null;

    return (
        <div className="cookie-consent" role="dialog" aria-label="Cookie 同意聲明" aria-modal="false">
            <div className="cookie-consent__inner">
                <div className="cookie-consent__content">
                    <div className="cookie-consent__icon" aria-hidden="true">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5" />
                            <path d="M8.5 8.5v.01" />
                            <path d="M16 15.5v.01" />
                            <path d="M12 12v.01" />
                            <path d="M11 17v.01" />
                            <path d="M7 14v.01" />
                        </svg>
                    </div>
                    <div className="cookie-consent__text">
                        <p className="cookie-consent__title">我們重視您的隱私</p>
                        <p className="cookie-consent__desc">
                            我們使用 Cookie 來提升您的瀏覽體驗、分析網站流量並提供個人化內容。
                            點擊「全部接受」即表示您同意使用所有 Cookie。
                            <a href="#privacy" className="cookie-consent__link">了解更多</a>
                        </p>
                    </div>
                </div>
                <div className="cookie-consent__actions">
                    <button className="btn btn--sm cookie-consent__btn-necessary" onClick={handleNecessary}>
                        僅必要 Cookie
                    </button>
                    <button className="btn btn--sm btn--primary cookie-consent__btn-accept" onClick={handleAccept}>
                        全部接受
                    </button>
                </div>
            </div>
        </div>
    );
}

export default CookieConsent;
