import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    Button, Grid, MenuItem,
    Select, FormControl, InputLabel, Snackbar, Alert, Checkbox, ListItemText,
    TextField,
    Dialog,
    DialogActions,
    DialogContent
} from '@mui/material';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';

import {
    selectEvents
} from '@/store/apps/event/EventSlice';
import { selectClients } from '@/store/apps/client/ClientSlice';
import { selectUsers } from '@/store/apps/user/UserSlice';
import axios from 'axios';
import { fetchPlans } from '@/store/apps/crm/CrmSlice';
//import { renderEventContent } from './CanlendarList'
const AddPlan = ({ startDate: initialStartDate, endDate: initialEndDate, renderEventContent }) => {
    const [selectedClient, setSelectedClient] = useState('');
    const [selectedUser, setSelectedUser] = useState([]); // Initialize as an empty array
    const [selectedEventt, setSelectedEventt] = useState('');
    const [startDate, setStartDate] = useState(initialStartDate);
    const [endDate, setEndDate] = useState(initialEndDate);
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');
    const [description, setDescription] = useState('');
    const [type, setType] = useState('');
    const [meet, setMeet] = useState('');
    const [address, setAddress] = useState('');
    const [openDialog, setOpenDialog] = useState(false);
    const [events, setEvents] = useState([]);
    const [selectedEvent, setSelectedEvent] = useState(null);


    const event = useSelector(selectEvents);
    const users = useSelector(selectUsers);
    const clients = useSelector(selectClients);

    const dispatch = useDispatch();

    const handleStartDateChange = (newValue) => {
        console.log('Start Date selected:', newValue);
        setStartDate(newValue);
    };

    const handleEndDateChange = (newValue) => {
        console.log('End Date selected:', newValue);
        setEndDate(newValue);
    };


    const fetchPlan = async () => {
        try {
            const resultAction = await dispatch(fetchPlans());
            const result = resultAction.payload;
            if (result && result.data && Array.isArray(result.data)) {
                console.log("Fetched Plans:", result.data);
                // handleEvents(result.data);
            } else {
                console.error("Plans data is not in expected format:", result);
            }
        } catch (error) {
            console.error("Error fetching plans:", error);
        }
    };
    const handleAddClick = async (e) => {
        e.preventDefault();
        try {
            const newPlan = {
                startDate: startDate ? startDate : '',
                endDate: endDate ? endDate : '',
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

            setEvents(prevEvents => [
                ...prevEvents,
                {
                    id: createdEvent._id,
                    description: createdEvent.description,
                    start: new Date(createdEvent.startDate).toISOString(),
                    end: new Date(createdEvent.endDate).toISOString(),
                    classNames: ['green-event'],
                }
            ]);
            await fetchPlan();
            handleCloseModal();
        } catch (error) {
            console.error('Error creating event:', error);
        }
    };

    const handleCloseModal = () => {
        setOpenDialog(false);
        setSelectedEvent(null);
        setSelectedClient('');
        setSelectedUser([]);
        setSelectedEventt('');
        setStartDate(null);
        setEndDate(null);
        setStartTime('');
        setEndTime('');
        setDescription('');
        setType('');
        setMeet('');
        setAddress('');
    };

    const handleSubmitClick = (e: { preventDefault: () => void; }) => {
        handleAddClick(e);
    };

    return (
        <div>
            <DialogContent>
                <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                        <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="en-gb">
                            <DatePicker
                                value={startDate}
                                label="Date de début"
                                onChange={handleStartDateChange}
                                renderInput={(params) => <TextField {...params} />}
                            />
                        </LocalizationProvider>

                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="en-gb">
                            <DatePicker
                                value={endDate}
                                label="Date de fin"
                                onChange={handleEndDateChange}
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
                                    <MenuItem key={client._id} value={client._id} selected={selectedEvent && selectedEvent.client && client._id.toString() === selectedEvent.client[0]._id.toString()}>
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
                                    <MenuItem key={evenement._id} value={evenement._id} selected={selectedEvent && selectedEvent.evenements && evenement._id.toString() === selectedEvent.evenements[0]._id.toString()}>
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
                                value={Array.isArray(selectedUser) ? selectedUser : []}
                                onChange={(e) => setSelectedUser(e.target.value)}
                                renderValue={(selected) => (
                                    <div>
                                        {(Array.isArray(selected) ? selected : []).map((value) => {
                                            const user = users.find(user => user._id === value);
                                            return user ? `${user.firstname} ${user.lastname}, ` : null;
                                        })}
                                    </div>
                                )}
                            >
                                {users.map((responsable) => {
                                    const isChecked = selectedEvent && selectedEvent.responsable && selectedEvent.responsable.some(
                                        (res) => res._id.toString() === responsable._id.toString()
                                    );
                                    return (
                                        <MenuItem key={responsable._id} value={responsable._id}>
                                            <Checkbox checked={isChecked || selectedUser.includes(responsable._id)} />
                                            <ListItemText primary={`${responsable.firstname} ${responsable.lastname}`} />
                                        </MenuItem>
                                    );
                                })}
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
                <Button onClick={handleAddClick} variant="contained" color="primary">
                    Ajouter
                </Button>

            </DialogActions>

        </div>
    );
};

export default AddPlan;
