// MÚSICA DE FUNDO: "Cantos da Floresta", Raízes Caboclas.
// O navegador só libera som depois de um clique ou toque: a música entra no primeiro, a menos que a pessoa a tenha desligado.
const Musica = (() => {
  const VOLUME = .38;
  const ler = () => { try { return localStorage.getItem('jg-musica'); } catch { return null; } };
  const gravar = (v) => { try { localStorage.setItem('jg-musica', v); } catch {} };
  const som = new Audio(); som.preload = 'none'; som.loop = true; som.volume = 0; som.src = 'som/cantos-da-floresta.mp3';
  let ligada = false, avisar = () => {}, rampa = 0;
  // sobe e desce o volume devagar, sem corte seco
  const levar = (alvo, seg, fim) => {
    clearInterval(rampa); const passo = (alvo - som.volume) / (seg * 20);
    rampa = setInterval(() => { const v = som.volume + passo; if (passo === 0 || (passo > 0 ? v >= alvo : v <= alvo)) { som.volume = alvo; clearInterval(rampa); fim?.(); } else som.volume = v; }, 50);
  };
  const ligar = async () => {
    ligada = true; avisar(ligada);
    try { await som.play(); levar(VOLUME, 3); } catch (e) { console.info('Música:', e.message); ligada = false; avisar(ligada); }
  };
  const desligar = () => { ligada = false; avisar(ligada); levar(0, .6, () => som.pause()); };
  document.addEventListener('visibilitychange', () => { if (!ligada) return; if (document.hidden) som.pause(); else som.play().catch(() => {}); });
  return {
    aoMudar(f) { avisar = f; f(ligada); },
    alternar() { gravar(ligada ? '0' : '1'); ligada ? desligar() : ligar(); },
    esperarGesto() {
      if (ler() === '0') return;
      addEventListener('click', (e) => { if (!e.target.closest?.('[data-som]') && !ligada) ligar(); }, { capture: true, once: true });
    },
    get ligada() { return ligada; }
  };
})();
