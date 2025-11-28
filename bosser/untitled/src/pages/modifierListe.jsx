import React, { useState, useEffect } from 'react';
import { 
    Button, 
    TextField, 
    Table, 
    TableBody, 
    TableCell, 
    TableContainer, 
    TableHead, 
    TableRow, 
    Paper, 
    IconButton, 
    Dialog, 
    DialogTitle, 
    DialogContent, 
    DialogActions, 
    Snackbar, 
    Alert,
    Box,
    Typography
} from '@mui/material';
import { Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon, CloudUpload as CloudUploadIcon } from '@mui/icons-material';
import penduApi from '../api/penduApi';
import ImportMots from '../components/ImportMots';

const ModifierListe = () => {
  const [mots, setMots] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [currentMot, setCurrentMot] = useState({ mot: '', numeroMot: 0 });
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [loading, setLoading] = useState(true);

  // Charger la liste des mots
  useEffect(() => {
    chargerMots();
  }, []);

  const chargerMots = async () => {
    try {
      setLoading(true);
      const response = await penduApi.getMots();
      // La réponse est directement le tableau des mots, pas besoin de .data
      setMots(response || []);
    } catch (error) {
      console.error('Erreur lors du chargement des mots:', error);
      showSnackbar('Erreur lors du chargement des mots', 'error');
      setMots([]); // Assurez-vous que mots est toujours un tableau
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDialog = (mot = null) => {
    if (mot) {
      // Mode édition - on garde le numéro existant
      setCurrentMot({ mot: mot.mot, numeroMot: mot.numeroMot });
      setEditingId(mot.numeroMot); // On utilise le numéro comme identifiant
    } else {
      // Mode création - pas de numéro, il sera attribué par le backend
      setCurrentMot({ mot: '' });
      setEditingId(null);
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setCurrentMot({ mot: '', numeroMot: 0 });
    setEditingId(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentMot(prev => ({
      ...prev,
      [name]: name === 'numeroMot' ? parseInt(value) || 0 : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        // Mise à jour d'un mot existant
        await penduApi.updateMot(editingId, { mot: currentMot.mot });
        showSnackbar('Mot mis à jour avec succès', 'success');
      } else {
        // Ajout d'un nouveau mot - on envoie uniquement le mot
        await penduApi.ajouterMot({ mot: currentMot.mot });
        showSnackbar('Mot ajouté avec succès', 'success');
      }
      handleCloseDialog();
      await chargerMots();
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
      showSnackbar(error.message || 'Erreur lors de la sauvegarde', 'error');
    }
  };

  const handleDelete = async (numeroMot) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce mot ?')) {
      try {
        await penduApi.supprimerMot(numeroMot);
        showSnackbar('Mot supprimé avec succès', 'success');
        await chargerMots(); // Attendre le rechargement des mots
      } catch (error) {
        console.error('Erreur lors de la suppression:', error);
        showSnackbar(error.message || 'Erreur lors de la suppression', 'error');
      }
    }
  };

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar(prev => ({ ...prev, open: false }));
  };

  const handleImportComplete = () => {
    chargerMots();
    showSnackbar('Mots importés avec succès', 'success');
  };

  return (
    <div style={{ padding: '20px' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1">Gestion des mots</Typography>
        <Box>
          <Button 
            variant="outlined" 
            startIcon={<CloudUploadIcon />}
            onClick={() => document.getElementById('import-file').click()}
            sx={{ mr: 2 }}
          >
            Importer depuis un fichier
          </Button>
          <Button 
            variant="contained" 
            color="primary" 
            startIcon={<AddIcon />}
            onClick={() => handleOpenDialog()}
          >
            Ajouter un mot
          </Button>
        </Box>
      </Box>
      
      {/* Composant d'importation de fichiers */}
      <ImportMots onImportComplete={handleImportComplete} />
      
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>#</TableCell>
              <TableCell>Mot</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={3} align="center">Chargement en cours...</TableCell>
              </TableRow>
            ) : mots.length === 0 ? (
              <TableRow>
                <TableCell colSpan={3} align="center">Aucun mot trouvé</TableCell>
              </TableRow>
            ) : (
              mots.map((mot) => (
                <TableRow key={mot.id}>
                  <TableCell>{mot.numeroMot}</TableCell>
                  <TableCell>{mot.mot}</TableCell>
                  <TableCell>
                    <IconButton color="primary" onClick={() => handleOpenDialog(mot)}>
                      <EditIcon />
                    </IconButton>
                    <IconButton color="error" onClick={() => handleDelete(mot.numeroMot)}>
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Boîte de dialogue pour ajouter/modifier un mot */}
      <Dialog open={openDialog} onClose={handleCloseDialog}>
        <form onSubmit={handleSubmit}>
          <DialogTitle>{editingId ? 'Modifier le mot' : 'Ajouter un mot'}</DialogTitle>
          <DialogContent>
            <TextField
              autoFocus
              margin="dense"
              name="mot"
              label="Mot"
              type="text"
              fullWidth
              variant="outlined"
              value={currentMot.mot || ''}
              onChange={handleInputChange}
              required
              style={{ marginBottom: '20px' }}
            />
            {editingId && (
              <TextField
                margin="dense"
                name="numeroMot"
                label="Numéro"
                type="number"
                fullWidth
                variant="outlined"
                value={currentMot.numeroMot || ''}
                onChange={handleInputChange}
                disabled
              />
            )}
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>Annuler</Button>
            <Button type="submit" variant="contained" color="primary">
              {editingId ? 'Mettre à jour' : 'Ajouter'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Snackbar pour les notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default ModifierListe;