import * as badge from "./badge";
import * as banner from "./banner";
import * as button from "./button";
import * as dataTable from "./data-table";
import * as input from "./input";
import * as inputGroup from "./input-group";
import * as label from "./label";
import * as link from "./link";
import * as skeleton from "./skeleton";
import * as tag from "./tag";
import * as textarea from "./textarea";

export type ExampleModule = { features?: Record<string, string> } & Record<string, unknown>;

export const examples: Record<string, ExampleModule> = {
  badge,
  banner,
  button,
  "data-table": dataTable,
  input,
  "input-group": inputGroup,
  label,
  link,
  skeleton,
  tag,
  textarea,
};
