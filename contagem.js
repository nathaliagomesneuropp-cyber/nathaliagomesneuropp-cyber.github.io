// Conta visitas e toques de forma anônima, sem cookies. Painel: https://nathalianeuropp.goatcounter.com
(() => {
  const send = (vars, tries = 20) => {
    if (window.goatcounter?.count) window.goatcounter.count(vars);
    else if (tries) setTimeout(() => send(vars, tries - 1), 250);
  };
  const event = (name) => send({ path: name, title: name, event: true });

  const LINKS = [
    ['amazon.com.br/dp/B0G8116VFW', 'Livro: Aprender é para todos'],
    ['amazon.com.br/dp/B0G9M5TJ6C', 'Livro: Mamãe vai, mas volta'],
    ['kiwify.com.br', 'E-book: Aprender é para todos'],
    ['spotify.com', 'Podcast'],
    ['youtube.com', 'YouTube'],
    ['instagram.com', 'Instagram'],
    ['docs.google.com/forms', 'Mentoria: inscrição'],
    ['/metodo-ng', 'Método NG: conhecer'],
  ];

  let area = '';
  const view = () => {
    const next = location.hash === '#comunidade' ? 'comunidade' : 'familias';
    if (next === area || (area && location.hash !== '#comunidade' && location.hash !== '#familias')) return;
    area = next;
    send({ path: '/' + next, title: next === 'comunidade' ? 'Comunidade Neuropp' : 'Para famílias' });
  };
  view();
  addEventListener('hashchange', view);

  addEventListener('click', (e) => {
    const el = e.target.closest?.('a, button');
    if (!el) return;
    const text = el.textContent.trim();
    if (el.matches('#em-casa button')) return event('Cena: ' + text);
    if (el.matches('#sete-dias li button[aria-pressed="false"]')) return event('7 dias: marcou uma atividade');
    const href = el.href || '';
    if (href.includes('wa.me/')) return event('WhatsApp: ' + text);
    const link = LINKS.find(([part]) => href.includes(part));
    if (link) event(link[1]);
  }, true);
})();
