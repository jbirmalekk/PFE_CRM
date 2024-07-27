import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Detail_Task_Simple,
  Task_Events,
  Add_Task_Event,
  Disease_List,
  Update_Task_Event,
  Delete_Event,
  Products_type_List,
  Products_by_type,
  Fertilisation_products,
  Stade_phenologiques,
  Delete_File,
  Download_File,
} from "../../../actions/calendar.js";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Form from "react-bootstrap/Form";
import { Chip, Container, FormControl, Input, Stack } from "@mui/material";
import InputLabel from "@mui/material/InputLabel";
import dayjs from "dayjs";
import "../../../assets/scss/calendar.scss";
import "../../../assets/scss/sidebars.scss";
import CustomButton from "../../CustomButton";
import { MdOutlineCancel } from "react-icons/md";
import { MdDeleteOutline } from "react-icons/md";
import { useTranslation } from "react-i18next";
import BasicDateTimePicker from "../../../utils/BasicDateTimePicker.js";
import { Col, Row } from "react-bootstrap";
import { DiseaseActor_List } from "../../../actions/calendar.js";
import { showSnackbar } from "../../../actions/snackbar";
import LoadingButton from "@mui/lab/LoadingButton";
import AddIcon from "@mui/icons-material/Add";
import Tooltip from "@mui/material/Tooltip";
import frLocale from "@fullcalendar/core/locales/fr";
import arLocale from "@fullcalendar/core/locales/ar";
import Button from "@mui/material/Button";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import DeleteIcon from "@mui/icons-material/Delete";
import IconButton from "@mui/material/IconButton";
import CloudDownloadIcon from "@mui/icons-material/CloudDownload";
import FileIcon from "../../../utils/FileIcon";

