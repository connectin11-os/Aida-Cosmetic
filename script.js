// 🌸 Bouton "Contactez-nous" → redirige vers WhatsApp
document.getElementById("contactBtn").addEventListener("click", function() {
  // Remplace le numéro ci-dessous par ton vrai numéro WhatsApp (format international sans + ni 0 au début)
  const numero = "221771234567"; // Exemple pour le Sénégal
  const message = "Bonjour Éclat Naturel 🌸 ! J’aimerais en savoir plus sur vos produits.";
  const url = `https://wa.me/${numero}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
});

// 🌺 Animation d'apparition des produits
const cartes = document.querySelectorAll('.carte');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.2 });
cartes.forEach(carte => observer.observe(carte));
