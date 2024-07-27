import React, { useState, useEffect } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { Button, Checkbox, Dialog, DialogActions, DialogContent, DialogTitle, FormControl, Grid, InputLabel, ListItemText, MenuItem, Select, TextField } from "@mui/material";
import { fetchEvents, selectEvents } from '@/store/apps/event/EventSlice';
import { fetchClients, selectClients } from '@/store/apps/client/ClientSlice';
import { fetchUsers, selectUsers } from '@/store/apps/user/UserSlice';
import { useDispatch, useSelector } from "react-redux";
import axios from 'axios';
const CalendarComponent = () => {
    // États pour gérer les événements et les données liées
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [openDialog, setOpenDialog] = useState(false);
    const [events, setEvents] = useState([]);
    const dispatch = useDispatch();

    const event = useSelector(selectEvents);
    const users = useSelector(selectUsers);
    const clients = useSelector(selectClients);
    const [selectedClient, setSelectedClient] = useState('');
    const [selectedUser, setSelectedUser] = useState([]); // Initialisez comme un tableau vide
    const [selectedEventt, setSelectedEventt] = useState('');
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');
    const [description, setDescription] = useState('');
    const [type, setType] = useState('');
    const [meet, setMeet] = useState('');
    const [address, setAddress] = useState('');

    const isMobile = typeof window !== "undefined" && window.matchMedia("(max-width: 768px)").matches;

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
      }, [dispatch]);
    
      useEffect(() => {
        const fetchEvent = async () => {
          try {
            const resultAction = dispatch(fetchEvents());
            const result = await resultAction;
            setEvents(result.payload.map(ev => ({
                id: ev._id,
                title: ev.designationEv,
                start: new Date(ev.startDate),
                end: new Date(ev.endDate),
                classNames: ['pinned-day'] // Ajoutez une classe personnalisée
            })));
          } catch (error) {
            console.error(error);
          }
        };
        fetchEvent();
      }, [dispatch]);
    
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
      }, [dispatch]);

    // Gérer l'ouverture et la fermeture de la modal
    const handleOpenModal = (event: React.SetStateAction<null>) => {
        setSelectedEvent(event);
        setOpenDialog(true);
    };

    const handleCloseModal = () => {
        setOpenDialog(false);
        setSelectedEvent(null);
        setSelectedClient('');
        setSelectedUser([]); // Réinitialisez à un tableau vide
        setSelectedEventt('');
        setStartTime('');
        setEndTime('');
        setDescription('');
        setType('');
        setMeet('');
        setAddress('');
    };

    const handleEventClick = (clickInfo) => {
        const event = {
            id: clickInfo.event.id,
            title: clickInfo.event.title,
            start: clickInfo.event.startStr,
            end: clickInfo.event.endStr,
            description: clickInfo.event.extendedProps.description || "No description",
        };
        setSelectedEvent(event);
        setOpenDialog(true);
    };

    const handleDateSelect = (selectInfo) => {
        let copy = {
            start: selectInfo.startStr,
            end: selectInfo.endStr,
            type: "10",
        };

        setSelectedEvent(copy);
        setOpenDialog(true);
    };

    const handleAddClick = async (e: { preventDefault: () => void; }) => {
        e.preventDefault();
        try {
            const newPlan = {
                startDate: new Date(selectedEventt.start),
                endDate: new Date(selectedEventt.end),
                startTime,
                endTime,
                description,
                type,
                meet,
                address,
                clientIds: [selectedClient],
                userIds: selectedUser,
                eventIds: [selectedEventt]
            };
    
            console.log('New Event Data:', newPlan);
            const headers = { 'Content-Type': 'application/json' };
            const response = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/plan/createPlan`, newPlan, { headers });
    
            const createdEvent = response.data.data;
    
            setEvents((prevEvents) => [
                ...prevEvents,
                {
                    id: createdEvent._id,
                    title: createdEvent.description,
                    start: new Date(`${createdEvent.startDate}T${startTime}`),
                    end: new Date(`${createdEvent.endDate}T${endTime}`),
                    classNames: ['pinned-day'] // Ajoutez une classe personnalisée
                },
            ]);
    
            handleCloseModal();
        } catch (error) {
            console.error('Error creating event:', error);
        }
    };
   
    // function renderRows(arr){
    //     arr.forEach(({id,todo,date})=>{
    //         addEventListener({
    //             id:id
    //             title:todo,
    //             start: date,
    //         })
    //     })
    // }
    

    return (
        <div>
            <FullCalendar
                plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                initialDate={new Date()} // Date initiale épinglée
                firstDay={1}
                headerToolbar={{
                    left: "prev,next today",
                    center: "title",
                    right: isMobile ? "timeGridWeek,timeGridDay" : "dayGridMonth,timeGridWeek,timeGridDay",
                }}
                initialView={isMobile ? "timeGridWeek" : "dayGridMonth"}
                editable={false}
                selectable={true}
                selectMirror={true}
                dayMaxEvents={true}
                weekends={true}
                events={events}
                eventClick={handleEventClick}
                select={handleDateSelect}
                className="custom-calendar"
                
            />
            <Dialog
                open={openDialog}
                onClose={handleCloseModal}
                PaperProps={{
                    style: {
                        width: '50vw',
                        height: 'auto',
                        maxWidth: "none",
                        borderRadius: '8px',
                    },
                }}
                sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
            >
                <DialogTitle sx={{ textAlign: 'center' }}>Planification Information</DialogTitle>
                <DialogContent>
                    {selectedEvent ? (
                        <Grid container spacing={2}>
                            <Grid item xs={12} sm={6}>
                                <TextField
                                    label="Date de début"
                                    type="date"
                                    fullWidth
                                    value={new Date(selectedEvent.start).toLocaleDateString('fr-CA')}
                                    margin="normal"
                                    InputLabelProps={{ shrink: true }}
                                />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <TextField
                                    label="Date de fin"
                                    type="date"
                                    fullWidth
                                    value={new Date(selectedEvent.end).toLocaleDateString('fr-CA')}
                                    margin="normal"
                                    InputLabelProps={{ shrink: true }}
                                />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <TextField
                                    label="Heure de début"
                                    type="time"
                                    fullWidth
                                    value={startTime}
                                    onChange={(e) => setStartTime(e.target.value)}
                                    margin="normal"
                                    InputLabelProps={{ shrink: true }}
                                />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <TextField
                                    label="Heure de fin"
                                    type="time"
                                    fullWidth
                                    value={endTime}
                                    onChange={(e) => setEndTime(e.target.value)}
                                    margin="normal"
                                    InputLabelProps={{ shrink: true }}
                                />
                            </Grid>
                            <Grid item xs={12}>
                                <TextField
                                    label="Description"
                                    fullWidth
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    margin="normal"
                                />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth margin="normal">
                                    <InputLabel>Client</InputLabel>
                                    <Select
                                        value={selectedClient}
                                        label="Client"
                                        onChange={(e) => setSelectedClient(e.target.value)}
                                    >
                                        {clients.map((client) => (
                                            <MenuItem key={client._id} value={client._id}>{client.nom} {client.prenom}</MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth margin="normal">
                                    <InputLabel>Événement</InputLabel>
                                    <Select
                                        value={selectedEventt}
                                        label="Événement"
                                        onChange={(e) => setSelectedEventt(e.target.value)}
                                    >
                                        {event.map((event) => (
                                            <MenuItem key={event._id} value={event._id}>{event.designationEv}</MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12}>
                                <FormControl fullWidth margin="normal">
                                    <InputLabel>Responsable</InputLabel>
                                    <Select
                                        multiple
                                        value={selectedUser}
                                        label="Responsable"
                                        onChange={(e) => setSelectedUser(e.target.value)}
                                        renderValue={(selected) => (
                                            <div>
                                                {selected.map((value) => {
                                                    const user = users.find(user => user._id === value);
                                                    return user ? `${user.firstname} ${user.lastname}, ` : null;
                                                })}
                                            </div>
                                        )}
                                    >
                                        {users.map((user) => (
                                            <MenuItem key={user._id} value={user._id}>
                                                <Checkbox checked={selectedUser.indexOf(user._id) > -1} />
                                                <ListItemText primary={`${user.firstname} ${user.lastname}`} />
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth margin="normal">
                                  
                                      <InputLabel>Type</InputLabel>
                                      <Select
                                       label="Type"
                                        value={type}
                                        onChange={(e) => setType(e.target.value)}
                                    >
                                        <MenuItem value="meet">Meeting</MenuItem>
                                        <MenuItem value="address">Sur site</MenuItem>
                                    </Select>
                                </FormControl>
                            </Grid>
                            {type === 'meet' && (
                                <Grid item xs={12} sm={6}>
                                    <TextField
                                        label="Meet"
                                        fullWidth
                                        value={meet}
                                        onChange={(e) => setMeet(e.target.value)}
                                        margin="normal"
                                    />
                                </Grid>
                            )}
                            {type === 'address' && (
                                <Grid item xs={12} sm={6}>
                                    <TextField
                                        label="Adresse"
                                        fullWidth
                                        value={address}
                                        onChange={(e) => setAddress(e.target.value)}
                                        margin="normal"
                                    />
                                </Grid>
                            )}
                        </Grid>
                    ) : null}
                </DialogContent>
                <DialogActions   style={{ display: 'flex', justifyContent: 'center' }}>
                    
                    <Button onClick={handleAddClick} variant="contained" color="primary">
                        Ajouter
                    </Button>
                    <Button onClick={handleCloseModal} color="error">Annuler</Button>
                </DialogActions>
            </Dialog>
        </div>
    );
};

export default CalendarComponent;