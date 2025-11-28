import React, { useState } from 'react';
import { usePenduGame } from './PenduGame';

const JeuPendu = () => {
    const [letter, setLetter] = useState('');
    const {
        mot,
        motAffiche,
        lettresTrouvees,
        loading,
        error,
        handleLettreChange: handleLettreChangeOriginal,
        chargerMotAleatoire,
        nbEssais,
        gagne
    } = usePenduGame();

    const handleLettreChange = (e) => {
        const value = e.target.value.toUpperCase();
        if (value === '' || /^[A-Za-z]$/.test(value)) {
            setLetter(value);
            if (value) {
                handleLettreChangeOriginal({ target: { value } });
                setLetter('');
            }
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center my-4">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-red-500 text-center">
                {error}
            </div>
        );
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] p-4 text-center">
            <h1 className="text-3xl font-bold mb-6 text-dark">
                {gagne ? 'Félicitations !' : 'Jeu du Pendu'}
            </h1>
            
            <div className="bg-light p-8 rounded-lg shadow-lg w-full max-w-2xl my-4">
                {gagne ? (
                    <div className="space-y-4">
                        <h2 className="text-2xl font-bold text-primary">
                            Vous avez gagné !
                        </h2>
                        <p className="text-xl">
                            Le mot était : <span className="font-bold">{mot.mot}</span>
                        </p>
                        <p className="text-lg">Nombre d'essais : {nbEssais}</p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        <p className="font-mono font-bold text-3xl my-6 tracking-widest min-h-[3rem]">
                            {motAffiche}
                        </p>
                        
                        <p className="text-sm text-gray-600">
                            Longueur: {mot.mot.length} lettres
                        </p>
                        
                        <p className="text-sm text-gray-600 mb-4">
                            Nombre d'essais : {nbEssais}
                        </p>

                        <div className="mt-6 mb-4">
                            <div className="relative">
                                <input
                                    type="text"
                                    value={letter}
                                    onChange={handleLettreChange}
                                    maxLength={1}
                                    disabled={gagne}
                                    autoComplete="off"
                                    className="w-16 h-16 text-2xl text-center border-2 border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent uppercase"
                                    placeholder="?"
                                />
                                <label className="absolute left-2 -top-2 px-1 text-xs bg-light text-gray-600">
                                    Proposez une lettre
                                </label>
                            </div>
                        </div>
                        
                        <div className="mt-4 p-4 bg-gray-100 rounded-lg">
                            <p className="text-sm text-gray-600 mb-2">
                                Lettres essayées:
                            </p>
                            <div className="flex flex-wrap gap-2 justify-center">
                                {lettresTrouvees.length > 0 ? (
                                    lettresTrouvees.map((lettre, index) => (
                                        <div 
                                            key={index}
                                            className={`w-9 h-9 flex items-center justify-center rounded-full text-white font-bold text-lg
                                                ${mot.mot.toLowerCase().includes(lettre.toLowerCase()) 
                                                    ? 'bg-green-500' 
                                                    : 'bg-red-500'}`}
                                        >
                                            {lettre.toUpperCase()}
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-sm text-gray-500">
                                        Aucune lettre essayée
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <button
                onClick={chargerMotAleatoire}
                disabled={loading}
                className="btn btn-primary mt-6 px-6 py-3 text-lg"
            >
                {loading ? (
                    <span className="flex items-center">
                        <span className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white mr-2"></span>
                        Chargement...
                    </span>
                ) : gagne ? (
                    'Nouvelle partie'
                ) : (
                    'Nouveau mot'
                )}
            </button>
        </div>
    );
};

export default JeuPendu;
