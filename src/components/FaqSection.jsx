import { useState } from 'react';
import { FAQ_ITEMS } from '../data/faq';

function FaqItem({ item, isOpen, onToggle }) {
    return (
        <div className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}>
            <button
                className="faq-item__question"
                onClick={onToggle}
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${item.id}`}
            >
                <span className="faq-item__text">{item.question}</span>
                <span className="faq-item__icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        {isOpen ? (
                            <>
                                <line x1="5" y1="12" x2="19" y2="12" />
                            </>
                        ) : (
                            <>
                                <line x1="12" y1="5" x2="12" y2="19" />
                                <line x1="5" y1="12" x2="19" y2="12" />
                            </>
                        )}
                    </svg>
                </span>
            </button>
            <div
                id={`faq-answer-${item.id}`}
                className="faq-item__answer-wrapper"
                role="region"
            >
                <div className="faq-item__answer">
                    {item.answer}
                </div>
            </div>
        </div>
    );
}

function FaqSection() {
    const [openId, setOpenId] = useState(null);

    const handleToggle = (id) => {
        setOpenId(prev => prev === id ? null : id);
    };

    return (
        <section className="faq" id="faq" aria-labelledby="faq-title">
            <div className="container">
                <div className="section-header">
                    <span className="section-header__badge">常見問題</span>
                    <h2 id="faq-title" className="section-header__title">您可能想了解的事</h2>
                    <p className="section-header__desc">
                        以下是客戶最常詢問的問題，若沒有找到您的解答，歡迎隨時聯繫我們的客服團隊。
                    </p>
                </div>
                <div className="faq__list">
                    {FAQ_ITEMS.map((item) => (
                        <FaqItem
                            key={item.id}
                            item={item}
                            isOpen={openId === item.id}
                            onToggle={() => handleToggle(item.id)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default FaqSection;
