// On attend que le document soit complètement chargé pour éviter l'erreur "null"
document.addEventListener("DOMContentLoaded", () => {
  const button = document.querySelector(".btn");
  const coinImg = document.querySelector(".hd");
  const resultText = document.querySelector(".result");

  // On vérifie si les éléments existent bien dans la page avant de continuer
  if (!button || !coinImg || !resultText) {
    console.error("Un ou plusieurs éléments HTML sont introuvables. Vérifie tes classes !");
    return;
  }

  button.addEventListener("click", () => {
    // 1. Réinitialiser l'animation (permet de relancer au clic successif)
    coinImg.classList.remove("flip");
    void coinImg.offsetWidth; // Astuce "reflow" pour forcer le redémarrage de l'animation
    coinImg.classList.add("flip");

    // 2. Désactiver le bouton et changer le texte pendant le lancer
    button.disabled = true;
    resultText.textContent = "Lancé en cours...";

    // 3. Calcul du résultat (50% de chance)
    const isHead = Math.random() < 0.5;
    const result = isHead ? "Head" : "Tail";

    // 4. Attendre la fin de l'animation (1 seconde) pour afficher le résultat
    setTimeout(() => {
      // Mise à jour de l'image
      coinImg.src = isHead 
        ? "resources/heads.svg" 
        : "resources/tails.svg";

      // Mise à jour du texte final
      resultText.textContent = result;

      // Réactiver le bouton pour le prochain essai
      button.disabled = false;
    }, 1000);
  });
});