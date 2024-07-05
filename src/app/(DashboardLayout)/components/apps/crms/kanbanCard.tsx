import React from 'react';
import { Card, CardContent, Typography, Chip, Box } from '@mui/material';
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
  priorityChip: {
    position: 'absolute',
    top: '8px',
    right: '8px',
    backgroundColor: '#e0e0e0',
    color: '#000',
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

  return (
    <Card className={classes.card}>
      <div className={`${classes.strip} ${getPriorityClass(event.priority)}`} />
      <CardContent className={classes.cardContent}>
        <Typography variant="h6" gutterBottom>
          {event.designationEv}
        </Typography>
        <Typography variant="body2" color="textSecondary">
          {event.descriptionEv}
        </Typography>
        <Box className={classes.chipContainer}>
          {event.labels && event.labels.map((label) => (
            <Chip key={label} label={label} variant="outlined" size="small" />
          ))}
        </Box>
        {event.client && (
          <div>
            <Typography variant="body2" color="textSecondary">
              Client: {event.client.nom} {event.client.prenom}
            </Typography>
            <Typography variant="body2" color="textSecondary">
              Entreprise: {event.client.entreprise || 'N/A'}
            </Typography>
            <Typography variant="body2" color="textSecondary">
              Téléphone: {event.client.telephone || 'N/A'}
            </Typography>
          </div>
        )}
        {event.users && event.users.length > 0 && (
          <Typography variant="body2" color="textSecondary">
            Responsable: {event.users[0].firstname} {event.users[0].lastname}
          </Typography>
        )}
        {event.date && (
          <Typography variant="body2" color="textSecondary">
            Date: {new Date(event.date).toLocaleDateString()}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};

export default KanbanCard;
