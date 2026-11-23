"use client";

import { Button, Flight } from "@replicas/ui";

export default function FlightDemo() {
  return (
    <Flight.Root status="on-time" style={{ width: "100%", maxWidth: 480 }}>
      <Flight.Header>
        <Flight.Airline>Pacific Air</Flight.Airline>
        <Flight.Number>PA 482</Flight.Number>
        <Flight.Status>On time</Flight.Status>
      </Flight.Header>
      <Flight.Route>
        <Flight.Endpoint time="08:15" code="SFO" city="San Francisco" />
        <Flight.Path duration="5h 20m" stops="Nonstop" />
        <Flight.Endpoint time="16:35" code="JFK" city="New York" />
      </Flight.Route>
      <Flight.Footer>
        <Flight.Detail>Thu, Mar 14 · Economy</Flight.Detail>
        <Flight.Price>$289</Flight.Price>
        <Button variant="primary" size="small">
          Select
        </Button>
      </Flight.Footer>
    </Flight.Root>
  );
}
