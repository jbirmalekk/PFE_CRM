import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';

const initialEvents = [
  { id: '1', status: 'todo', designation: 'Event 1', description: 'Description 1', date: '2024-06-27', time: '10:00 AM' },
  { id: '2', status: 'inProgress', designation: 'Event 2', description: 'Description 2', date: '2024-06-27', time: '11:00 AM' },
  { id: '3', status: 'done', designation: 'Event 3', description: 'Description 3', date: '2024-06-27', time: '12:00 PM' },
];

const CrmList = () => {
  const [events, setEvents] = useState(initialEvents);

  const onDragEnd = (result) => {
    if (!result.destination) {
      return;
    }

    const updatedEvents = Array.from(events);
    const [movedEvent] = updatedEvents.splice(result.source.index, 1);
    movedEvent.status = result.destination.droppableId;
    updatedEvents.splice(result.destination.index, 0, movedEvent);

    setEvents(updatedEvents);
  };

  const columns = {
    todo: {
      id: 'todo',
      title: 'À faire',
      events: events.filter(event => event.status === 'todo'),
    },
    inProgress: {
      id: 'inProgress',
      title: 'En cours',
      events: events.filter(event => event.status === 'inProgress'),
    },
    done: {
      id: 'done',
      title: 'Terminé',
      events: events.filter(event => event.status === 'done'),
    },
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div style={{ display: 'flex' }}>
        {Object.keys(columns).map(columnId => {
          const column = columns[columnId];
          return (
            <div key={column.id} style={{ margin: 8 }}>
              <h2>{column.title}</h2>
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
                      <Draggable key={event.id} draggableId={event.id} index={index}>
                        {(provided) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            style={{
                              userSelect: 'none',
                              padding: 8,
                              margin: '0 0 8px 0',
                              minHeight: '50px',
                              backgroundColor: 'white',
                              ...provided.draggableProps.style,
                            }}
                          >
                            <p>{event.designation}</p>
                            <p>{event.description}</p>
                            <p>Date: {event.date} | Heure: {event.time}</p>
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          );
        })}
      </div>
    </DragDropContext>
  );
};

export default CrmList;
