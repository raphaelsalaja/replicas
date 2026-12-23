"use client";

import { Button, type ButtonProps } from "@replicas/ui";
import type { ReactNode } from "react";
import { axes } from "@/lib/manifests";
import { isSquare, plus } from "@/lib/playgrounds";
import { titleCase } from "@/lib/title-case";
import { CanvasFrame } from "./canvas";
import { useStyle } from "./style-provider";

type Column = { title: string; render: (props: ButtonProps, square: boolean) => ReactNode };

const base: Column = {
  title: "Default",
  render: (props, square) => (square ? <Button {...props} aria-label="Add">{plus}</Button> : <Button {...props}>Button</Button>),
};

// A variant or size shaped for an icon alone already shows one, so these two leave it out.
const withIcon: Column = {
  title: "With Icon",
  render: (props, square) =>
    !square && (
      <Button {...props}>
        {plus}
        Button
      </Button>
    ),
};

const iconOnly: Column = {
  title: "Icon Only",
  render: (props, square) =>
    !square && (
      <Button {...props} iconOnly aria-label="Add">
        {plus}
      </Button>
    ),
};

const loading: Column = {
  title: "Loading",
  render: (props, square) => !square && <Button {...props} loading>Button</Button>,
};

const disabled: Column = { title: "Disabled", render: (props, square) => base.render({ ...props, disabled: true }, square) };

type SheetProps = { prop: "variant" | "size"; values: string[]; columns: Column[]; shared?: ButtonProps };

function Sheet({ prop, values, columns, shared }: SheetProps) {
  return (
    <table className="sheet">
      <thead>
        <tr>
          <td />
          {columns.map(({ title }) => (
            <th key={title} scope="col">
              {title}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {values.map((value) => (
          <tr key={value}>
            <th scope="row">{titleCase(value)}</th>
            {columns.map(({ title, render }) => (
              <td key={title}>{render({ ...shared, [prop]: value }, isSquare(value))}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function ButtonSheet() {
  const { style } = useStyle();
  const values = Object.fromEntries(axes(style, "button").map((axis) => [axis.prop, axis.values]));

  return (
    <>
      {values.variant && (
        <CanvasFrame title="Variants">
          <Sheet prop="variant" values={values.variant} columns={[base, withIcon, iconOnly, loading, disabled]} />
        </CanvasFrame>
      )}
      {values.size && (
        <CanvasFrame title="Sizes">
          <Sheet
            prop="size"
            values={values.size}
            columns={[base, withIcon, iconOnly]}
            shared={{ variant: values.variant?.[0] }}
          />
        </CanvasFrame>
      )}
    </>
  );
}
