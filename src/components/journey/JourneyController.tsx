'use client';

import { useEffect } from 'react';
import { initializeJourney } from '../../scripts/journey';

/**
 * Tidak merender apa pun: memasang perilaku Journey pada markup yang sudah dirender server.
 * Fungsi pembersih dari initializeJourney dikembalikan ke React (Strict Mode memasang efek dua kali di dev).
 */
export default function JourneyController() {
  useEffect(() => {
    // React tidak menulis atribut `autofocus` ke HTML; dialog butuh atribut itu agar showModal() memfokuskan tombol utama.
    document.querySelector('[data-intro-autofocus]')?.setAttribute('autofocus', '');
    return initializeJourney();
  }, []);
  return null;
}
