import React, { useState } from 'react';
import Background from './components/Background';
import Hero from './components/Hero';
import InteractiveCard from './components/InteractiveCard';
import PartyDetails from './components/PartyDetails';
import LoveNote from './components/LoveNote';

function App() {
    const [accepted, setAccepted] = useState(false);

    return (
        <div className="app-container">
            <Background />
            <Hero />

            {!accepted ? (
                <InteractiveCard onAccept={() => setAccepted(true)} />
            ) : (
                <div className="celebration-container animate-fade-in">
                    <h2 className="celebration-text">
                        YAY SEE YOU THERE!! 🎀
                    </h2>
                    <PartyDetails />
                </div>
            )}

            <LoveNote />

            <footer style={{ textAlign: 'center', padding: '2rem', fontSize: '0.9rem', opacity: 0.7 }}>
                Made with love for my lovely girls
            </footer>
        </div>
    );
}

export default App;
