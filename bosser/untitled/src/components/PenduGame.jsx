import { useState, useEffect, useCallback } from 'react';
import getRandomMot from './Random';

export const usePenduGame = () => {
    const [mot, setMot] = useState(null);
    const [motAffiche, setMotAffiche] = useState('');
    const [lettre, setLettre] = useState('');
    const [lettresTrouvees, setLettresTrouvees] = useState(new Set());
    const [nbEssais, setNbEssais] = useState(0);
    const [gagne, setGagne] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const verifierLettre = useCallback((lettreSaisie) => {
        if (!mot || !lettreSaisie || gagne) return false;
        
        const nouvelleLettre = lettreSaisie.toLowerCase();
        const motMinuscule = mot.mot.toLowerCase();
        const nouvellesLettresTrouvees = new Set(lettresTrouvees);
        let lettreTrouvee = false;

        // Vérifier si la lettre a déjà été essayée
        if (nouvellesLettresTrouvees.has(nouvelleLettre)) {
            return false; // Ne fait rien si la lettre a déjà été essayée
        }

        // Ajouter la lettre aux lettres essayées
        nouvellesLettresTrouvees.add(nouvelleLettre);
        setLettresTrouvees(nouvellesLettresTrouvees);

        // Vérifier si la lettre est dans le mot
        let estDansLeMot = false;
        for (let i = 0; i < motMinuscule.length; i++) {
            if (motMinuscule[i] === nouvelleLettre) {
                lettreTrouvee = true;
                estDansLeMot = true;
            }
        }

        // Incrémenter le compteur d'essais seulement si la lettre n'est pas dans le mot
        if (!estDansLeMot) {
            setNbEssais(prev => prev + 1);
        }
        
        // Mettre à jour l'affichage du mot
        const nouveauMotAffiche = mot.mot
            .split('')
            .map((lettre) => 
                nouvellesLettresTrouvees.has(lettre.toLowerCase()) ? lettre : '*'
            )
            .join('');
            
        setMotAffiche(nouveauMotAffiche);
        
        // Vérifier si le mot est complètement trouvé
        if (!nouveauMotAffiche.includes('*')) {
            setGagne(true);
        }
        
        return lettreTrouvee;
    }, [mot, lettresTrouvees, gagne]);

    const handleLettreChange = useCallback((e) => {
        const valeur = e.target.value;
        if (valeur.length <= 1 && /^[a-zA-ZÀ-ÿ]$/.test(valeur)) {
            setLettre(valeur);
            if (valeur) {
                verifierLettre(valeur);
                setLettre('');
            }
        }
    }, [verifierLettre]);

    const chargerMotAleatoire = useCallback(async () => {
        try {
            setLoading(true);
            setError('');
            const nouveauMot = await getRandomMot();
            setMot(nouveauMot);
            setMotAffiche('*'.repeat(nouveauMot.mot.length));
            setLettresTrouvees(new Set());
            setLettre('');
            setNbEssais(0);
            setGagne(false);
        } catch (err) {
            console.error('Erreur:', err);
            setError('Erreur lors du chargement du mot aléatoire');
            setMotAffiche('');
        } finally {
            setLoading(false);
        }
    }, []);

    // Charger un mot au démarrage
    useEffect(() => {
        chargerMotAleatoire();
    }, []);

    return {
        mot,
        motAffiche,
        lettre,
        lettresTrouvees: Array.from(lettresTrouvees),
        loading,
        error,
        nbEssais,
        gagne,
        handleLettreChange,
        chargerMotAleatoire
    };
};
