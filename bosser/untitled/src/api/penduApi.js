const API_URL = 'http://localhost:8080/pendu';

const penduApi = {
    // Récupérer tous les mots
    getMots: async () => {
        const response = await fetch(`${API_URL}/all`);
        if (!response.ok) {
            throw new Error('Erreur lors de la récupération des mots');
        }
        return await response.json();
    },

    // Récupérer un mot par son numéro
    getMotByNumero: async (numero) => {
        const response = await fetch(`${API_URL}/get/${numero}`);
        if (!response.ok) {
            throw new Error('Erreur lors de la récupération du mot');
        }
        return await response.json();
    },

    // Ajouter un nouveau mot
    ajouterMot: async (motData) => {
        // Créer les paramètres de requête
        const params = new URLSearchParams();
        params.append('mot', motData.mot);
        
        const response = await fetch(`${API_URL}/save?${params.toString()}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            }
        });
        if (!response.ok) {
            const error = await response.text();
            throw new Error(error || 'Erreur lors de l\'ajout du mot');
        }
        return await response.json();
    },

    // Mettre à jour un mot existant
    updateMot: async (numero, motData) => {
        // Créer les paramètres de requête
        const params = new URLSearchParams();
        params.append('mot', motData.mot);
        
        const response = await fetch(`${API_URL}/update/${numero}?${params.toString()}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            }
        });
        if (!response.ok) {
            const error = await response.text();
            throw new Error(error || 'Erreur lors de la mise à jour du mot');
        }
        return await response.json();
    },

    // Supprimer un mot par son numéro
    supprimerMot: async (numero) => {
        const response = await fetch(`${API_URL}/delete/${numero}`, {
            method: 'DELETE'
        });
        if (!response.ok) {
            const error = await response.text();
            throw new Error(error || 'Erreur lors de la suppression du mot');
        }
    },
    
    // Récupérer un mot aléatoire
    getRandomMot: async () => {
        const response = await fetch(`${API_URL}/random`);
        if (!response.ok) {
            const error = await response.text();
            throw new Error(error || 'Erreur lors de la récupération d\'un mot aléatoire');
        }
        return await response.json();
    },
    
    importerMots: async (mots) => {
        const response = await fetch(`${API_URL}/import`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ mots })
        });
        
        if (!response.ok) {
            const error = await response.text();
            throw new Error(error || 'Erreur lors de l\'importation des mots');
        }
        return await response.json();
    }
};

export { penduApi };
export default penduApi;
