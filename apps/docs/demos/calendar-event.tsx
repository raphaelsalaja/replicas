"use client";

import { Button, CalendarEvent } from "@replicas/ui";

export default function CalendarEventDemo() {
  return (
    <CalendarEvent.Root style={{ width: "100%", maxWidth: 440 }}>
      <CalendarEvent.Date month="Mar" day="14" weekday="Thu" />
      <CalendarEvent.Content>
        <CalendarEvent.Title>Design review</CalendarEvent.Title>
        <CalendarEvent.Time>2:00 – 3:00 PM</CalendarEvent.Time>
        <CalendarEvent.Location>Room 4B and video call</CalendarEvent.Location>
        <CalendarEvent.Attendees>Maya, Jordan and 3 others</CalendarEvent.Attendees>
      </CalendarEvent.Content>
      <CalendarEvent.Actions>
        <Button variant="primary" size="small">
          Add to calendar
        </Button>
      </CalendarEvent.Actions>
    </CalendarEvent.Root>
  );
}
