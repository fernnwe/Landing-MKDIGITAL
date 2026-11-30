import { useEffect, useState } from 'react';
import './ChristmasTheme.css';

/** Capa decorativa navideña: no interfiere con el contenido ni con los estilos existentes. */
export default function ChristmasTheme() {
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('mk-christmas');
    if (stored === 'off') setEnabled(false);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('christmas', enabled);
    localStorage.setItem('mk-christmas', enabled ? 'on' : 'off');
  }, [enabled]);

  return (
    <>
      {enabled && (
        <div className="christmas-layer" aria-hidden="true">
          <div className="xmas-garland">
            <span className="xmas-bulb b1"></span>
            <span className="xmas-bulb b2"></span>
            <span className="xmas-bulb b3"></span>
            <span className="xmas-bulb b4"></span>
            <span className="xmas-bulb b5"></span>
            <span className="xmas-bulb b6"></span>
            <span className="xmas-bulb b7"></span>
            <span className="xmas-bulb b8"></span>
            <span className="xmas-bulb b9"></span>
            <span className="xmas-bulb b10"></span>
            <span className="xmas-bulb b11"></span>
            <span className="xmas-bulb b12"></span>
          </div>
          <div className="xmas-snow">
            {Array.from({ length: 24 }, (_, i) => (
              <span key={i} className={`xmas-flake f${i + 1}`}></span>
            ))}
          </div>
        </div>
      )}
      <button
        className="xmas-toggle"
        onClick={() => setEnabled((v) => !v)}
        aria-label={enabled ? 'Desactivar temática navideña' : 'Activar temática navideña'}
        title={enabled ? 'Desactivar Navidad' : 'Activar Navidad'}
      >
        {enabled ? '🎄' : '❄️'}
      </button>
    </>
  );
}
