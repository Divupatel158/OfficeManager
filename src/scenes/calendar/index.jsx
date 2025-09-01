import FullCalendar from "@fullcalendar/react";
import { useState } from "react";
import { formatDate } from '@fullcalendar/core';
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import listPlugin from "@fullcalendar/list";
import interactionPlugin from "@fullcalendar/interaction";
import {
  Box,
  List,
  ListItem,
  ListItemText,
  Typography,
  useTheme,
} from "@mui/material";
import { tokens } from "../../theme";
import Header from "../../components/Header";

const Calendar = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const [currentEvents, setCurrentEvents] = useState([]);

  const handleDateClick = (selected) => {
    const title = prompt("Enter the title of the event");
    const calendarApi = selected.view.calendar;
    calendarApi.unselect();

    if (title) {
      calendarApi.addEvent({
        id: `${selected.dateStr}-${title}`,
        title,
        start: selected.startStr,
        end: selected.emdStr,
        allDay: selected.allDay,
      });
    }
  };
  const handleEventClick = (selected) => {
    if (
      window.confirm(
        `Are you sure you want to delete this event ?`
      )
    ) {
      selected.event.remove();
    }
  };
  return (
    <Box m="20px">
      <Header title="Calendar" subtitle="Full Calendar Interactive page" />
      <Box display="flex" justifyContent="space-between">
        <Box
          flex="1 1 20%"
          backgroundColor={colors.primary[400]}
          p="15px"
          borderRadius="4px"
        >
            <Typography variant="h5" >Events</Typography>
            <List >
                {currentEvents.map((event) => (
                    <ListItem key={event.id} sx={{backgroundColor:colors.greenAccent[500],margin:"10px 0",borderRadius:"2px"}}>
                        <ListItemText primary={event.title} secondary={
                            <Typography>
                                {formatDate(event.startStr,{
                                    year : "numeric",
                                    month :"short",
                                    day :"numeric"
                                })}
                            </Typography>
                        } />
                    </ListItem>
                ))}
            </List>
        </Box>
        <Box flex="1 1 100%" ml="15px" sx={{
            "& .fc-list-day-cushion":{
                backgroundColor : colors.primary[400],
            }
        }}>
            <FullCalendar 
                height="75vh"
                plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin,listPlugin]}
            headerToolbar={{
                left: "prev,next today",
                center: "title",
                right: "dayGridMonth,timeGridWeek,timeGridDay,listMonth"
            }}
            initialView="dayGridMonth"
            editable={true}
            selectable={true}
            selectMirror={true}
            dayMaxEvents={true}
            select={handleDateClick}
            eventClick={handleEventClick}
            eventsSet={(events) => setCurrentEvents(events)} 
            initialEvents={[
                {id :"123",title:"Interview",start:"2025-05-24T10:00:00",end:"2025-05-24T12:00:00",allDay:true},
            ]}
            />
        </Box>

      </Box>
    </Box>
  );
};

export default Calendar;
