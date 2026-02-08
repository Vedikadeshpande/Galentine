import React, { useState } from 'react';
import confetti from 'canvas-confetti';

const InteractiveCard = ({ onAccept }) => {
    const handleAccept = () => {
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#ffccd5', '#ffb7c5', '#ff9ebb', '#ffffff']
        });
        onAccept();
    };

    return (
        <section className="interactive-section">
            <div className="interactive-card">
                <div className="buttons-container">
                    <button className="btn-yes" onClick={handleAccept}>UMMMM YES</button>
                    <button className="btn-yes" onClick={handleAccept}>ABSOLUTELY YES</button>
                    <button className="btn-yes" onClick={handleAccept}>HELLS YES</button>
                </div>
            </div>
        </section>
    );
};

export default InteractiveCard;
