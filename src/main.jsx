import React from 'react';
import { createRoot } from 'react-dom/client';
import identity from '../data/identitas.json';
import settings from './settings.json';
import './style.css';

function App() {
  const place = identity.lokasi ?? [identity.alamat.jalan, identity.alamat.desa, identity.alamat.kecamatan].join(', ');
  return (
    <main className={settings.theme}>
      <header>
        <span className="brand"><img alt="" src={`${import.meta.env.BASE_URL}assets/${settings.logo}`} /></span>
        <span>{identity.nama}</span>
      </header>
      <section>
        <p className="place">{place}</p>
        <h1>{settings.title}</h1>
        <p>{settings.summary}.</p>
        <p className="state">Kerangka React · mulai Tahap 1 untuk mengaktifkan fitur.</p>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
