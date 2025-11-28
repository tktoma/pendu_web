import React, { useState } from 'react';
import { 
    Box, 
    Button, 
    Typography, 
    Paper, 
    List, 
    ListItem, 
    ListItemText, 
    Divider, 
    Alert, 
    LinearProgress,
    Fade
} from '@mui/material';
import { penduApi } from '../api/penduApi';

const ImportMots = ({ onImportComplete }) => {
    const [file, setFile] = useState(null);
    const [motsValides, setMotsValides] = useState([]);
    const [motsInvalides, setMotsInvalides] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile && selectedFile.type === 'text/plain') {
            setFile(selectedFile);
            setError('');
            setSuccess('');
            setMotsValides([]);
            setMotsInvalides([]);
        } else {
            setError('Veuillez sélectionner un fichier texte (.txt)');
            setFile(null);
        }
    };

    const processFile = async () => {
        if (!file) {
            setError('Aucun fichier sélectionné');
            return;
        }

        setLoading(true);
        setError('');
        setSuccess('');

        try {
            const content = await file.text();
            const mots = content
                .split(/\s+/)
                .map(mot => mot.trim())
                .filter(mot => mot.length > 0);

            const valides = [];
            const invalides = [];

            // Vérifier chaque mot
            for (const mot of mots) {
                if (/^[a-zA-ZÀ-ÿ-]{2,30}$/.test(mot)) {
                    valides.push(mot);
                } else {
                    invalides.push(mot);
                }
            }

            setMotsValides(valides);
            setMotsInvalides(invalides);

            if (valides.length === 0) {
                setError('Aucun mot valide trouvé dans le fichier');
            } else {
                setSuccess(`${valides.length} mot(s) valide(s) trouvé(s)`);
            }

        } catch (err) {
            console.error('Erreur lors de la lecture du fichier:', err);
            setError('Erreur lors de la lecture du fichier');
        } finally {
            setLoading(false);
        }
    };

    const importerMots = async () => {
        if (motsValides.length === 0) {
            setError('Aucun mot valide à importer');
            return;
        }

        setLoading(true);
        setError('');

        try {
            // Envoyer les mots valides au serveur
            const result = await penduApi.importerMots(motsValides);
            setSuccess(`${result.nbMotsAjoutes} mot(s) ajouté(s) avec succès`);
            setMotsValides([]);
            setFile(null);
            
            // Notifier le composant parent de la mise à jour
            if (onImportComplete) {
                onImportComplete();
            }
        } catch (err) {
            console.error('Erreur lors de l\'importation des mots:', err);
            setError('Erreur lors de l\'importation des mots');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box sx={{ mt: 4, mb: 4 }}>
            <Paper elevation={3} sx={{ p: 3 }}>
                <Typography variant="h6" gutterBottom>
                    Importer des mots depuis un fichier
                </Typography>
                
                <Box sx={{ mb: 2 }}>
                    <input
                        accept=".txt"
                        style={{ display: 'none' }}
                        id="import-file"
                        type="file"
                        onChange={handleFileChange}
                        disabled={loading}
                    />
                    <label htmlFor="import-file">
                        <Button 
                            variant="contained" 
                            component="span"
                            disabled={loading}
                        >
                            Sélectionner un fichier
                        </Button>
                    </label>
                    
                    {file && (
                        <Typography variant="body2" sx={{ mt: 1 }}>
                            Fichier sélectionné : {file.name}
                        </Typography>
                    )}
                    
                    {file && (
                        <Button
                            variant="contained"
                            color="primary"
                            onClick={processFile}
                            disabled={loading}
                            sx={{ ml: 2 }}
                        >
                            Vérifier les mots
                        </Button>
                    )}
                    
                    {motsValides.length > 0 && (
                        <Button
                            variant="contained"
                            color="success"
                            onClick={importerMots}
                            disabled={loading}
                            sx={{ ml: 2, position: 'relative', overflow: 'hidden' }}
                        >
                            <Fade in={importing}>
                                <LinearProgress 
                                    variant="determinate" 
                                    value={progress}
                                    sx={{
                                        position: 'absolute',
                                        bottom: 0,
                                        left: 0,
                                        right: 0,
                                        height: 4,
                                        '& .MuiLinearProgress-bar': {
                                            transition: 'transform 0.3s ease'
                                        }
                                    }}
                                />
                            </Fade>
                            {importing ? (
                                `Importation... ${progress}%`
                            ) : (
                                `Importer ${motsValides.length} mot(s) valide(s)`
                            )}
                        </Button>
                    )}
                </Box>
                
                {error && (
                    <Alert severity="error" sx={{ mb: 2 }}>
                        {error}
                    </Alert>
                )}
                
                {success && (
                    <Alert severity="success" sx={{ mb: 2 }}>
                        {success}
                    </Alert>
                )}
                
                <Box sx={{ display: 'flex', mt: 3, gap: 3 }}>
                    {motsValides.length > 0 && (
                        <Paper sx={{ p: 2, flex: 1 }}>
                            <Typography variant="subtitle1" color="success.main" gutterBottom>
                                Mots valides ({motsValides.length})
                            </Typography>
                            <List dense sx={{ maxHeight: 200, overflow: 'auto' }}>
                                {motsValides.map((mot, index) => (
                                    <React.Fragment key={`valide-${index}`}>
                                        <ListItem>
                                            <ListItemText primary={mot} />
                                        </ListItem>
                                        {index < motsValides.length - 1 && <Divider />}
                                    </React.Fragment>
                                ))}
                            </List>
                        </Paper>
                    )}
                    
                    {motsInvalides.length > 0 && (
                        <Paper sx={{ p: 2, flex: 1 }}>
                            <Typography variant="subtitle1" color="error" gutterBottom>
                                Mots non conformes ({motsInvalides.length})
                            </Typography>
                            <List dense sx={{ maxHeight: 200, overflow: 'auto' }}>
                                {motsInvalides.map((mot, index) => (
                                    <React.Fragment key={`invalide-${index}`}>
                                        <ListItem>
                                            <ListItemText 
                                                primary={mot} 
                                                primaryTypographyProps={{ color: 'error' }}
                                            />
                                        </ListItem>
                                        {index < motsInvalides.length - 1 && <Divider />}
                                    </React.Fragment>
                                ))}
                            </List>
                        </Paper>
                    )}
                </Box>
                
                <Typography variant="caption" display="block" sx={{ mt: 2, color: 'text.secondary' }}>
                    Format attendu : Un mot par ligne ou séparés par des espaces. 
                    Les caractères spéciaux et les chiffres ne sont pas autorisés.
                </Typography>
            </Paper>
        </Box>
    );
};

export default ImportMots;
