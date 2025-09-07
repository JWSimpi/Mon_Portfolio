document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Empêche l'envoi du formulaire par défaut

        const prenom = document.getElementById('prenom').value;
        const nom = document.getElementById('nom').value;
        const sujet = document.getElementById('sujet').value;
        const message = document.getElementById('message').value;

        // Validation des champs
        if (prenom === '' || nom === '' || sujet === '' || message === '') {
            alert('Veuillez remplir tous les champs du formulaire.');
            return false;
        }

        // Si tout est valide, vous pouvez traiter les données
        console.log('Formulaire valide, envoi des données :');
        console.log('Prénom:', prenom);
        console.log('Nom:', nom);
        console.log('Sujet:', sujet);
        console.log('Message:', message);

        alert('Merci pour votre message ! Il a été envoyé avec succès.');
        form.reset(); // Réinitialise le formulaire
    });
});