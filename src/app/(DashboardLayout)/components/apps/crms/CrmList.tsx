import React, { useEffect, useState } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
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

  const onDragEnd = (result) => {
    if (!result.destination) {
      return;
    }

    const updatedEvents = Array.from(events);
    const [movedEvent] = updatedEvents.splice(result.source.index, 1);
    updatedEvents.splice(result.destination.index, 0, movedEvent);

    // Dispatch an action to update the events in the Redux store
    // dispatch(updateEvents(updatedEvents));
  };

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
  useEffect(() => {
    if (!crmData) return;
    if (!crmData.length) return;
    if (!events) return;
  
    console.log('crmData', crmData);
  
    let columnState = {}; // Initialize as an object, not an array
  
    // Create a column for clients
    const clientsCrm = crmData.filter(crm => !crm.crm || crm.crm.length === 0);

    columnState["clients"] = {
      id: 'clients',
      title: 'Clients',
      clients: clientsCrm.map(client => ({
        ...client,
        events: client.evenements ? client.evenements.map(event => event._id) : [] // Store event IDs for linking, ensure evenements exists
      }))
    };
  
     const eventsByDesignation = events.reduce((acc, event) => {
      if (!acc[event.designationEv]) {
        acc[event.designationEv] = [];
      }
      acc[event.designationEv].push(event);
      return acc;
    }, {});

    for (const [designation, eventsArray] of Object.entries(eventsByDesignation)) {
      columnState[designation] = {
        id: designation,
        title: designation,
        cards: eventsArray.map(event => ({
          ...event,
          client: clients.find(client => client._id === event.clientId),
          user: users.find(user => user._id === event.userId),
          createdAt: new Date(event.createdAt).toLocaleDateString(),
        }))
      };
    }
  
    setColumns(columnState);
  
  }, [crmData, events]);
  

  useEffect(() => {
    if (!columns) return;
    console.log('columns', columns);
  }, [columns]);

  return (
    <div>
      <div style={{ marginBottom: '16px' }}>
        <Button variant="contained" onClick={openModal}>
          +
        </Button>
      </div>

      
      <DragDropContext onDragEnd={onDragEnd}>
        <div style={{ display: 'flex' }}>
          {Object.entries(columns).map(([columnId, column]) => (
            <div key={column.id} style={{ margin: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <h2>{column.title}</h2>
              </div>
              <Droppable droppableId={column.id}>
                {(provided) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    style={{
                      background: '#f2f2f2',
                      padding: 8,
                      width: 250,
                      minHeight: 500,
                    }}
                  >
                    {columnId === 'clients' ? (
                      column.clients.map((client, index) => (
                        <Draggable key={client._id} draggableId={client._id} index={index}>
                          {(provided) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              style={{
                                userSelect: 'none',
                                margin: '0 0 8px 0',
                                ...provided.draggableProps.style,
                              }}
                            >
                              <KanbanCard client={client} events={client.events} />
                            </div>
                          )}
                        </Draggable>
                      ))
                    ) : (
                      column.cards.map((event, index) => (
                        <Draggable key={event._id} draggableId={event._id} index={index}>
                          {(provided) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              style={{
                                userSelect: 'none',
                                margin: '0 0 8px 0',
                                ...provided.draggableProps.style,
                              }}
                            >
                              <KanbanCard event={event} />
                            </div>
                          )}
                        </Draggable>
                      ))
                    )}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          ))}
        </div>
      </DragDropContext>


 
      <Modal open={modalIsOpen} onClose={closeModal}>
        <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 400, bgcolor: 'background.paper', boxShadow: 24, p: 4 }}>
          <h2>Ajouter Client</h2>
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
