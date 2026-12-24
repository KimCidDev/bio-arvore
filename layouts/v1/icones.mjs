const i = (d) => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const ICONES = {
  agendar: i('<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17M9 15l2.2 2.2L15.500 13"/>'),
  mensagem: i('<path d="M20.500 11.700a8.300 8.300 0 0 1-12.200 7.300L3.500 20.500l1.500-4.700A8.300 8.300 0 1 1 20.500 11.700Z"/><path d="M8.500 10.500h7M8.500 13.700h4.500"/>'),
  ligar: i('<path d="M5 3.500h3.500l1.700 4.300-2.200 1.700a12 12 0 0 0 6.500 6.500l1.700-2.200 4.300 1.700V19a1.700 1.700 0 0 1-1.900 1.700A16.500 16.500 0 0 1 3.300 5.400 1.700 1.700 0 0 1 5 3.500Z"/>'),
  rota: i('<path d="M12 21s7-6.100 7-11.300a7 7 0 1 0-14 0C5 14.900 12 21 12 21Z"/><circle cx="12" cy="9.700" r="2.500"/>'),
};
