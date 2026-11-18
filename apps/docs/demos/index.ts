import type { ComponentType } from "react";
import accordion from "./accordion";
import alertDialog from "./alert-dialog";
import autocomplete from "./autocomplete";
import avatar from "./avatar";
import badge from "./badge";
import banner from "./banner";
import breadcrumbs from "./breadcrumbs";
import button from "./button";
import buttonGroup from "./button-group";
import card from "./card";
import checkbox from "./checkbox";
import checkboxGroup from "./checkbox-group";
import collapsible from "./collapsible";
import combobox from "./combobox";
import commandPalette from "./command-palette";
import contextMenu from "./context-menu";
import dataTable from "./data-table";
import dialog from "./dialog";
import drawer from "./drawer";
import empty from "./empty";
import field from "./field";
import fieldset from "./fieldset";
import form from "./form";
import input from "./input";
import inputGroup from "./input-group";
import kbd from "./kbd";
import label from "./label";
import link from "./link";
import menu from "./menu";
import menubar from "./menubar";
import meter from "./meter";
import navigationMenu from "./navigation-menu";
import numberField from "./number-field";
import otpField from "./otp-field";
import pagination from "./pagination";
import popover from "./popover";
import previewCard from "./preview-card";
import progress from "./progress";
import radioGroup from "./radio-group";
import scrollArea from "./scroll-area";
import select from "./select";
import separator from "./separator";
import skeleton from "./skeleton";
import slider from "./slider";
import spinner from "./spinner";
import switchDemo from "./switch";
import table from "./table";
import tabs from "./tabs";
import tag from "./tag";
import tagInput from "./tag-input";
import text from "./text";
import textarea from "./textarea";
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
  badge,
  banner,
  breadcrumbs,
  button,
  "button-group": buttonGroup,
  card,
  checkbox,
  "checkbox-group": checkboxGroup,
  collapsible,
  combobox,
  "command-palette": commandPalette,
  "context-menu": contextMenu,
  "data-table": dataTable,
  dialog,
  drawer,
  empty,
  field,
  fieldset,
  form,
  input,
  "input-group": inputGroup,
  kbd,
  label,
  link,
  menu,
  menubar,
  meter,
  "navigation-menu": navigationMenu,
  "number-field": numberField,
  "otp-field": otpField,
  pagination,
  popover,
  "preview-card": previewCard,
  progress,
  "radio-group": radioGroup,
  "scroll-area": scrollArea,
  select,
  separator,
  skeleton,
  slider,
  spinner,
  switch: switchDemo,
  table,
  tabs,
  tag,
  "tag-input": tagInput,
  text,
  textarea,
  toast,
  toggle,
  "toggle-group": toggleGroup,
  toolbar,
  tooltip,
};
