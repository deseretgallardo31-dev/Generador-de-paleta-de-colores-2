'use client';

import { useState } from 'react';
import styles from '../styles/Palette.module.css';

// 🔹 Función para generar color random en formato HEX
const getRandomColor = () => {
  return (
    '#' +
    Math.floor(Math.random() * 16777215)
      .toString(16)
      .padStart(6, '0')
  );
};

const Palette = () => {
  // Paleta inicial (Fase 1)
  const initialColors = [
    { id: 1, hex: '#264633', name: 'Verde Bosque', rgb: 'RGB(38, 70, 51)' },
    { id: 2, hex: '#2A9D8F', name: 'Verde Azulado', rgb: 'RGB(42, 157, 143)' },
    { id: 3, hex: '#E9C46A', name: 'Amarillo Mostaza', rgb: 'RGB(233, 196, 106)' },
    { id: 4, hex: '#F4A261', name: 'Naranja Suave', rgb: 'RGB(244, 162, 97)' },
    { id: 5, hex: '#E76F51', name: 'Coral', rgb: 'RGB(231, 111, 81)' }
  ];

  const [colors, setColors] = useState(initialColors);

  // 🔹 Función que genera nueva paleta Y la guarda en la base de datos
  const handleGeneratePalette = () => {
    // Nueva paleta random
    const newColors = Array.from({ length: 5 }).map((_, i) => {
      const hex = getRandomColor();
      return {
        id: i + 1,
        hex,
        name: `Color ${i + 1}`,
        rgb: '', // puedes agregar luego si quieres
      };
    });

    // Actualiza UI
    setColors(newColors);

    // 🔥 Guarda la paleta en Prisma automáticamente
    fetch('/api/palettes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Paleta generada',
        colors: newColors.map(c => c.hex), // enviamos solo HEX
      }),
    }).catch(err => console.error('Error Prisma:', err));
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>🎨</span>
          <h1>Generador de Paletas</h1>
        </div>
        <p className={styles.subtitle}>
          Una herramienta para diseñadores que buscan inspiración de colores
        </p>
      </header>

      {/* 🔹 BOTÓN DE FASE 2 */}
      <button className={styles.generateButton} onClick={handleGeneratePalette}>
        Generar Nueva Paleta
      </button>

      <div className={styles.paletteContainer}>
        {colors.map(color => (
          <div key={color.id} className={styles.colorCard}>
            <div
              className={styles.colorDisplay}
              style={{ backgroundColor: color.hex }}
            >
              <span className={styles.colorValue}>{color.hex}</span>
            </div>
            <div className={styles.colorInfo}>
              <div className={styles.colorName}>{color.name}</div>
              <div className={styles.colorRgb}>{color.rgb}</div>
            </div>
          </div>
        ))}
      </div>

      <footer className={styles.footer}>
        <p>Generador de Paletas - Fase 2 (Interactividad + Prisma)</p>
      </footer>
    </div>
  );
};

export default Palette;