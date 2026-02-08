import React from 'react';

const PartyDetails = () => {
    return (
        <div className="party-details">
            <h3 className="party-title">You're Invited! 🎟️</h3>
            <p className="party-info">
                <span className="party-icon">📅</span> Feb 13th
            </p>
            <p className="party-info">
                <span className="party-icon">⏰</span> 9:00 PM
            </p>
            <p className="party-info">
                <span className="party-icon">📍</span> Our Room
            </p>
            <hr style={{ border: '1px dashed pink', margin: '10px 0' }} />
            <p className="party-info">
                PS: Pls wear pink!
            </p>
        </div>
    );
};

export default PartyDetails;
