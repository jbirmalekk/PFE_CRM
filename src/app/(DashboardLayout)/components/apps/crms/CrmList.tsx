import React, { useEffect, useState } from 'react';
// import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import Modal from '@mui/material/Modal';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import axios from 'axios';
import { useSelector, useDispatch } from 'react-redux';
import { fetchEvents, selectEvents } from '@/store/apps/event/EventSlice';
import { fetchClients, selectClients } from '@/store/apps/client/ClientSlice';
import { fetchUsers, selectUsers } from '@/store/apps/user/UserSlice';
import { fetchCrms, selectCrm } from '@/store/apps/crm/CrmSlice';
import KanbanCard from './kanbanCard';
import { headersKanban, data } from "./data";
import { extend, addClass, registerLicense } from "@syncfusion/ej2-base";
import { Card, CardContent, Typography, Box } from '@mui/material';
import { makeStyles } from '@mui/styles';
import DeleteIcon from '@mui/icons-material/Delete';

import {
  KanbanComponent,
  ColumnsDirective,
  ColumnDirective,
} from "@syncfusion/ej2-react-kanban";
registerLicense(
  "ORg4AjUWIQA/Gnt2U1hhQlJBfVddXGpWfFN0QXNRdV1yflFGcC0sT3RfQFljTnxTdk1nXnxXd3BQRQ=="
);
const CrmList = () => {
  const dispatch = useDispatch();
  const events = useSelector(selectEvents);
  const users = useSelector(selectUsers);
  const clients = useSelector(selectClients);
  const crms = useSelector(selectCrm);

  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState('');
  const [selectedUser, setSelectedUser] = useState('');
  const [selectedClient, setSelectedClient] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [crmData, setCrmData] = useState([]);
  const [columns, setColumns] = useState({});
  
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
})

  useEffect(() => {
    const fetchClient = async () => {
      try {
        const resultAction = dispatch(fetchClients());
        const result = await resultAction;
      } catch (error) {
        console.error(error);
      }
    };
    fetchClient();
  }, []);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const resultAction = dispatch(fetchEvents());
        const result = await resultAction;
      } catch (error) {
        console.error(error);
      }
    };
    fetchEvent();
  }, []);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const resultAction = dispatch(fetchUsers());
        const result = await resultAction;
      } catch (error) {
        console.error(error);
      }
    };
    fetchUser();
  }, []);

  useEffect(() => {
    const fetchCrm = async () => {
      try {
        const resultAction = dispatch(fetchCrms());
        const result = await resultAction;
        console.log('result', result);
        setCrmData(result.payload);
      } catch (error) {
        console.error(error);
      }
    };
    fetchCrm();
  }, []);

  useEffect(() => {
    if (events.length > 0) {
      setSelectedEvent(events[0]._id);
    }
  }, [events]);

  useEffect(() => {
    if (!crmData) return
    console.log('crmData', crmData)
  }, [crmData])

  const openModal = () => {
    setModalIsOpen(true);
  };

  const closeModal = () => {
    setModalIsOpen(false);
  };

  const handleAddClient = async (e) => {
    e.preventDefault();

    try {
      const newCrmEntry = {
        clientIds: [selectedClient],
        eventIds: [selectedEvent],
        userIds: [selectedUser],
        date: selectedDate,
      };
      console.log('New CRM Entry:', newCrmEntry); // Vérifiez la structure des données envoyées
      const headers = { 'Content-Type': 'application/json' };
      const response = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/crm/createCrm`, newCrmEntry, { headers });

      // Refetch the CRM data to update the state
      const resultAction = await dispatch(fetchCrms());
      console.log('Fetch CRMs Result:', resultAction.payload); // Vérifiez les données récupérées
      setCrmData(resultAction.payload);

      closeModal();
    } catch (error) {
      console.error('Error during registration:', error);
    }
  };
  
  const handleDeleteClick = async (crmIdd: { id: any; }) => {
    console.log('crmId', crmIdd)

    try {
        await axios.delete(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/plan/deletePlan/${crmIdd}`)
            .then(response => {
                console.log('Event deleted successfully');
                //fetchPlan();
            })
            .catch(error => {
                console.error('Error deleting event:', error);

            });
    } catch (error) {
        console.error('Unexpected error:', error);
    }

};

  function cardTemplate(props) {
    const classes = useStyles();

    return (
      <>
        {props.client && props.client.length != null ? (
          <Card className={classes.card}>
            <div className={`${classes.strip}`} />
            <CardContent className={classes.cardContent}>
                  {/* <Typography variant="h6">  {props.client[0]._id}</Typography> */}
                  {/* <Typography variant="body2">Télèphone: {props.client[0].telephone}</Typography>
                  <Typography variant="body2">Entreprise: {props.client[0].entreprise}</Typography> */}
                  <Typography variant="body2">Responsable: {props.users[0].firstname} {props.users[0].lastname} </Typography>
                  <Typography variant="body2">Date: {props.date}</Typography>
                  <Typography variant="body2">Avencement: {props.evenements[0].avancement} %</Typography>
                  <div >
                    <DeleteIcon onClick={() => handleDeleteClick(props._id)}  style={{ color: 'red' }} />
                  </div>

            </CardContent>
          </Card>
        )
          : <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <Button variant="contained" onClick={openModal}>
          Create
        </Button></div>}
      </>

      //   <table className="card-template-wrap">
      //     <tbody>
      //       <tr>
      //         <td className="CardHeader">Id:</td>
      //         <td>{props._id}</td>
      //       </tr>
      //       <tr>
      //         <td className="CardHeader">UserName:</td>
      //         <td>{props.client[0].nom} {props.client[0].prenom}</td>
      //       </tr>
      //       <tr>
      //         <td className="CardHeader">Priority:</td>
      //         <td>{props.Priority}</td>
      //       </tr>
      //       <tr>
      //         <td className="CardHeader">Summary:</td>
      //         <td>{props.Summary}</td>
      //       </tr>
      //     </tbody>
      //   </table>
      // ) : (
      //   ""
      // )}

    );
  }

  useEffect(() => {
    console.log('data', data)
  }, [data])
  return (
    <div>
      <div style={{ marginBottom: '16px' }}>
        <Button variant="contained" onClick={openModal}>
          Create CRM
        </Button>
      </div>
      {crmData.length > 0 && events.length > 0 ? (
        <KanbanComponent
          id="kanban"
          keyField="designationEv"
          dataSource={crmData}
          cardSettings={{
            contentField: "Summary",
            headerField: "designationEv",
            template: cardTemplate.bind(this),
          }}
          swimlaneSettings={{ keyField: "client_id", textField: "client_name" }}
        >
          <ColumnsDirective>
            {events.map((header, index) => (
              <ColumnDirective
                key={index}
                headerText={header.designationEv}
                keyField={header.designationEv}
              />
            ))}
          </ColumnsDirective>
        </KanbanComponent>
      ) : ""}
      <Modal open={modalIsOpen} onClose={closeModal}>
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 400,
            bgcolor: 'background.paper',
            boxShadow: 24,
            p: 4,
          }}
        >
          <h2 style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>Ajouter Client</h2>
          <form>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', marginBottom: '8px' }}>Client</label>
              <Select
                fullWidth
                value={selectedClient}
                onChange={(e) => setSelectedClient(e.target.value)}
                displayEmpty
                margin="normal"
              >
                <MenuItem value="" disabled>Sélectionner un client</MenuItem>
                {clients.map((client) => (
                  <MenuItem key={client._id} value={client._id}>{client.nom} {client.prenom}</MenuItem>
                ))}
              </Select>
            </div>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', marginBottom: '8px' }}>Événement</label>
              <Select
                fullWidth
                value={selectedEvent}
                onChange={(e) => setSelectedEvent(e.target.value)}
                displayEmpty
                margin="normal"
              >
                <MenuItem value="" disabled>Sélectionner un événement</MenuItem>
                {events.map((event) => (
                  <MenuItem key={event._id} value={event._id}>{event.designationEv}</MenuItem>
                ))}
              </Select>
            </div>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', marginBottom: '8px' }}>Responsable</label>
              <Select
                fullWidth
                value={selectedUser}
                onChange={(e) => setSelectedUser(e.target.value)}
                displayEmpty
                margin="normal"
              >
                <MenuItem value="" disabled>Sélectionner un responsable</MenuItem>
                {users.map((user) => (
                  <MenuItem key={user._id} value={user._id}>{user.firstname} {user.lastname}</MenuItem>
                ))}
              </Select>
            </div>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', marginBottom: '8px' }}>Date</label>
              <TextField
                type="date"
                fullWidth
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                margin="normal"
              />
            </div>
            <Button variant="contained" color="primary" onClick={handleAddClient} style={{ marginTop: '16px', backgroundColor: 'green' }}>Ajouter</Button>
            <Button variant="outlined" color="error" onClick={closeModal} style={{ marginTop: '16px', marginLeft: '8px' }}>Annuler</Button>
          </form>
        </Box>
      </Modal>
    </div>
  );
};

export default CrmList;
