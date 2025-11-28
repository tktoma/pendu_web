import { useState, useEffect, useCallback } from 'react';
import { penduApi } from "../api/penduApi";

export const usePendu = () => {
    const [mot, setMot] = useState('');
    const [id, setId] = useState('');
    const [resultat, setResultat] = useState('');
    const [mots, setMots] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    // Fonction pour charger les mots
    const fetchMots = useCallback(async () => {
        setIsLoading(true);
        try {
            const data = await penduApi.getAllMots();
            setMots(data);
        } catch (error) {
            console.error('Erreur:', error);
            setResultat('Erreur lors du chargement des mots');
        } finally {
            setIsLoading(false);
        }
    }, []); // Empty dependency array since we're not using any external values

    // Chargement initial
    useEffect(() => {
        fetchMots();
    }, [fetchMots]);

    // Gestion de l'ajout d'un mot
    const handleSaveMot = async () => {
        if (!mot.trim()) {
            setResultat('Veuillez entrer un mot');
            return;
        }

        setIsLoading(true);
        try {
            await penduApi.saveMot(mot);
            setMot('');
            await fetchMots();
            setResultat('Mot enregistré avec succès');
        } catch (error) {
            console.error('Erreur:', error);
            setResultat('Erreur lors de l\'enregistrement');
        } finally {
            setIsLoading(false);
        }
    };

    // Gestion de la suppression d'un mot
    const handleDeleteMot = async (idToDelete) => {
        if (!idToDelete) {
            setResultat('Veuillez spécifier un ID à supprimer');
            return;
        }

        setIsLoading(true);
        try {
            await penduApi.deleteMot(idToDelete);
            await fetchMots();
            setResultat('Mot supprimé avec succès');
        } catch (error) {
            console.error('Erreur:', error);
            setResultat('Erreur lors de la suppression');
        } finally {
            setIsLoading(false);
        }
    };

    // Gestion de la recherche d'un mot
    const handleGetMot = async () => {
        if (!id) {
            setResultat('Veuillez spécifier un ID');
            return;
        }

        setIsLoading(true);
        try {
            const data = await penduApi.getMot(id);
            setResultat(`Mot trouvé : ${data.mot}`);
        } catch (error) {
            console.error('Erreur:', error);
            setResultat('Aucun mot trouvé avec cet ID');
        } finally {
            setIsLoading(false);
        }
    };

    return {
        // États
        mot,
        setMot,
        id,
        setId,
        resultat,
        mots,
        isLoading,

        // Handlers
        handleGetMot,
        handleSaveMot,
        handleDeleteMot
    };
};
