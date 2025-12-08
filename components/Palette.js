'use client';

import { useState } from 'react';
import styles from '../styles/Palette.module.css';

// Genera color aleatorio
const getRandomColor = () => (
  '#' +
  Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, '0')
);

const Palette = () => {
  const initialColors = [
    { id: 1, hex: '#264633', locked: false },
    { id: 2, hex: '#2A9D8F', locked: false },
    { id: 3, hex: '#E9C46A', locked: false },
    { id: 4, hex: '#F4A261', locked: false },
    { id: 5, hex: '#E76F51', locked: false }
  ];

  const [colors, setColors] = useState(initialColors);
  const [message, setMessage] = useState("");
  const [savedPalette, setSavedPalette] = useState(null);

  // Generar paleta estilo PRO
  const handleGeneratePalette = () => {
    const newPalette = colors.map(c =>
      c.locked ? c : { ...c, hex: getRandomColor() }
    );
    setColors(newPalette);
    setMessage("");
  };

  // Guardar paleta en DB (API)
  const handleSavePalette = async () => {
    const hexColors = colors.map(c => c.hex);
    try {
      const res = await fetch('/api/palettes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Paleta guardada',
          colors: hexColors,
        }),
      });

      const data = await res.jason();

      if (!res.ok) {
        alert("Error al guardar");
        return;
      }

      setMessage("✔ Paleta guardada correctamente");
    } catch (err) {
      console.error(err);
      alert("Error al conectar con la base de datos");
    }
  };

  // Copiar paleta completa
  const handleCopyAll = async () => {
    const codes = colors.map(c => c.hex).join(', ');
    await navigator.clipboard.writeText(codes);
    alert("Paleta copiada: " + codes);
  };

  // Bloquear o desbloquear un color
  const toggleLock = (id) => {
    setColors(colors.map(c =>
      c.id === id ? { ...c, locked: !c.locked } : c
    ));
  };

  return (
    <div className={styles.container}>

      <header className={styles.header}>
        <h1 className={styles.title}>Generador de Paletas</h1>
        <p></p>
      </header>

      {/* Botón principal */}
      <button className={styles.generateButton} onClick={handleGeneratePalette}>
        🌈 Generar Paleta
      </button>

      {/* Botones secundarios */}
      <div className={styles.actions}>
        <button className={styles.saveButton} onClick={handleSavePalette}>
          💾 Guardar Paleta
        </button>

        <button className={styles.copySaveButton} onClick={handleCopyAll}>
          📋 Copiar Paleta Completa
        </button>
      </div>

      {/* Tarjetas estilo paletacolorpro */}
      <div className={styles.paletteContainer}>
        {colors.map(color => (
          <div key={color.id} className={styles.colorCard}>

            {/* Bloque del color */}
            <div
              className={styles.colorDisplay}
              style={{ backgroundColor: color.hex }}
              onClick={() => navigator.clipboard.writeText(color.hex)}
            ></div>

            {/* Hex debajo */}
            <div className={styles.colorHex}>{color.hex}</div>

            {/* Botón de bloqueo */}
            <button
              className={styles.lockButton}
              onClick={() => toggleLock(color.id)}
            >
              {color.locked ? "🔒" : "🔓"}
            </button>

          </div>
        ))}
      </div>
 <footer className={styles.footer}>
  <p>Generador de Paletas – Proyecto Final</p>

  {/* Mensaje dinámico con los colores */}
  {message && (
    <pre className={styles.savedMessage}>
      {message}
    </pre>
  )}
</footer>
{savedPalette && (
  <div className={styles.savedContainer}>
    <h3 className={styles.savedTitle}>Paleta guardada:</h3>

    <div className={styles.savedPalette}>
      {savedPalette.map((hex, i) => (
        <div key={i} className={styles.savedColor}>
          <div
            className={styles.savedColorBlock}
            style={{ backgroundColor: hex }}
          ></div>
          <p className={styles.savedHex}>{hex}</p>
        </div>
      ))}
    </div>
  </div>
)}
    </div>
  );
};

export default Palette;