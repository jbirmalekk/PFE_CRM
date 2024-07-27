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

const KanbanCard = ({ client }) => {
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
    if(!client)return
    console.log('event', event);
    console.log('client', client);

  }, [event, client]);

  return (
    <Card className={classes.card}>
      <div className={`${classes.strip} ${getPriorityClass(client?.priority)}`} />
      <CardContent className={classes.cardContent}>
         {client && (
          <>
            <Typography variant="h6">  {client[0]._id}</Typography>
            <Typography variant="body2">Télèphone: {client.telephone}</Typography>
            <Typography variant="body2">Entreprise: {client.entreprise}</Typography>
            <Typography variant="body2">Date: {client?.date}</Typography>
          </>
        )}
        {/* {event && ( 
          <>
            <Typography variant="body2">Responsable: {event?.user?.firstname} {event?.user?.lastname}</Typography>
            <Typography variant="body2">Date: {new Date(event.date).toLocaleDateString()}</Typography>
            <Typography variant="body2">Avancement: {event.avancement}%</Typography>
          </> */}
        {/* )} */}
      </CardContent>
    </Card>
  );
};

export default KanbanCard;