import { penduApi } from '../api/penduApi';

/**
 * Récupère un mot aléatoire depuis l'API
 * @returns {Promise<{mot: string, numeroMot: number}>} Un objet contenant le mot et son numéro
 * @throws {Error} Si une erreur survient lors de la récupération
 */
const getRandomMot = async () => {
    try {
        const response = await penduApi.getRandomMot();
        return {
            mot: response.mot,
            numeroMot: response.numeroMot
        };
    } catch (error) {
        console.error('Erreur lors de la récupération du mot aléatoire:', error);
        throw new Error('Impossible de récupérer un mot aléatoire');
    }
};

export default getRandomMot;