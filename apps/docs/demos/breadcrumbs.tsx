"use client";

import { Breadcrumbs } from "@replicas/ui";

export default function BreadcrumbsDemo() {
  return (
    <Breadcrumbs.Root>
      <Breadcrumbs.Item>
        <Breadcrumbs.Link href="#">Engineering</Breadcrumbs.Link>
      </Breadcrumbs.Item>
      <Breadcrumbs.Separator />
      <Breadcrumbs.Item>
        <Breadcrumbs.Link href="#">Projects</Breadcrumbs.Link>
      </Breadcrumbs.Item>
      <Breadcrumbs.Separator />
      <Breadcrumbs.Item>
        <Breadcrumbs.Page>Mobile App</Breadcrumbs.Page>
      </Breadcrumbs.Item>
    </Breadcrumbs.Root>
  );
}
