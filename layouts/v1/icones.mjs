const i = (d) => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const ICONES = {
  agendar: i('<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17M9 15l2.2 2.2L15.5 13"/>'),
  mensagem: i('<path d="M20.5 11.7a8.3 8.3 0 0 1-12.2 7.3L3.5 20.5l1.5-4.7A8.3 8.3 0 1 1 20.5 11.7Z"/><path d="M8.5 10.5h7M8.5 13.7h4.5"/>'),
  ligar: i('<path d="M5 3.5h3.5l1.7 4.3-2.2 1.7a12 12 0 0 0 6.5 6.5l1.7-2.2 4.3 1.7V19a1.7 1.7 0 0 1-1.9 1.7A16.5 16.5 0 0 1 3.3 5.4 1.7 1.7 0 0 1 5 3.5Z"/>'),
  rota: i('<path d="M12 21s7-6.1 7-11.3a7 7 0 1 0-14 0C5 14.9 12 21 12 21Z"/><circle cx="12" cy="9.7" r="2.5"/>'),
};
