"use client";

import { Button, Shipment } from "@replicas/ui";

export default function ShipmentDemo() {
  return (
    <Shipment.Root status="shipped" style={{ width: "100%", maxWidth: 420 }}>
      <Shipment.Header>
        <Shipment.Logo>N</Shipment.Logo>
        <Shipment.Merchant>
          <Shipment.Name>Northwind Optics</Shipment.Name>
          <Shipment.Meta>northwind.shop · Order #10482</Shipment.Meta>
        </Shipment.Merchant>
      </Shipment.Header>
      <Shipment.Status>On the way</Shipment.Status>
      <Shipment.Arrival>Arrives Thursday, Mar 14</Shipment.Arrival>
      <Shipment.Item>Prime 35mm f/1.4 lens</Shipment.Item>
      <Shipment.Progress steps={["Ordered", "Shipped", "Out for delivery", "Delivered"]} current={1} />
      <Shipment.Actions>
        <Button variant="default" size="small">
          Track package
        </Button>
      </Shipment.Actions>
    </Shipment.Root>
  );
}