const TaskCalendar = () => {
  const locales = [frLocale, arLocale];
  const { i18n } = useTranslation();
  const btnSX = {
    backgroundColor: "#ffffff",
    color: "#6f9d2f",
    paddingTop: "5px",
    paddingBottom: "5px",
    paddingRight: "20px",
    paddingLeft: "20px",
    borderRadius: "4px",
    border: "1px solid #6f9d2f",
    textTransform: "uppercase",
    transition: "background-color 0.3s, color 0.3s",
    display: "inline-flex",
    alignItems: "center",

    "&:hover": {
      backgroundColor: "#6f9d2f",
      color: "#ffffff",
    },

    "& .MuiButton-label": {
      color: "#6f9d2f",
      "&:hover": {
        color: "#ffffff",
      },
    },

    "& .MuiLoadingButton-loadingIndicator": {
      left: "16px",
    },

    "& .MuiButton-startIcon": {
      marginRight: "6px",
    },
  };
  const id_task = useSelector((state) => state.mapReducer.taskIdDetails);
  const [openDialog, setOpenDialog] = useState(false);
  const [calendarEvents, setCalendarEvents] = useState([]);
  const [loadingbtn, setLoadingbtn] = useState(false);
  const isMobile = window.matchMedia("(max-width: 768px)").matches;
  const [openDeleteConfirmDialog, setOpenDeleteConfirmDialog] = useState(false);
  const [fileToDelete, setFileToDelete] = useState(null);
  const [task, setTask] = useState({});
  const [repeat, setRepeat] = useState(false);
  const [frequency, setFrequency] = useState(0);
  const [repeatDateOpen, setRepeatDateOpen] = useState(new Date());
  const [repeatDateClose, setRepeatDateClose] = useState(new Date());
  const [daysArray, setDaysArray] = useState([]);
  const [event, setEvent] = useState({});
  const [events, setEvents] = useState([]);
  const [diseases, setDiseases] = useState([]);
  const [diseaseActors, setdiseaseActors] = useState([]);
  const [diseaseActLabel, setdiseaseActLabel] = useState(null);
  const [typeProducts, settypeProducts] = useState([]);
  const [fertilisationProducts, setfertilisationProducts] = useState([]);
  const [stadePhenologiques, setstadePhenologiques] = useState([]);
  const [products, setProducts] = useState([]);
  const [periodFormated, setPeriodFormated] = useState("");
  const [duration, setduration] = useState(null);
  const [selectedEvent, setselectedEvent] = useState("10");
  const [note, setNote] = useState("");
  const [files, setFiles] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const MAX_FILES = 10;
  const MAX_FILE_SIZE = 4 * 1024 * 1024;

  useEffect(() => {}, [duration]);
  useEffect(() => {
    if (openDialog) {
      setRepeatDateClose(event.close_hour);
      setRepeatDateOpen(event.open_hour);
    }
  }, [openDialog]);
  useEffect(() => {}, [events]);
  useEffect(() => {
    if (!id_task) return;
    // get task details

    dispatch(Detail_Task_Simple(id_task)).then((res) => {
      setEvent({ task: res.id, variety: res.variety, type: "10" });
      setTask(res);
    });
    // get task events
    dispatch(Task_Events(id_task)).then((res) => {
      setEvents(res);
      handleEvents(res);
    });
    // get all insects
    dispatch(Disease_List()).then((res) => {
      setDiseases(res);
    });
    // get all products types
    dispatch(Products_type_List()).then((res) => {
      settypeProducts(res);
    });
    // get all fertilisation products
    dispatch(Fertilisation_products()).then((res) => {
      setfertilisationProducts(res);
    });
    // get all stade phenologiques
    dispatch(Stade_phenologiques()).then((res) => {
      setstadePhenologiques(res);
    });
  }, [id_task]);
  useEffect(() => {}, [event]);

  const { t } = useTranslation();

  const dispatch = useDispatch();

  const types = {
    10: t("Fertilization"),
    20: t("Phytosanitary treatments"),
    30: t("Agricultural practices"),
    40: t("Harvest"),
    50: t("Irrigation"),
    60: t("Visit field"),
  };

  const colors = {
    10: "warning",
    20: "error",
    30: "grey",
    40: "success",
    50: "primary",
    60: "info",
  };

  const diseaseActorLabel = {
    "Insects and pests": t("Insects"),
    "Fungal and bacterial diseases": t("Fungi"),
    "Viral and viral diseases": t("Viruses and viroids"),
    Nematodes: t("Nematodes"),
    Weeds: t("Weeds"),
    Rodents: t("Rodents"),
  };

  const dates = {
    10: {
      start: t("Fertilization start time"),
      end: t("Fertilization end time"),
    },
    20: {
      start: t("Start time of Phytosanitary treatments"),
      end: t("End time of Phytosanitary treatments"),
    },
    30: {
      start: t("Start time of Cultivation Practices"),
      end: t("End time of Cultivation Practices"),
    },
    40: { start: t("Harvest start time"), end: t("Harvest end time") },
    50: { start: t("Valve opening time"), end: t("Valve closing time") },
    60: { start: t("Visit opening time"), end: t("Visit closing time") },
  };
  const getDaysArray = function (start, end, frequency) {
    for (
      var arr = [], dt = new Date(start);
      dt <= end;
      dt.setDate(dt.getDate() + frequency)
    ) {
      arr.push(new Date(dt));
    }
    return arr;
  };
  // Function to format minutes into days, hours, and minutes
  const formatDuration = (minutes) => {
    const days = Math.floor(minutes / (24 * 60));
    const hours = Math.floor((minutes % (24 * 60)) / 60);
    const remainingMinutes = minutes % 60;
    let result = "";
    if (days > 0) {
      result += `${days} day${days > 1 ? "s" : ""} `;
    }
    if (hours > 0) {
      result += `${hours} hour${hours > 1 ? "s" : ""} `;
    }
    if (remainingMinutes > 0) {
      result += ${remainingMinutes} minute${remainingMinutes > 1 ? "s" : ""};
    }
    return result.trim();
  };
  const handleOnChange = (event) => {
    const isChecked = event.target.checked;
    if (isChecked == false) {
      setDaysArray([]);
    }
    setRepeat(isChecked);
  };
  const onFrequencyChange = (e) => {
    setFrequency(e.target.value);
  };
  const handleCloseDialog = () => {
    setOpenDialog(false);
    setFrequency(0);
    setRepeat(false);
    setselectedEvent("10");
    setFiles([]);
    setNote("");
    setIsEditing(false);
  };

  function onRepeatDateOpenChange(e) {
    const date = new Date(e.target.value.$d);
    setRepeatDateOpen(date);
  }

  function onRepeatDateCloseChange(e) {
    const date = new Date(e.target.value.$d);
    setRepeatDateClose(date);
  }

  function onDateOpenChange(e) {
    const date = new Date(e.target.value.$d);
    setEvent((prevEvent) => {
      let updatedEvent = { ...prevEvent };
      updatedEvent.open_hour = date;
      // Auto-calculate period for 'Irrigation'
      if (updatedEvent.type === "50") {
        const startDate = new Date(updatedEvent.open_hour);
        const endDate = new Date(updatedEvent.close_hour);
        // Check if both start and end dates are valid before calculating
        const diffTime = Math.abs(endDate - startDate);
        const diffMinutes = Math.ceil(diffTime / (1000 * 60));
        const duration = formatDuration(diffMinutes);
        setduration(diffMinutes);
        setPeriodFormated(duration);
      }
      return updatedEvent;
    });
  }

  function onDateCloseChange(e) {
    const date = new Date(e.target.value.$d);
    setEvent((prevEvent) => {
      let updatedEvent = { ...prevEvent };
      updatedEvent.close_hour = date;
      // Auto-calculate period for 'Irrigation'
      if (updatedEvent.type === "50") {
        const startDate = new Date(updatedEvent.open_hour);
        const endDate = new Date(updatedEvent.close_hour);
        // Check if both start and end dates are valid before calculating
        const diffTime = Math.abs(endDate - startDate);
        const diffMinutes = Math.ceil(diffTime / (1000 * 60));
        const duration = formatDuration(diffMinutes);
        setduration(diffMinutes);
        setPeriodFormated(duration);
      }
      return updatedEvent;
    });
  }

  const onChange = (e) => {
    if (e.target.name == "mode") {
      if (e.target.value != t("Size")) {
        setEvent((prevEvent) => ({
          ...prevEvent,
          [e.target.name]: e.target.value,
          size: "",
        }));
      } else {
        setEvent({ ...event, [e.target.name]: e.target.value });
      }
    } else {
      setEvent({ ...event, [e.target.name]: e.target.value });
    }
    if (e.target.name == "mode") {
      if (e.target.value != t("Thinning")) {
        setEvent((prevEvent) => ({
          ...prevEvent,
          [e.target.name]: e.target.value,
          quantity: 0,
        }));
      } else {
        setEvent({ ...event, [e.target.name]: e.target.value });
      }
    } else {
      setEvent({ ...event, [e.target.name]: e.target.value });
    }
  };

  function handleDiseaseChange(e) {
    const selected = e.target.value;
    const selectedDisease = diseases.find((disease) => disease.id === selected);
    const diseaseName = selectedDisease.name;
    setEvent({ ...event, disease: selected });
    const actorLabel = diseaseActorLabel[diseaseName];
    setdiseaseActLabel(actorLabel);
    dispatch(DiseaseActor_List(selected)).then((res) => {
      setdiseaseActors(res);
    });
  }

  function handleDiseaseActorChange(e) {
    const selected = e.target.value;
    setEvent({ ...event, disease_actor: selected });
  }

  function handleFertilisationProductChange(e) {
    const selected = e.target.value;
    setEvent({ ...event, fertilisationproduct: selected });
    // get all products by type
  }

  function handleStadeChange(e) {
    const selected = e.target.value;
    setEvent({ ...event, stade: selected });
    // get all products by type
  }

  function handleProductTypeChange(e) {
    const selected = e.target.value;
    setEvent({ ...event, producttype: selected });
    // get products by type
    dispatch(Products_by_type(selected)).then((res) => {
      setProducts(res);
    });
  }

  function handleProductChange(e) {
    const product_id = e.target.value;
    setEvent({ ...event, product: product_id });
  }

  function handleEventChange(selectInfo) {
    const currentElement = events.filter(
      (event) => event.id == selectInfo.event.id
    )[0];
    currentElement.open_hour = selectInfo.event.start;
    currentElement.close_hour = selectInfo.event.end;
    setEvent(currentElement);
    setOpenDialog(true);
  }

  function handleEventDelete() {
    dispatch(Delete_Event(event.id)).then((res) => {
      let copy = events.filter((element) => element.id != event.id);
      setEvents(copy);
      handleEvents(copy);
      handleCloseDialog();
      dispatch(
        showSnackbar(
          "success",
          undefined,
          "Event deleted successfully",
          "top",
          "right"
        )
      );
    });
  }

  const handleFileDelete = (fileIdentifier) => {
    setFileToDelete(fileIdentifier);
    setOpenDeleteConfirmDialog(true);
  };
  const confirmFileDeletion = () => {
    console.log("ali chaabouni", fileToDelete);
    if (fileToDelete) {
      dispatch(Delete_File(fileToDelete))
        .then((res) => {
          let updatedFiles = files.filter((file) => file.id !== fileToDelete);
          setFiles(updatedFiles);
          let updatedEvents = events.map((evt) => {
            if (evt.id === event.id) {
              return {
                ...evt,
                field_visit: {
                  ...evt.field_visit,
                  files: evt.field_visit.files.filter(
                    (file) => file.id !== fileToDelete
                  ),
                },
              };
            }
            return evt;
          });
          setEvents(updatedEvents);
          handleEvents(updatedEvents);
          dispatch(
            showSnackbar(
              "success",
              undefined,
              "File deleted successfully",
              "top",
              "right"
            )
          );
        })
        .catch((error) => {
          dispatch(
            showSnackbar(
              "error",
              undefined,
              "Failed to delete file. Please try again.",
              "top",
              "right"
            )
          );
        });
    }
    setOpenDeleteConfirmDialog(false);
    setFileToDelete(null);
  };
  const showError = (dispatch, message) => {
    dispatch(showSnackbar("error", undefined, message, "top", "right"));
  };
  const requiredFields = {
    10: [
      {
        field: "dose",
        message: t("Dose required! Please fill out the dose field."),
      },
      {
        field: "unit",
        message: t("Unity required! Please fill in the unit field."),
      },
      {
        field: "mode",
        message: t(
          "Method of use required! Please complete the method of use field."
        ),
      },
      {
        field: "fertilisationproduct",
        message: t(
          "Fertilizer required! Please complete the fertilization product field."
        ),
      },
      {
        field: "passes_count",
        message: t(
          "Number of passes required! Please fill in the number of passes field."
        ),
      },
    ],
    20: [
      {
        field: "disease",
        message: t("Disease required! Please fill in the disease field."),
      },
      {
        field: "producttype",
        message: t(
          "Product type required! Please fill in the product type field."
        ),
      },
      {
        field: "product",
        message: t("Product required! Please fill in the product field."),
      },
    ],
    30: [
      {
        field: "mode",
        message: t("Protector required! Please fill in the protector field."),
      },
    ],
    40: [
      {
        field: "quantity",
        message: t("Yield required! Please fill in the yield field."),
      },
      {
        field: "mode",
        message: t("Variety required! Please fill in the variety field."),
      },
    ],
    50: [
      {
        field: "dose",
        message: t("Dose required! Please fill in the dose field."),
      },
      {
        field: "unit",
        message: t("Unit required! Please fill in the unit field."),
      },
    ],
  };

  /////////////////addinf files//////////
  const handleFileChange = (e) => {
    const newSelectedFiles = Array.from(e.target.files);
    const allowedExtensions = [
      "jpg",
      "jpeg",
      "png",
      "gif",
      "pdf",
      "doc",
      "docx",
      "txt",
      "xls",
      "xlsx",
      "csv",
      "ppt",
      "pptx",
      "zip",
      "rar",
    ];

    if (files.length + newSelectedFiles.length > MAX_FILES) {
      showError(dispatch, t(You can upload a maximum of ${MAX_FILES} files.));
      return;
    }

    const validNewFiles = newSelectedFiles.filter((file) => {
      const fileExtension = file.name.split(".").pop().toLowerCase();
      const isValidExtension = allowedExtensions.includes(fileExtension);
      const isValidSize = file.size <= MAX_FILE_SIZE;
      const isDuplicate = files.some(
        (existingFile) => existingFile.name === file.name
      );

      if (!isValidExtension) {
        showError(dispatch, Invalid file type: ${file.name});
      } else if (!isValidSize) {
        showError(dispatch, File too large (max 4MB): ${file.name});
      } else if (isDuplicate) {
        showError(dispatch, File already uploaded: ${file.name});
      }

      return isValidExtension && isValidSize && !isDuplicate;
    });

    setFiles((prevFiles) =>
      [...prevFiles, ...validNewFiles].slice(0, MAX_FILES)
    );
  };

  const validateForm = (event, repeat, frequency, dispatch) => {
    if (repeat && !frequency) {
      showError(
        dispatch,
        t("Frequency required! Please fill in the frequency field.")
      );
      return false;
    }
    const fields = requiredFields[event.type];
    if (fields) {
      for (const { field, message } of fields) {
        const fieldValue = event[field];
        if (
          !fieldValue ||
          (typeof fieldValue === "string" ? fieldValue.trim() === "" : false)
        ) {
          setLoadingbtn(false);
          showError(dispatch, message);
          return false;
        }
      }
    }

    return true;
  };

  const fileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result.split(",")[1]);
      reader.onerror = (error) => reject(error);
    });
  };

  const onSubmit = async (e) => {
    setLoadingbtn(true);
    if (!validateForm(event, repeat, frequency, dispatch)) {
      return;
    }
    if (typeof event.task === "undefined") {
      let copy = event;
      copy.task = task.id;
      copy.variety = task.variety;
      setEvent(copy);
    }

    let eventToSend = { ...event };
    if (event.type == 50) {
      eventToSend.duration = duration;
    }
    if (event.type == 60) {
      eventToSend.notes = note;
      const uniqueFiles = new Map();
      for (const file of files) {
        if (file.id) {
          uniqueFiles.set(file.name, {
            id: file.id,
            name: file.name,
            file: file.path,
          });
        } else {
          if (!uniqueFiles.has(file.name)) {
            const base64Content = await fileToBase64(file);
            uniqueFiles.set(file.name, {
              name: file.name,
              file: base64Content,
            });
          }
        }
      }
      eventToSend.files = Array.from(uniqueFiles.values());
    }
    if (typeof event.id === "undefined") {
      let array;
      let elements = [];
      if (repeat === true) {
        array = getDaysArray(
          repeatDateOpen,
          repeatDateClose,
          parseInt(frequency, 10)
        );
        if (array) {
          elements = array.map((element) => {
            let item = JSON.parse(JSON.stringify(eventToSend));
            let openHour = new Date(element);
            openHour.setHours(eventToSend.open_hour.getHours());
            openHour.setMinutes(eventToSend.open_hour.getMinutes());
            item.open_hour = openHour.toISOString();
            let closeHour = new Date(element);
            closeHour.setHours(eventToSend.close_hour.getHours());
            closeHour.setMinutes(eventToSend.close_hour.getMinutes());
            item.close_hour = closeHour.toISOString();
            return item;
          });
        }
      } else {
        elements = [eventToSend];
      }
      dispatch(Add_Task_Event(elements)).then((res) => {
        setLoadingbtn(false);
        const newEvents = events.concat(res);
        setEvents(newEvents);
        handleEvents(newEvents);
        handleCloseDialog();
        dispatch(
          showSnackbar(
            "success",
            undefined,
            "Event added successfully",
            "top",
            "right"
          )
        );
      });
    } else {
      if (
        eventToSend.field_visit &&
        typeof eventToSend.field_visit === "object"
      ) {
        eventToSend.field_visit = eventToSend.field_visit.id;
      }
      eventToSend.open_hour = new Date(eventToSend.open_hour).toISOString();
      eventToSend.close_hour = new Date(eventToSend.close_hour).toISOString();
      dispatch(Update_Task_Event(eventToSend)).then((res) => {
        setLoadingbtn(false);
        let copy = events.filter((element) => element.id != event.id);
        copy.push(res);
        setEvents(copy);
        handleEvents(copy);
        handleCloseDialog();
        dispatch(
          showSnackbar(
            "success",
            undefined,
            "Event modified successfully",
            "top",
            "right"
          )
        );
      });
    }

    if (event.type == 50) {
      event.duration = duration;
    }
    if (typeof event.id === "undefined") {
      let array;
      let elements = [];
      if (repeat === true) {
        array = getDaysArray(
          repeatDateOpen,
          repeatDateClose,
          parseInt(frequency, 10)
        );
        if (array) {
          array.forEach((element) => {
            let item = JSON.parse(JSON.stringify(event));
            let openHour = element;
            openHour.setHours(event.open_hour.getHours());
            openHour.setMinutes(event.open_hour.getMinutes());
            item.open_hour = openHour;
            let closeHour = element;
            closeHour.setHours(event.close_hour.getHours());
            closeHour.setMinutes(event.close_hour.getMinutes());
            item.close_hour = closeHour;
            elements.push(item);
          });
          dispatch(Add_Task_Event(elements)).then((res) => {
            setLoadingbtn(false);
            const newEvents = events.concat(res);
            setEvents(newEvents);
            handleEvents(newEvents);
            handleCloseDialog();
          });
        }
      } else {
        dispatch(Add_Task_Event([event])).then((res) => {
          setLoadingbtn(false);
          const newEvents = events.concat(res);
          setEvents(newEvents);
          handleEvents(newEvents);
          handleCloseDialog();
        });
      }
    } else {
      // edit here
      dispatch(Update_Task_Event(event)).then((res) => {
        setLoadingbtn(false);
        let copy = events.filter((element) => element.id != event.id);
        copy.push(res);
        setEvents(copy);
        handleEvents(copy);
        handleCloseDialog();
      });
    }
  };
  const handleClick = (ev, event) => {
    if (!isEditing) {
      setselectedEvent(ev);
      event.type = ev;
    }
  };

  function handleDateSelect(selectInfo) {
    let copy = {};
    copy.open_hour = selectInfo.start;
    copy.close_hour = selectInfo.end;

    const startDate = new Date(selectInfo.start);
    const endDate = new Date(selectInfo.end);
    // Check if both start and end dates are valid before calculating
    const diffTime = Math.abs(endDate - startDate);
    const diffMinutes = Math.ceil(diffTime / (1000 * 60));
    const duration = formatDuration(diffMinutes);
    setduration(diffMinutes);
    setPeriodFormated(duration);
    copy.type = "10";
    setEvent(copy);
    setOpenDialog(true);
  }

  function handleEventClick(clickInfo) {
    const currentElement = events.filter(
      (event) => event.id == clickInfo.event.id
    )[0];
    if (currentElement.type == 60) {
      setNote(currentElement.field_visit.notes || "");
      if (currentElement.field_visit && currentElement.field_visit.files) {
        const transformedFiles = currentElement.field_visit.files
          .filter((fileObj) => fileObj && fileObj.file)
          .map((fileObj) => ({
            id: fileObj.id,
            name: fileObj.file.split("/").pop(),
            path: fileObj.file,
          }));
        setFiles(transformedFiles);
      } else {
        setFiles([]);
      }
    }
    setEvent(currentElement);
    setIsEditing(true);
    setOpenDialog(true);
    setselectedEvent(currentElement.type);
    const duration = formatDuration(currentElement.duration);
    setPeriodFormated(duration);

    if (currentElement["type"] === "20") {
      const selectedDisease = diseases.find(
        (disease) => disease.id === currentElement["disease"]
      );
      const diseaseName = selectedDisease.name;
      const actorLabel = diseaseActorLabel[diseaseName];
      setdiseaseActLabel(actorLabel);
      dispatch(DiseaseActor_List(currentElement["disease"])).then((res) => {
        setdiseaseActors(res);
      });
      dispatch(Products_by_type(currentElement["producttype"])).then((res) => {
        setProducts(res);
      });
    }
  }

  function handleVisits(e) {
    const { value } = e.target;
    setNote(value);
  }

  function handleEvents(array) {
    let currentEvents = [];
    array.forEach((event) => {
      let element = {
        id: event.id,
        start: event.open_hour,
        end: event.close_hour,
        title: types[event.type],
        groupId: event.type,
        fertilisationproduct_name: event.fertilisationproduct_name,
        producttype_name: event.producttype_name,
        mode: event.mode,
        dose: event.dose,
        unit: event.unit,
        stade_name: event.stade_name,
        passes_count: event.passes_count,
        product_name: event.product_name,
        disease_name: event.disease_name,
        diseaseActor_name: event.diseaseActor_name,
        size: event.size,
        quantity: event.quantity,
        duration: formatDuration(event.duration),
      };
      currentEvents.push(element);
    });
    setCalendarEvents(currentEvents);
  }

  function renderEventContent(eventInfo) {
    const { event } = eventInfo;
    const color = colors[event.groupId];

    const titleMap = {
      10: `${parseInt(event.extendedProps.dose, 10)} ${
        event.extendedProps.unit
      } ${event.extendedProps.fertilisationproduct_name}`,
      20: ${event.extendedProps.producttype_name},
      30: ${event.extendedProps.mode},
    };

    const detailMap = {
      10: [
        { label: t("Dose"), value: ${event.extendedProps.dose} },
        { label: t("Unit"), value: ` ${event.extendedProps.unit}` },
        ...(event.extendedProps.mode
          ? [
              {
                label: t("Method of use"),
                value:
                  event.extendedProps.mode == 10
                    ? t("Foliar fertilization")
                    : t("Fertilization"),
              },
            ]
          : []),
        { label: t("Period"), value: ${event.extendedProps.stade_name} },
        {
          label: t('"Fertilization product'),
          value: ${event.extendedProps.fertilisationproduct_name},
        },
        {
          label: t("Number of passes"),
          value: ${event.extendedProps.passes_count},
        },
      ],
      20: [
        { label: t("Disease"), value: ${event.extendedProps.disease_name} },
        ...(event.extendedProps.diseaseActor_name
          ? [
              {
                label: t("Disease actor"),
                value: ${event.extendedProps.diseaseActor_name},
              },
            ]
          : []),
        {
          label: t("Product type"),
          value: ${event.extendedProps.producttype_name},
        },
        { label: t("Product"), value: ${event.extendedProps.product_name} },
      ],
      30: [
        { label: t("Protector"), value: ${event.extendedProps.mode} },
        ...(event.extendedProps.size
          ? [
              {
                label: t("Size:"),
                value:
                  event.extendedProps.size == 30 ? t("In green") : t("In dry"),
              },
            ]
          : []),
        ...(event.extendedProps.quantity !== undefined &&
        event.extendedProps.quantity != 0
          ? [
              {
                label: t("Quantity"),
                value: ${event.extendedProps.quantity},
              },
            ]
          : []),
      ],
      40: [
        {
          label: t("Yield"),
          value: ${parseInt(event.extendedProps.quantity, 10)},
        },
        { label: t("Variety"), value: ` ${event.extendedProps.mode}` },
      ],
      50: [
        { label: t("Dose"), value: ${event.extendedProps.dose} },
        { label: t("Unit"), value: ` ${event.extendedProps.unit}` },
      ],
    };

    const title = titleMap[event.groupId] || event.title;
    const details = detailMap[event.groupId] || [];
  }
  function handleEvents(array) {
    let currentEvents = [];
    array.forEach((event) => {
      let element = {
        id: event.id,
        start: event.open_hour,
        end: event.close_hour,
        title: types[event.type],
        groupId: event.type,
        fertilisationproduct_name: event.fertilisationproduct_name,
        producttype_name: event.producttype_name,
        mode: event.mode,
        dose: event.dose,
        unit: event.unit,
        stade_name: event.stade_name,
        passes_count: event.passes_count,
        product_name: event.product_name,
        disease_name: event.disease_name,
        diseaseActor_name: event.diseaseActor_name,
        size: event.size,
        quantity: event.quantity,
        duration: formatDuration(event.duration),
      };

      if (event.field_visit) {
        element.note = event.field_visit.notes;
        element.files = event.field_visit.files ? event.field_visit.files : [];
      }
      currentEvents.push(element);
    });
    setCalendarEvents(currentEvents);
  }

  function renderEventContent(eventInfo) {
    const { event } = eventInfo;
    const color = colors[event.groupId];
    const titleMap = {
      10: `${parseInt(event.extendedProps.dose, 10)} ${
        event.extendedProps.unit
      } ${event.extendedProps.fertilisationproduct_name}`,
      20: ${event.extendedProps.producttype_name},
      30: ${event.extendedProps.mode},
    };
    const detailMap = {
      10: [
        { label: t("Dose"), value: ${event.extendedProps.dose} },
        { label: t("Unit"), value: ` ${event.extendedProps.unit}` },
        ...(event.extendedProps.mode
          ? [
              {
                label: t("Method of use"),
                value:
                  event.extendedProps.mode == 10
                    ? t("Foliar fertilization")
                    : t("Fertilization"),
              },
            ]
          : []),
        { label: t("Period"), value: ${event.extendedProps.stade_name} },
        {
          label: t('"Fertilization product'),
          value: ${event.extendedProps.fertilisationproduct_name},
        },
        {
          label: t("Number of passes"),
          value: ${event.extendedProps.passes_count},
        },
      ],
      20: [
        { label: t("Disease"), value: ${event.extendedProps.disease_name} },
        ...(event.extendedProps.diseaseActor_name
          ? [
              {
                label: t("Disease actor"),
                value: ${event.extendedProps.diseaseActor_name},
              },
            ]
          : []),
        {
          label: t("Product type"),
          value: ${event.extendedProps.producttype_name},
        },
        { label: t("Product"), value: ${event.extendedProps.product_name} },
      ],
      30: [
        { label: t("Protector"), value: ${event.extendedProps.mode} },
        ...(event.extendedProps.size != undefined &&
        event.extendedProps.size != ""
          ? [
              {
                label: t("Size"),
                value:
                  event.extendedProps.size == 30 ? t("In green") : t("In dry"),
              },
            ]
          : []),
        ...(event.extendedProps.quantity != undefined &&
        event.extendedProps.quantity != 0
          ? [
              {
                label: t("Quantity"),
                value: ${event.extendedProps.quantity},
              },
            ]
          : []),
      ],

      40: [
        {
          label: t("Yield"),
          value: ${parseInt(event.extendedProps.quantity, 10)},
        },
        { label: t("Variety"), value: ` ${event.extendedProps.mode}` },
      ],
      50: [
        { label: t("Dose"), value: ${event.extendedProps.dose} },
        { label: t("Unit"), value: ` ${event.extendedProps.unit}` },
      ],
      60: [
        { label: t("Note"), value: ${event.extendedProps.note} },
        ...(event.extendedProps.files
          ? event.extendedProps.files.map((file) =>
              file && file.file
                ? {
                    label: t("File"),
                    value: ${file.file.split("/").pop()},
                  }
                : []
            )
          : []),
      ],
    };
    const title = titleMap[event.groupId] || event.title;
    const details = detailMap[event.groupId] || [];

    return (
      <Tooltip
        title={
          <div>
            <div>
              {t("Event type:")} {types[event.groupId]}
            </div>
            {details.map((detail, index) => (
              <div key={index}>
                <div>
                  {detail.label}: {detail.value}
                </div>
              </div>
            ))}
          </div>
        }
        PopperProps={{
          sx: {
            "& .MuiTooltip-tooltip": {
              backgroundColor: "#ffffff",
              color: "#000000",
              padding: "10px",
              width: "max-content",
              display: "inline-block",
              borderRadius: "4px",
              border: "solid #000000 1px",
            },
            "& .MuiTooltip-arrow": {
              color: "#ffffff",
              "&:before": {
                border: "solid #000000 1px",
              },
            },
          },
        }}
        arrow
      >
        <Chip
          color={color}
          className="text-truncate w-100"
          variant="filled"
          label={title}
          size="small"
        />
      </Tooltip>
    );
  }

  const handleFileDownload = (fileId) => {
    dispatch(Download_File(fileId));
  };
  return (
    <Container maxWidth="xl" className="mod-calendar mt-4">
      {/* <h2>Events Calendar for Task: {task.task_name}</h2> */}
      {events && (
        <FullCalendar
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          firstDay={1}
          headerToolbar={{
            left: "prev,next today",
            center: "title",
            right: isMobile
              ? "timeGridWeek,timeGridDay"
              : "dayGridMonth,timeGridWeek,timeGridDay",
          }}
          initialView={isMobile ? "timeGridWeek" : "dayGridMonth"}
          editable={false}
          selectable={true}
          selectMirror={true}
          dayMaxEvents={true}
          weekends={true}
          events={calendarEvents}
          eventContent={renderEventContent}
          eventClick={handleEventClick}
          select={handleDateSelect}
          eventChange={handleEventChange}
          className="custom-calendar"
          locale={i18n.language}
          locales={locales}
        />
      )}

      <Dialog
        open={openDialog}
        onClose={handleCloseDialog}
        className="calendar-dialog"
        PaperProps={{
          style: {
            maxWidth: "700px",
          },
        }}
      >
        <DialogTitle className="d-flex justify-content-center">
          {t("Event Information")}
        </DialogTitle>
        <DialogContent>
          <DialogContentText></DialogContentText>
        </DialogContent>
        <Form onSubmit={(e) => onSubmit(e)} className="text-center mb-3">
          <Container>
            <Row className="mb-3">
              <Col xs={12}>
                <Stack direction="row" spacing={1} className="flex-wrap ">
                  {Object.entries(types).map((t, k) => (
                    <Chip
                      label={t[1]}
                      color={colors[t[0]]}
                      className="mt-1 mb-1"
                      variant={selectedEvent === t[0] ? "filled" : "outlined"}
                      onClick={() => handleClick(t[0].toString(), event)}
                      disabled={isEditing} // Disable when editing
                    />
                  ))}
                </Stack>
              </Col>
            </Row>
            {!repeat ? (
              <Row>
                <Col xs={6}>
                  <FormControl
                    fullWidth
                    variant="outlined"
                    className="pt-2"
                    sx={{ minWidth: "100%" }}
                    size="small"
                  >
                    <BasicDateTimePicker
                      // disabled={loading}
                      className="graph_date_input"
                      label={event.type && dates[event.type].start}
                      initialDate={dayjs(new Date(event.open_hour))}
                      name={"starttDate"}
                      onChange={(e) => onDateOpenChange(e)}
                    />
                  </FormControl>
                </Col>
                <Col xs={6}>
                  <FormControl
                    fullWidth
                    variant="outlined"
                    className="pt-2"
                    sx={{ minWidth: "100%" }}
                    size="small"
                  >
                    <BasicDateTimePicker
                      className="graph_date_input"
                      label={event.type && dates[event.type].end}
                      initialDate={dayjs(new Date(event.close_hour))}
                      name={"EndtDate"}
                      onChange={(e) => onDateCloseChange(e)}
                    />
                  </FormControl>
                </Col>
              </Row>
            ) : (
              ""
            )}

            {/* begin repetation section*/}
            {typeof event.id === "undefined" ? (
              <Row className="pt-3">
                <Col
                  xs={6}
                  className="d-flex align-items-center  justify-content-between"
                >
                  {t("Repeat this event?")}
                  <div className="d-flex align-items-center">
                    <input
                      type="checkbox"
                      id="index-checkbox"
                      name="layer"
                      className="index-checkbox"
                      onChange={handleOnChange}
                    />
                    <label for="index-checkbox"></label>
                  </div>
                </Col>
                {repeat ? (
                  <Col xs={6}>
                    <FormControl
                      fullWidth
                      variant="outlined"
                      className="text-start"
                      sx={{ minWidth: "100%" }}
                      size="small"
                    >
                      <TextField
                        id="outlined-size-small"
                        type="number"
                        label={t("Frequency (per day).")}
                        name="frequency"
                        onChange={(e) => onFrequencyChange(e)}
                        required
                        size="small"
                        inputProps={{ min: 1 }}
                      />
                    </FormControl>
                  </Col>
                ) : (
                  ""
                )}
              </Row>
            ) : (
              ""
            )}
            {repeat ? (
              <Row>
                <Col xs={6}>
                  <FormControl
                    fullWidth
                    variant="outlined"
                    className="pt-2"
                    sx={{ minWidth: "100%" }}
                    size="small"
                  >
                    <BasicDateTimePicker
                      className="graph_date_input"
                      label={t("start date")}
                      initialDate={dayjs(new Date(repeatDateOpen))}
                      name={"starttDate"}
                      onChange={(e) => onRepeatDateOpenChange(e)}
                    />
                  </FormControl>
                </Col>
                <Col xs={6}>
                  <FormControl
                    fullWidth
                    variant="outlined"
                    className="pt-2"
                    sx={{ minWidth: "100%" }}
                    size="small"
                  >
                    <BasicDateTimePicker
                      className="graph_date_input"
                      label={t("end date")}
                      initialDate={dayjs(new Date(repeatDateClose))}
                      name={"EndtDate"}
                      onChange={(e) => onRepeatDateCloseChange(e)}
                    />
                  </FormControl>
                </Col>
              </Row>
            ) : (
              ""
            )}

            {/* end repetation section*/}

            {/* dose field apprer only in type 10 and 50 */}
            {event.type == 10 || event.type == 50 ? (
              <Row className="pt-3">
                <Col xs={8}>
                  <FormControl
                    fullWidth
                    variant="outlined"
                    sx={{ minWidth: "100%" }}
                    size="small"
                  >
                    <TextField
                      id="outlined-size-small"
                      type="number"
                      label={t("Dose")}
                      name="dose"
                      value={event.dose}
                      onChange={(e) => onChange(e)}
                      required
                      size="small"
                      inputProps={{ min: 1 }}
                    />
                  </FormControl>
                </Col>
                <Col xs={4}>
                  <FormControl
                    fullWidth
                    variant="outlined"
                    className="text-start"
                    sx={{ minWidth: "100%" }}
                    size="small"
                  >
                    <InputLabel id="unit-label">{t("Unit")}*</InputLabel>
                    {event.type == 10 ? (
                      <Select
                        labelId="unit-label"
                        id="unit-select-helper"
                        value={event.unit}
                        label={t("Unit")}
                        name="unit"
                        onChange={(e) => onChange(e)}
                      >
                        <MenuItem value="kg/ha" key="kg/ha">
                          kg/ha
                        </MenuItem>
                        <MenuItem value="L/ha" key="L/ha">
                          {" "}
                          L/ha
                        </MenuItem>
                        <MenuItem value="T/ha" key="T/ha">
                          T/ha
                        </MenuItem>
                      </Select>
                    ) : (
                      <Select
                        labelId="unit-label"
                        id="unit-select-helper"
                        value={event.unit}
                        label={t("Unit")}
                        name="unit"
                        onChange={(e) => onChange(e)}
                      >
                        <MenuItem value="mm/ha" key="mm/ha">
                          mm/ha
                        </MenuItem>
                        <MenuItem value="m3/ha" key="m3/ha">
                          m3/ha
                        </MenuItem>
                        <MenuItem value="L/ha" key="L/ha">
                          L/ha
                        </MenuItem>
                      </Select>
                    )}
                  </FormControl>
                </Col>
              </Row>
            ) : (
              ""
            )}

            {/* mode field apprer only in type 10 */}
            {event.type == 10 ? (
              <Row className="pt-3">
                <Col xs={12}>
                  <FormControl
                    fullWidth
                    variant="outlined"
                    className="text-start"
                    sx={{ minWidth: "100%" }}
                    size="small"
                  >
                    <InputLabel id="mod-label">
                      {t("Method of use")}*
                    </InputLabel>
                    <Select
                      labelId="mod-label"
                      id="method-select-helper"
                      defaultValue={event.mode ? String(event.mode) : ""}
                      value={event.mode ? String(event.mode) : ""}
                      label={t("Method of use")}
                      name="mode"
                      onChange={(e) => onChange(e)}
                    >
                      {/*<MenuItem value="">
                                                <em>None</em>
                                            </MenuItem>*/}
                      <MenuItem value={"10"}>
                        {t("Foliar fertilization.")}
                      </MenuItem>
                      <MenuItem value={"20"}>{t("Fertilization.")}</MenuItem>
                    </Select>
                  </FormControl>
                </Col>
              </Row>
            ) : (
              ""
            )}
            {/* period field apprer only in type 50 */}
            {event.type == 50 ? (
              <Row className="pt-3">
                <Col xs={12}>
                  <FormControl fullWidth variant="outlined">
                    <TextField
                      id="outlined-size-small"
                      type="text"
                      label={t("Duration")}
                      name="duration"
                      value={periodFormated}
                      disabled={true}
                      size="small"
                    />
                  </FormControl>
                </Col>
              </Row>
            ) : (
              ""
            )}
            {/* mode field apprer only in type 10 */}
            {event.type == 10 ? (
              <Row className="mt-3">
                <Col xs={12}>
                  <FormControl
                    fullWidth
                    variant="outlined"
                    className="text-start"
                    sx={{ minWidth: "100%" }}
                    size="small"
                  >
                    <InputLabel id="stade-label">
                      {t("Period (phenological stages)")}
                    </InputLabel>
                    <Select
                      labelId="stade-label"
                      id="stade-select-helper"
                      defaultValue={event.stade}
                      value={event.stade}
                      label={t("Period (phenological stages)")}
                      onChange={(e) => handleStadeChange(e)}
                    >
                      <MenuItem value="">None</MenuItem>
                      {stadePhenologiques.map((stade) => (
                        <MenuItem value={stade.id}>{stade.name}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Col>
              </Row>
            ) : (
              ""
            )}
            {event.type == 10 ? (
              <Row className="mt-3">
                <Col xs={12}>
                  <FormControl
                    fullWidth
                    variant="outlined"
                    className="text-start"
                    sx={{ minWidth: "100%" }}
                    size="small"
                  >
                    <InputLabel id="fertlisation-label">
                      {t("Fertilization product")}*
                    </InputLabel>
                    <Select
                      labelId="fertlisation-label"
                      id="fertlisation-select-helper"
                      defaultValue={event.fertilisationproduct}
                      value={event.fertilisationproduct}
                      label={t("Fertilization product")}
                      onChange={(e) => handleFertilisationProductChange(e)}
                      required
                    >
                      {fertilisationProducts.map((product) => (
                        <MenuItem value={product.id}>{product.name}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Col>
              </Row>
            ) : (
              ""
            )}
            {event.type == 10 ? (
              <Row className="">
                <Col xs={12}>
                  <FormControl fullWidth variant="outlined" className="pt-3">
                    <TextField
                      id="outlined-size-small"
                      type="number"
                      label={t("Number of passes")}
                      name="passes_count"
                      value={event.passes_count}
                      onChange={(e) => onChange(e)}
                      required
                      size="small"
                      inputProps={{ min: 1 }}
                    />
                  </FormControl>
                </Col>
              </Row>
            ) : (
              ""
            )}

            {/* insect field apprer only in type 20 */}
            {event.type == 20 ? (
              <Row className="pt-3">
                <Col xs={12}>
                  <FormControl
                    fullWidth
                    variant="outlined"
                    className="text-start"
                    sx={{ minWidth: "100%" }}
                    size="small"
                  >
                    <InputLabel id="disease-label">{t("Disease")}*</InputLabel>
                    <Select
                      labelId="disease-label"
                      id="insect-select-helper"
                      defaultValue={event.disease}
                      value={event.disease}
                      label={t("Disease")}
                      onChange={(e) => handleDiseaseChange(e)}
                    >
                      {diseases.map((disease) => (
                        <MenuItem value={disease.id}>{disease.name}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Col>
              </Row>
            ) : (
              ""
            )}
            {event.type == 20 &&
            diseaseActLabel !== null &&
            diseaseActors &&
            diseaseActors.length !== 0 ? (
              <Row className="pt-3">
                <Col xs={12}>
                  <FormControl
                    fullWidth
                    variant="outlined"
                    className="text-start"
                    sx={{ minWidth: "100%" }}
                    size="small"
                  >
                    <InputLabel id="insect-label">{diseaseActLabel}</InputLabel>
                    <Select
                      labelId="insect-label"
                      id="insect-select-helper"
                      defaultValue={event.disease_actor}
                      value={event.disease_actor}
                      label={diseaseActLabel}
                      onChange={(e) => handleDiseaseActorChange(e)}
                    >
                      {diseaseActors &&
                        diseaseActors.map((actor) => (
                          <MenuItem value={actor.id}>{actor.name}</MenuItem>
                        ))}
                    </Select>
                  </FormControl>
                </Col>
              </Row>
            ) : (
              ""
            )}
            {event.type == 20 ? (
              <Row className="pt-3">
                <Col xs={12}>
                  <FormControl
                    fullWidth
                    variant="outlined"
                    className="text-start"
                    sx={{ minWidth: "100%" }}
                    size="small"
                  >
                    <InputLabel id="insect-label">
                      {t("Product type")}*
                    </InputLabel>
                    <Select
                      labelId="insect-label"
                      id="insect-select-helper"
                      defaultValue={event.producttype}
                      value={event.producttype}
                      label={t("Product type")}
                      onChange={(e) => handleProductTypeChange(e)}
                    >
                      {typeProducts &&
                        typeProducts.map((type) => (
                          <MenuItem value={type.id}>{type.name}</MenuItem>
                        ))}
                    </Select>
                  </FormControl>
                </Col>
              </Row>
            ) : (
              ""
            )}
            {/* product field apprer only in type 20 */}
            {event.type == 20 ? (
              <Row className="pt-3">
                <Col xs={12}>
                  <FormControl
                    fullWidth
                    variant="outlined"
                    className="text-start"
                    sx={{ minWidth: "100%" }}
                    size="small"
                  >
                    <InputLabel id="product-label">{t("Product")}*</InputLabel>
                    <Select
                      labelId="product-label"
                      id="product-select-helper"
                      defaultValue={event.product}
                      value={event.product}
                      label={t("Product")}
                      onChange={(e) => handleProductChange(e)}
                    >
                      {products &&
                        products.map((product) => (
                          <MenuItem value={product.id}>{product.name}</MenuItem>
                        ))}
                    </Select>
                  </FormControl>
                </Col>
              </Row>
            ) : (
              ""
            )}
            {/* mode field apprer only in type 30 */}
            {event.type == 30 ? (
              <Row className="pt-3">
                <Col xs={12}>
                  <FormControl
                    fullWidth
                    variant="outlined"
                    className="text-start"
                    sx={{ minWidth: "100%" }}
                    size="small"
                  >
                    <InputLabel id="mode-label">
                      {t("Protector (sunburn)")}*
                    </InputLabel>
                    <Select
                      labelId="mode-label"
                      id="mode-select-helper"
                      value={event.mode}
                      label={t("Protector (sunburn)")}
                      name="mode"
                      onChange={(e) => onChange(e)}
                    >
                      <MenuItem value={t("Size")}>{t("Size")}</MenuItem>
                      <MenuItem value={t("Thinning")}>{t("Thinning")}</MenuItem>
                      <MenuItem value={t("Soil tillage")}>
                        {t("Soil tillage")}{" "}
                      </MenuItem>
                      <MenuItem value={t("Girdling")}>{t("Girdling")}</MenuItem>
                      <MenuItem value={t("Weeding")}>{t("Weeding")}</MenuItem>
                      <MenuItem value={t("Drainage")}>{t("Drainage")}</MenuItem>
                      <MenuItem value={t("Mulching")}>{t("Mulching")}</MenuItem>
                      <MenuItem value={t("Liming")}>{t("Liming")}</MenuItem>
                      <MenuItem value={t("Defoliation")}>
                        {t("Defoliation")}
                      </MenuItem>
                      <MenuItem value={t("Defoliation")}>
                        {t("Defoliation")}
                      </MenuItem>
                    </Select>
                  </FormControl>
                </Col>
              </Row>
            ) : (
              ""
            )}
            {event.type == 30 && event.mode == t("Size") ? (
              <Row className="pt-3">
                <Col xs={12}>
                  <FormControl
                    fullWidth
                    variant="outlined"
                    className="text-start"
                    sx={{ minWidth: "100%" }}
                    size="small"
                  >
                    <InputLabel id="size-label">{t("Size")}</InputLabel>

                    <Select
                      labelId="size-label"
                      id="size-select-helper"
                      defaultValue={event.size}
                      value={event.size}
                      label={t("Size")}
                      name="size"
                      onChange={(e) => onChange(e)}
                    >
                      <MenuItem value={30}>{t("In green")}</MenuItem>
                      <MenuItem value={40}>{t("In dry")}</MenuItem>
                    </Select>
                  </FormControl>
                </Col>
              </Row>
            ) : (
              ""
            )}
            {event.type == 30 && event.mode == t("Thinning") ? (
              <Row className="pt-3">
                <Col xs={12}>
                  <FormControl fullWidth variant="outlined" className="">
                    <TextField
                      id="outlined-size-small"
                      type="number"
                      label={t("Quantity")}
                      name="quantity"
                      value={event.quantity}
                      onChange={(e) => onChange(e)}
                      required
                      size="small"
                      inputProps={{ min: 1 }}
                    />
                  </FormControl>
                </Col>
              </Row>
            ) : (
              ""
            )}
            {/* rendement field apprer only in type 40 */}
            {event.type == 40 ? (
              <Row className="pt-3">
                <Col xs={12}>
                  <FormControl fullWidth variant="outlined">
                    <TextField
                      id="outlined-size-small"
                      type="number"
                      label={t("Yield")}
                      name="quantity"
                      value={event.quantity}
                      onChange={(e) => onChange(e)}
                      required
                      size="small"
                      inputProps={{ min: 1 }}
                    />
                  </FormControl>
                </Col>
              </Row>
            ) : (
              ""
            )}
            {/* variety type field apprer only in type 40 */}
            {event.type == 40 ? (
              <Row className="pt-3">
                <Col xs={12}>
                  <FormControl
                    fullWidth
                    variant="outlined"
                    className="text-start"
                    sx={{ minWidth: "100%" }}
                    size="small"
                  >
                    <InputLabel id="Variete-label">{t("Variety")}*</InputLabel>

                    <Select
                      labelId="Variete-label"
                      id="Variete-select-helper"
                      defaultValue={event.mode}
                      value={event.mode}
                      label={t("Variety")}
                      name="mode"
                      onChange={(e) => onChange(e)}
                    >
                      <MenuItem value="tardive">{t("Late")}</MenuItem>
                      <MenuItem value="precoce">{t("Early")}</MenuItem>
                    </Select>
                  </FormControl>
                </Col>
              </Row>
            ) : (
              ""
            )}
            {event.type == 60 ? (
              <Row className="pt-3">
                <Col xs={12}>
                  <FormControl
                    fullWidth
                    variant="outlined"
                    className="text-start"
                    sx={{ minWidth: "100%" }}
                    size="small"
                  >
                    <InputLabel htmlFor="notes-input">{t("Notes")}</InputLabel>
                    <Input
                      id="notes-input"
                      type="text"
                      name="notes"
                      defaultValue={note}
                      value={note}
                      onChange={handleVisits}
                    />
                  </FormControl>
                </Col>
                <Col xs={12}>
                  <Button
                    component="label"
                    role={undefined}
                    variant="contained"
                    tabIndex={-1}
                    startIcon={<CloudUploadIcon />}
                    disabled={files.length >= MAX_FILES}
                  >
                    {t(Upload File (${files.length}/${MAX_FILES}))}
                    <input
                      type="file"
                      multiple
                      style={{ display: "none" }}
                      onChange={handleFileChange}
                      disabled={files.length >= MAX_FILES}
                    />
                  </Button>
                </Col>
                <Col xs={12}>
                  {files.map((file, index) => (
                    <div
                      key={file.id || file.name}
                      style={{
                        marginBottom: "10px",
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      <div style={{ marginRight: "10px" }}>
                        {FileIcon(file.name)}
                      </div>
                      {file.name}
                      <IconButton
                        aria-label="Download"
                        onClick={() => handleFileDownload(file.id)}
                        size="small"
                      >
                        <CloudDownloadIcon />
                      </IconButton>

                      <IconButton
                        aria-label="Delete"
                        onClick={() => handleFileDelete(file.id || file.name)}
                        size="small"
                      >
                        <DeleteIcon />