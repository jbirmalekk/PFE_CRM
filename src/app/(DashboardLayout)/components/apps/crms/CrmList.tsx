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
import KanbanCard from './KanbanCard';

const CrmList = () => {
  const dispatch = useDispatch();
  const events = useSelector(selectEvents);
  const clients = useSelector(selectClients);
  const users = useSelector(selectUsers);

  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState('');
  const [selectedUser, setSelectedUser] = useState('');
  const [selectedClient, setSelectedClient] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [crmData, setCrmData] = useState([]);

  useEffect(() => {
    dispatch(fetchEvents());
    dispatch(fetchClients());
    dispatch(fetchUsers());
    fetchCrmData();
  }, [dispatch]);

  useEffect(() => {
    console.log('Events:', events);
    console.log('Clients:', clients);
    console.log('Users:', users);
    if (events.length > 0) {
      setSelectedEvent(events[0]._id);
    }
  }, [events, clients, users]);

  const fetchCrmData = async () => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/crm/`);
      console.log('CRM Data:', response.data.data);
      setCrmData(response.data.data);
    } catch (error) {
      console.error('Error fetching CRM data:', error);
    }
  };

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

  const handleAddClient = async () => {
    try {
      const response = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/crm/createCrm`, {
        clientIds: [selectedClient],
        eventIds: [selectedEvent],
        userIds: [selectedUser],
        date: selectedDate,
      });

      const newCrmEntry = response.data.data;
      const client = clients.find(c => c._id === selectedClient);
      newCrmEntry.client = client;

      console.log('New CRM Entry:', newCrmEntry);

      setCrmData([...crmData, newCrmEntry]);
      closeModal();
    } catch (error) {
      console.error('Error adding client:', error);
    }
  };

  const columns = events.reduce((acc, event) => {
    if (!acc[event.designationEv]) {
      acc[event.designationEv] = {
        id: event.designationEv,
        title: event.designationEv,
        events: [],
      };
    }
    acc[event.designationEv].events.push(event);
    return acc;
  }, {
    clients: {
      id: 'clients',
      title: 'Clients',
      events: crmData.filter(data => data.client).map(data => ({
        ...data,
        designationEv: `${data.client.nom} ${data.client.prenom}`,
        descriptionEv: '',
      })),
    },
  });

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
                    {column.events.map((event, index) => (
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
                    ))}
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
