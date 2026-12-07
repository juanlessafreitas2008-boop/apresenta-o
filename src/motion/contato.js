// Contato: o título sobe por marco; as pílulas escolhem o que ela aprova e o botão abre o WhatsApp do Juan já com a
// mensagem montada. O card clicado em Mudanças já marca a pílula certa.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const NUMERO = '5571984652856';
const link = (o) => `https://wa.me/${NUMERO}?text=${encodeURIComponent(`Olá, Juan! Vi a proposta do novo Instagram e quero aprovar: ${o}.`)}`;

export function contato() {
  const secao = document.querySelector('.contato');
  if (!secao) return;
  const titulo = secao.querySelectorAll('.contato__titulo .linha__t');
  const caixa = secao.querySelector('.aprova');
  const zap = secao.querySelector('.aprova__zap');

  gsap.set(titulo, { yPercent: 160 });
  ScrollTrigger.create({
    trigger: secao,
    start: 'top 70%',
    onEnter: () => gsap.to(titulo, { yPercent: 0, duration: 1, ease: 'nb-out', stagger: 0.08, overwrite: true }),
    onLeaveBack: () => gsap.to(titulo, { yPercent: 160, duration: 0.4, ease: 'power2.in', overwrite: true }),
  });

  const atualiza = () => {
    const marcado = caixa.querySelector('input[name="servico"]:checked');
    zap.href = link(marcado ? marcado.closest('.pilula').textContent.trim() : 'Tudo junto');
  };
  caixa.addEventListener('change', atualiza);
  document.addEventListener('click', (e) => {
    const card = e.target.closest('[data-servico]');
    if (!card) return;
    const r = caixa.querySelector(`input[name="servico"][value="${card.dataset.servico}"]`);
    if (r) { r.checked = true; atualiza(); }
  });
  atualiza();
}
