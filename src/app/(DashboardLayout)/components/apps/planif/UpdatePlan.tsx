import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    Button, Grid, MenuItem,
    Select, FormControl, InputLabel, Checkbox, ListItemText,
    TextField, Dialog, DialogActions, DialogContent
} from '@mui/material';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';
import axios from 'axios';
import { updatePlan, fetchPlanDataById } from '@/store/apps/crm/CrmSlice';
import { fetchEvents, selectEvents } from '@/store/apps/event/EventSlice';
import { fetchClients, selectClients } from '@/store/apps/client/ClientSlice';
import { fetchUsers, selectUsers } from '@/store/apps/user/UserSlice';
import dayjs from 'dayjs';

const UpdatePlan = ({ selectedPlan }) => {
    const [selectedClient, setSelectedClient] = useState('');
    const [selectedUser, setSelectedUser] = useState([]);
    const [selectedEventt, setSelectedEventt] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');
    const [description, setDescription] = useState('');
    const [type, setType] = useState('');
    const [meet, setMeet] = useState('');
    const [address, setAddress] = useState('');
    const [calendarEvents, setCalendarEvents] = useState([]);
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [openDialog, setOpenDialog] = useState(false);

    const event = useSelector(selectEvents);
    const users = useSelector(selectUsers);
    const clients = useSelector(selectClients);

    const dispatch = useDispatch();


    useEffect(() => {
        if (selectedPlan) {
            const [firstClient] = selectedPlan.client || [];
            const [firstEvent] = selectedPlan.evenements || [];
            setSelectedClient(firstClient ? firstClient._id : '');
            setSelectedEventt(firstEvent ? firstEvent._id : '');
            setSelectedUser(selectedPlan.responsable ? selectedPlan.responsable.map(user => user._id) : []);
            setStartDate(selectedPlan.start ? new Date(selectedPlan.start).toLocaleDateString('en-GB') : '');
            setEndDate(selectedPlan.end ? new Date(selectedPlan.end).toLocaleDateString('en-GB') : '');
            setStartTime(selectedPlan.start ? new Date(selectedPlan.start).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }) : '');
            setEndTime(selectedPlan.end ? new Date(selectedPlan.end).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }) : '');
            setDescription(selectedPlan.description || '');
            setType(selectedPlan.type || '');
            setMeet(selectedPlan.meet || '');
            setAddress(selectedPlan.address || '');
        }
    }, [selectedPlan]);


    const handleUpdateClick = async (e) => {
        e.preventDefault();
        try {
            const updatedPlan = {
                startDate: new Date(`${startDate}T${startTime}`).toISOString(),
                endDate: new Date(`${endDate}T${endTime}`).toISOString(),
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

            console.log('Updated Plan Data:', updatedPlan);
            const headers = { 'Content-Type': 'application/json' };
            const response = await axios.put(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/plan/updatePlan/${selectedPlan._id}`, updatedPlan, { headers });

            // Update Redux store
            dispatch(updatePlan(response.data));

            handleCloseModal();
        } catch (error) {
            console.error('Error updating plan:', error);
        }
    };

    const handleSubmitClick = (e) => {
        e.preventDefault();
        if (selectedEvent) {
            handleUpdateClick(e);
        }
    };

    const handleDeleteClick = async () => {
        if (selectedEvent && selectedEvent.id) {
            try {
                await axios.delete(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/plan/deletePlan/${selectedPlan._id}`)
                    .then(response => {
                        console.log('Event deleted successfully');
                        setCalendarEvents(prevEvents => prevEvents.filter(event => event.id !== selectedPlan._id));
                        handleCloseModal();
                    })
                    .catch(error => {
                        console.error('Error deleting event:', error);
                        handleCloseModal();
                    });
            } catch (error) {
                console.error('Unexpected error:', error);
            }
        }
    };

    const handleCloseModal = () => {
        setOpenDialog(false);
        setSelectedEvent(null);
        setSelectedClient('');
        setSelectedUser([]);
        setSelectedEventt('');
        setStartDate('');
        setEndDate('');
        setStartTime('');
        setEndTime('');
        setDescription('');
        setType('');
        setMeet('');
        setAddress('');
    };

    return (
        <>      <DialogContent>
            <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="en-gb">
                        <DatePicker
                            value={startDate}
                            label="Date de début"
                            onChange={(newValue) => setStartDate(newValue ? newValue.format('YYYY-MM-DD') : '')}
                            renderInput={(params) => <TextField {...params} />}
                        />
                    </LocalizationProvider>
                </Grid>
                <Grid item xs={12} sm={6}>
                    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="en-gb">
                        <DatePicker
                            value={endDate}
                            label="Date de fin"
                            onChange={(newValue) => setEndDate(newValue ? newValue.format('YYYY-MM-DD') : '')}
                            renderInput={(params) => <TextField {...params} />}
                        />
                    </LocalizationProvider>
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
                                <MenuItem key={client._id} value={client._id}>
                                    {client.nom} {client.prenom}
                                </MenuItem>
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
                            {event.map((evenement) => (
                                <MenuItem key={evenement._id} value={evenement._id}>
                                    {evenement.designationEv}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                </Grid>
                <Grid item xs={12}>
                    <FormControl fullWidth margin="normal">
                        <InputLabel id="demo-multiple-checkbox-label">Responsable</InputLabel>
                        <Select
                            labelId="demo-multiple-checkbox-label"
                            id="demo-multiple-checkbox"
                            multiple
                            value={selectedUser}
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
                            {users.map((responsable) => (
                                <MenuItem key={responsable._id} value={responsable._id}>
                                    <Checkbox checked={selectedUser.includes(responsable._id)} />
                                    <ListItemText primary={`${responsable.firstname} ${responsable.lastname}`} />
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
                            <MenuItem value="sur site">Sur site</MenuItem>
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
                {type === 'sur site' && (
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
        </DialogContent>
            <DialogActions style={{ display: 'flex', justifyContent: 'center' }}>
                
                <Button onClick={handleDeleteClick} color="error">
                  Supprimer
                </Button>
               
                <Button onClick={handleSubmitClick} variant="contained" color="primary">
                    Mettre à jour
                </Button>
            </DialogActions>
        
    </>
  );
};

export default UpdatePlan;