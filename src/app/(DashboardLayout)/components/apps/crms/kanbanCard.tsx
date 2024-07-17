import React, { useEffect } from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';
import { makeStyles } from '@mui/styles';

const useStyles = makeStyles({
  card: {
    border: '1px solid #ddd',
    borderRadius: '8px',
    height: '150px',
    width: '235px',
    position: 'relative',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    padding: '0',
    boxSizing: 'border-box',
    backgroundColor: '#fff',
  },
  strip: {
    width: '8px',
    backgroundColor: '#2196F3',
    borderTopLeftRadius: '8px',
    borderBottomLeftRadius: '8px',
  },
  cardContent: {
    padding: '16px',
    flex: '1',
  },
  chipContainer: {
    display: 'flex',
    gap: '4px',
    marginTop: '8px',
  },
  lowPriority: {
    backgroundColor: '#2196F3',
  },
  highPriority: {
    backgroundColor: '#9C27B0',
  },
});

const KanbanCard = ({ event }) => {
  const classes = useStyles();

  const getPriorityClass = (priority) => {
    switch (priority) {
      case 'High':
        return classes.highPriority;
      case 'Low':
        return classes.lowPriority;
      default:
        return '';
    }
  };

  useEffect(() => {
    console.log('event', event);
  }, [event]);

  if (!event) {
    return null; // Ajoutez une vérification pour s'assurer que les données de l'événement existent
  }

  return (
    <Card className={classes.card}>
      <div className={`${classes.strip} ${getPriorityClass(event.priority)}`} />
      <CardContent className={classes.cardContent}>
        {event.clients && event.clients.length > 0 && (
          <>
            <Typography variant="h6" gutterBottom>
              {event.clients[0].nom} {event.clients[0].prenom}
            </Typography>
            <Typography variant="body2" color="textSecondary">
              {event.descriptionEv}
            </Typography>
            <Box className={classes.chipContainer}>
              {/* Affichage des labels ici s'ils sont présents */}
            </Box>
            <Typography variant="body2" color="textSecondary">
              Entreprise: {event.clients[0].entreprise}
            </Typography>
            <Typography variant="body2" color="textSecondary">
              Téléphone: {event.clients[0].telephone}
            </Typography>
            {event.clients[0].crm && event.clients[0].crm.length > 0 && (
              <>
                {event.clients[0].crm[0].users && event.clients[0].crm[0].users.length > 0 && (
                  <Typography variant="body2" color="textSecondary">
                    Responsable: {event.clients[0].crm[0].users[0].firstname}
                  </Typography>
                )}
                <Typography variant="body2" color="textSecondary">
                  Date de création du CRM: {new Date(event.clients[0].crm[0].date).toLocaleDateString()}
                </Typography>
              </>
            )}
            {event.createdAt && (
              <Typography variant="body2" color="textSecondary">
                Date de création de l'événement: {new Date(event.createdAt).toLocaleDateString()}
              </Typography>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default KanbanCard;