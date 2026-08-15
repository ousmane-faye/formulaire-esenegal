function changerOnglet(boutonClique, type) {
  document.querySelectorAll('.btn-onglet').forEach(btn => {
    btn.classList.remove('actif');
    btn.classList.add('inactif');
  });
  boutonClique.classList.add('actif');
  boutonClique.classList.remove('inactif');
  document.getElementById('champ-telephone').style.display = (type === 'telephone') ? 'block' : 'none';
  document.getElementById('champ-email').style.display    = (type === 'email')     ? 'block' : 'none';
}

function afficherMdp() {
  const champ = document.getElementById('mdp');
  const oeil  = document.querySelector('.oeil');
  if (champ.type === 'password') {
    champ.type = 'text';
    oeil.textContent = '👁️';
  } else {
    champ.type = 'password';
    oeil.textContent = '🙈';
  }
}