import React, { useState } from 'react';
import { PayPalButtons, PayPalScriptProvider } from "@paypal/react-paypal-js";
import confetti from 'canvas-confetti';

// --- MOTOR DE VOZ ---
const speak = (text) => {
    const msg = new SpeechSynthesisUtterance(text);
    msg.lang = 'es-ES';
    msg.rate = 0.9;
    window.speechSynthesis.speak(msg);
};

export default function App() {
    const [energy, setEnergy] = useState(10);
    const [view, setView] = useState('home'); // home, game, shop

    const handleWin = () => {
        confetti();
        speak("¡Ganaste! Eres muy inteligente.");
        setEnergy(energy - 1);
    };

    return (
        <PayPalScriptProvider options={{ "client-id": "TU_PAYPAL_ID" }}>
            <div style={styles.container}>
                <header style={styles.header}>
                    <span>⚡ Energía: {energy === 999 ? '∞' : energy}</span>
                    <button onClick={() => setView('shop')}>➕ Comprar</button>
                </header>

                {view === 'home' && (
                    <div style={styles.menu}>
                        <h1>🌈 Aprende Jugando</h1>
                        <button onClick={() => { setView('game'); speak("¡Vamos a jugar!"); }}>🚀 JUGAR</button>
                    </div>
                )}

                {view === 'game' && (
                    <div style={styles.gameBox}>
                        <h2>¿Qué planeta es azul? 🌍</h2>
                        <button onClick={handleWin}>Tierra</button>
                        <button onClick={() => speak("Inténtalo de nuevo")}>Marte</button>
                        <button onClick={() => setView('home')}>Volver</button>
                    </div>
                )}

                {view === 'shop' && (
                    <div style={styles.shop}>
                        <h2>Tienda para Padres</h2>
                        <PayPalButtons 
                            createOrder={(data, actions) => actions.order.create({
                                purchase_units: [{ amount: { value: "4.99" } }]
                            })}
                            onApprove={() => { setEnergy(energy + 50); setView('home'); }}
                        />
                        <button onClick={() => setView('home')}>Cancelar</button>
                    </div>
                )}
            </div>
        </PayPalScriptProvider>
    );
}

const styles = {
    container: { textAlign: 'center', backgroundColor: '#f0f8ff', minHeight: '100vh', fontFamily: 'Arial' },
    header: { display: 'flex', justifyContent: 'space-between', padding: '20px', background: '#fff' },
    menu: { padding: '50px' },
    gameBox: { padding: '50px', fontSize: '24px' },
    shop: { maxWidth: '400px', margin: '0 auto', padding: '20px' }
};