import React, { useState, useEffect } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { Chip, Button, Checkbox, Dialog, DialogActions, DialogContent, DialogTitle, FormControl, Grid, InputLabel, ListItemText, MenuItem, Select, TextField, TextFieldProps } from "@mui/material";
import { fetchEvents, selectEvents } from '@/store/apps/event/EventSlice';
import { fetchClients, selectClients } from '@/store/apps/client/ClientSlice';
import { fetchUsers, selectUsers } from '@/store/apps/user/UserSlice';
import { fetchPlans, updatePlan, fetchPlanDataById } from '@/store/apps/crm/CrmSlice';
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from 'next/navigation';
import UpdatePlan from "@/app/(DashboardLayout)/components/apps/planif/UpdatePlan";
import Tooltip from '@mui/material/Tooltip';
import 'dayjs/locale/en-gb';
import AddPlan from '@/app/(DashboardLayout)/components/apps/planif/AddPlan';
const CalendarComponent = () => {
    const router = useRouter();

    // États pour gérer les événements et les données liées
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [openDialog, setOpenDialog] = useState(false);
    const [events, setEvents] = useState([]);
    const [calendarEvents, setCalendarEvents] = useState([]);
    const dispatch = useDispatch();
    const plans = useSelector((state) => state.crmReducer.crm);
    const event = useSelector(selectEvents);
    const users = useSelector(selectUsers);
    const clients = useSelector(selectClients);
    const [selectedClient, setSelectedClient] = useState('');
    const [selectedUser, setSelectedUser] = useState([]); // Initialisez comme un tableau vide
    const [selectedEventt, setSelectedEventt] = useState('');
    const [startDate, setStartDate] = useState(''); // Initialize startDate
    const [endDate, setEndDate] = useState(''); // Initialize endDate
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');
    const [description, setDescription] = useState('');
    const [type, setType] = useState('');
    const [meet, setMeet] = useState('');
    const [address, setAddress] = useState('');
    const [listEvents, setlistEvents] = useState([]);
    const [isUpdate, setisUpdate] = useState(false);
    const isMobile = typeof window !== "undefined" && window.matchMedia("(max-width: 768px)").matches;
    useEffect(() => {
        if (!clients) return
        console.log('clients', clients)
    }, [clients])
    const headerStyles = {
        '.fc-toolbar-title': {
            color: '#28a745', // Green color for title
        },
        '.fc-prev-button, .fc-next-button': {
            color: '#28a745', // Green color for navigation arrows
        },
        '.fc-button-primary': {
            backgroundColor: '#28a745', // Green color for buttons
            borderColor: '#28a745',
            color: '#fff', // White text
        },
        '.fc-button-primary:hover': {
            backgroundColor: '#218838', // Darker green on hover
            borderColor: '#1e7e34',
        }
    };
    useEffect(() => {
        if (!plans) return
        console.log('plans', plans)
        // setlistEvents(plans)
        let currentEvents: ((prevState: never[]) => never[]) | { id: any; description: any; start: string; end: string; classNames: string[]; }[] = [];
        plans.forEach((plan: { _id: any; description: any; startDate: string | number | Date; endDate: string | number | Date; startTime: string | number | Date; endTime: string | number | Date; client: Array; users: Array; type: String; meet: String, address: String; evenements: Array }) => {
            // Ensure that the fields exist in the plan objecttype: plan.type || '',
            console.log('plans', plans)
            let element = {
                id: plan._id,
                description: plan.description || 'No Description',
                start: plan.startDate ? new Date(plan.startDate).toISOString() : new Date().toISOString(),
                end: plan.endDate ? new Date(plan.endDate).toISOString() : new Date().toISOString(),
                startTime: plan.startTime ? new Date(plan.startTime).toLocaleTimeString('fr-CA') : new Date().toLocaleTimeString('fr-CA'),
                endTime: plan.endTime ? new Date(plan.endTime).toLocaleTimeString('fr-CA') : new Date().toLocaleTimeString('fr-CA'),
                client: plan.client,
                responsable: plan.users,
                type: plan.type,
                meet: plan.meet,
                address: plan.address,
                evenements: plan.evenements,
                // classNames: ['green-event'],

            };
            console.log('plan.client', plans[0].client)
            console.log('element', element)
            currentEvents.push(element);
        });
        setCalendarEvents(currentEvents);
    }, [plans])


    // const handleEvents = (plans: any[]) => {
    //     let currentEvents: ((prevState: never[]) => never[]) | { id: any; description: any; start: string; end: string; classNames: string[]; }[] = [];
    //     plans.forEach((plan: { _id: any; description: any; startDate: string | number | Date; endDate: string | number | Date; startTime: string | number | Date; endTime: string | number | Date; client: Array; users: Array; type: String; meet: String, address: String; evenements: Array }) => {
    //         // Ensure that the fields exist in the plan objecttype: plan.type || '',
    //         console.log('plans', plans)
    //         let element = {
    //             id: plan._id,
    //             description: plan.description || 'No Description',
    //             start: plan.startDate ? new Date(plan.startDate).toISOString() : new Date().toISOString(),
    //             end: plan.endDate ? new Date(plan.endDate).toISOString() : new Date().toISOString(),
    //             startTime: plan.startTime ? new Date(plan.startTime).toLocaleTimeString('fr-CA') : new Date().toLocaleTimeString('fr-CA'),
    //             endTime: plan.endTime ? new Date(plan.endTime).toLocaleTimeString('fr-CA') : new Date().toLocaleTimeString('fr-CA'),
    //             client: plan.client,
    //             responsable: plan.users,
    //             type: plan.type,
    //             meet: plan.meet,
    //             address: plan.address,
    //             evenements: plan.evenements,
    //             // classNames: ['green-event'],

    //         };
    //         console.log('plan.client', plans[0].client)
    //         console.log('element', element)
    //         currentEvents.push(element);
    //     });
    //     setCalendarEvents(currentEvents);
    // };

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
        if (!plans) return
        console.log('plans', plans)
    }, [plans])

    useEffect(() => {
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
        fetchPlan();
    }, []);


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
        setStartDate(''); // Réinitialisez startDate
        setEndDate(''); // Réinitialisez endDate
        setStartTime('');
        setEndTime('');
        setDescription('');
        setType('');
        setMeet('');
        setAddress('');
    };


    const handleEventClick = (clickInfo) => {
        let currentElement = calendarEvents.filter((event) => event.id == clickInfo.event.id)[0];
        console.log('currentElement', currentElement)
        // console.log('info', clickInfo)
        // console.log('info.event', clickInfo.event)
        console.log('calendarEvents', calendarEvents)
        if (currentElement) {

            const event = {
                id: currentElement.id,
                start: currentElement.startDate ? new Date(currentElement.startDate).toISOString() : new Date().toISOString(),
                end: currentElement.endDate ? new Date(currentElement.endDate).toISOString() : new Date().toISOString(),
                startTime: currentElement.startTime ? new Date(currentElement.startTime).toLocaleTimeString('fr-CA') : new Date().toLocaleTimeString('fr-CA'),
                endTime: currentElement.endTime ? new Date(currentElement.endTime).toLocaleTimeString('fr-CA') : new Date().toLocaleTimeString('fr-CA'),
                description: currentElement.description,
                client: currentElement.client,
                responsable: currentElement.responsable,
                type: currentElement.type,
                meet: currentElement.meet,
                address: currentElement.address,
                evenements: currentElement.evenements,
            };

            console.log('event', event);

            setSelectedEvent(event);
            setSelectedClient(event.client[0]._id);
            setSelectedEventt(event.evenements[0]._id);
            setSelectedUser(event.responsable[0]._id);
            setStartDate(new Date(event.start).toLocaleDateString('fr-CA'));
            setEndDate(new Date(event.end).toLocaleDateString('fr-CA'));
            setStartTime(event.startTime);
            setEndTime(event.endTime);
            setDescription(event.description);
            setType(event.type);
            setMeet(event.meet || '');
            setAddress(event.address || '');
            setisUpdate(true)
            setOpenDialog(true);
            console.log('selectedEvent.client[0]._id', typeof (event.client[0]._id))
        }
    };
    useEffect(() => {
        if (!selectedEvent) return
        console.log('selectedEvent', selectedEvent)
    }, [selectedEvent])

    const renderEventContent = (eventInfo) => {
        let currentElement = calendarEvents.filter((event) => event.id == eventInfo.event.id)[0];
        if (currentElement) {
            console.log('currentElement render', currentElement)
            const title = currentElement.description;
            const startTime = new Date(currentElement.start).toLocaleTimeString('fr-CA', {
                hour: '2-digit',
                minute: '2-digit'
            });

            return (
                <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                    {/* Adding the checkbox */}
                    <Tooltip
                        title={
                            <div>
                                <div><strong>Event :</strong> {currentElement.description}</div>
                            </div>
                        }
                        arrow
                    >
                        <Chip
                            style={{

                                color: '#ffffff',           // White text color
                                borderRadius: '0px',       // Rounded corners
                                padding: '5px 10px'         // Padding inside the Chip
                            }}
                            className="text-truncate w-100"
                            variant="filled"
                            label={
                                <div style={{ display: 'flex', alignItems: 'center', fontSize: '0.875rem', fontWeight: 'bold' }}>
                                    <span style={{ marginRight: '5px', color: '#FFD700' }}>{startTime}</span> {/* Gold color for time */}
                                    <span>{title}</span>
                                </div>
                            }
                            size="small"
                        />
                    </Tooltip>
                </div>
            );
        }

    };

    const handleDateSelect = (selectInfo: { startStr: React.SetStateAction<string>; endStr: React.SetStateAction<string>; }) => {
        let copy = {
            start: selectInfo.startStr,
            end: selectInfo.endStr,
            type: "10",
        };

        setStartDate(selectInfo.startStr); // Set startDate
        setEndDate(selectInfo.endStr); // Set endDate
        setSelectedEvent(copy);
        setOpenDialog(true);
    };




    const handleDateClick = (arg) => {
        setStartDate(arg.date);
        setEndDate(arg.date); // You can modify this if you want the end date to be different
        setOpenDialog(true);  // Open the dialog to add a new plan
    };




    return (
        <div>
            <style>
                {`
                  
                `}
            </style>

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
                eventContent={renderEventContent}
                events={calendarEvents}
                eventClick={handleEventClick}
                select={handleDateSelect}
                dateClick={handleDateClick}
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

                    {!isUpdate ? (
                        <AddPlan
                            startDate={startDate}
                            endDate={endDate}
                            renderEventContent={renderEventContent}
                        />
                    ) : <UpdatePlan selectedPlan={selectedEvent} />}
                    <DialogActions style={{ display: 'flex', justifyContent: 'center' }}>
                       <Button onClick={handleCloseModal} color="warning">Annuler</Button>
                    </DialogActions>
                </DialogContent>

                {/* <DialogActions style={{ display: 'flex', justifyContent: 'center' }}>
                    <Button onClick={handleCloseModal} color="warning">Annuler</Button>
                </DialogActions> */}

            </Dialog>
        </div>
    );
};

export default CalendarComponent;