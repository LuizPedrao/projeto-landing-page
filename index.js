document.addEventListener('DOMContentLoaded', function () {
  // Pegando os elementos do carrossel
  const setaDireita = document.getElementById('setadireita');
  const setaEsquerda = document.getElementById('setaesquerda');
  const leonardo = document.getElementById('leonardo');
  const samantha = document.getElementById('samantha');
  const bruna = document.getElementById('bruna'); // se quiser usar depois

  function rolarParaDireita() {
    // some o Leonardo e mostra a Samantha
    leonardo.style.display = 'none';
    samantha.style.display = 'flex';

    // seta direita some, seta esquerda aparece
    setaDireita.style.display = 'none';
    setaEsquerda.style.display = 'flex';
  }

  function rolarParaEsquerda() {
    // volta: mostra Leonardo e esconde Samantha
    leonardo.style.display = 'flex';
    samantha.style.display = 'none';

    // volta: seta direita volta, seta esquerda some
    setaDireita.style.display = 'flex';
    setaEsquerda.style.display = 'none';
  }

  // Liga as funções nos cliques das setas
  setaDireita.addEventListener('click', rolarParaDireita);
  setaEsquerda.addEventListener('click', rolarParaEsquerda);
});



// Validação simples do formulário
const form = $('#lead');
const msg = $('#msg');
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/i;
function err(field, m=''){
  const small = field.parentElement.querySelector('.error');
  if (small) small.textContent = m;
  field.setAttribute('aria-invalid', m ? 'true' : 'false');
}
form?.addEventListener('submit', (e)=>{
  e.preventDefault();
  const nome = $('#nome');
  const email = $('#email');
  let ok = true;
  if (!nome.value.trim() || nome.value.trim().length < 3){ err(nome, 'Informe seu nome.'); ok=false;} else err(nome,'');
  if (!emailRe.test(email.value)){ err(email, 'E-mail inválido.'); ok=false;} else err(email,'');
  if (!ok) return;
  const lead = { nome:nome.value.trim(), email:email.value.trim(), texto:$('#texto').value.trim(), createdAt:new Date().toISOString() };
  const leads = JSON.parse(localStorage.getItem('dnc_leads') || '[]');
  leads.push(lead);
  localStorage.setItem('dnc_leads', JSON.stringify(leads));
  form.reset();
  msg.textContent = 'Recebemos seus dados! Em breve você receberá o acesso.';
  setTimeout(()=> msg.textContent = '', 6000);
});