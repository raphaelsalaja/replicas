import type { ComponentType } from "react";
import accordion from "./accordion";
import alertDialog from "./alert-dialog";
import autocomplete from "./autocomplete";
import avatar from "./avatar";
import button from "./button";
import checkbox from "./checkbox";
import checkboxGroup from "./checkbox-group";
import collapsible from "./collapsible";
import combobox from "./combobox";
import contextMenu from "./context-menu";
import dialog from "./dialog";
import drawer from "./drawer";
import field from "./field";
import fieldset from "./fieldset";
import form from "./form";
import input from "./input";
import menu from "./menu";
import menubar from "./menubar";
import meter from "./meter";
import navigationMenu from "./navigation-menu";
import numberField from "./number-field";
import otpField from "./otp-field";
import popover from "./popover";
import previewCard from "./preview-card";
import progress from "./progress";
import radioGroup from "./radio-group";
import scrollArea from "./scroll-area";
import select from "./select";
import separator from "./separator";
import slider from "./slider";
import switchDemo from "./switch";
import tabs from "./tabs";
import toast from "./toast";
import toggle from "./toggle";
import toggleGroup from "./toggle-group";
import toolbar from "./toolbar";
import tooltip from "./tooltip";

export const demos: Record<string, ComponentType> = {
  accordion,
  "alert-dialog": alertDialog,
  autocomplete,
  avatar,
  button,
  checkbox,
  "checkbox-group": checkboxGroup,
  collapsible,
  combobox,
  "context-menu": contextMenu,
  dialog,
  drawer,
  field,
  fieldset,
  form,
  input,
  menu,
  menubar,
  meter,
  "navigation-menu": navigationMenu,
  "number-field": numberField,
  "otp-field": otpField,
  popover,
  "preview-card": previewCard,
  progress,
  "radio-group": radioGroup,
  "scroll-area": scrollArea,
  select,
  separator,
  slider,
  switch: switchDemo,
  tabs,
  toast,
  toggle,
  "toggle-group": toggleGroup,
  toolbar,
  tooltip,
};
