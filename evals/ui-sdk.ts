import type { Call } from "./lib.ts";

const missing = /@ui-sdk\/[^\n]*(No such file|does not exist)|(No such file|does not exist|no matches found)[^\n]*@ui-sdk/i;
const docs = /@ui-sdk\/.*docs\b|docs\/(llms\.txt|core\.md|components\/)/;

export const docsProblems = (calls: Call[]) => {
  const inputs = calls.map((call) => JSON.stringify(call.input));
  // The first call that printed a docs page, which starts with a Markdown title.
  const opened = calls.findIndex((call, index) => docs.test(inputs[index]) && /^(\s*\d+\t)?# [A-Zu]/m.test(call.output));
  return {
    "looked for the ui-sdk docs where they aren't": calls.slice(0, opened === -1 ? undefined : opened).some((call) => missing.test(call.output)),
    "never opened the installed docs": opened === -1,
    "read compiled code instead of the docs": inputs.some((input) => /\bdist\/[\w/*.-]*\.js/.test(input)),
  };
};
