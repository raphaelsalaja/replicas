"use client";

import { Button, Question } from "@replicas/ui";
import { useState } from "react";

const options = [
  { value: "postgres", label: "Postgres", description: "Relational, with the existing migrations." },
  { value: "sqlite", label: "SQLite", description: "One file, good for the prototype." },
  { value: "dynamo", label: "DynamoDB", description: "Managed key-value, scales without tuning." },
];

export default function QuestionDemo() {
  const [value, setValue] = useState("postgres");
  return (
    <Question.Root aria-labelledby="question-title" style={{ width: "100%", maxWidth: 520 }}>
      <Question.Header>
        <Question.Title id="question-title">Which database should the new service use?</Question.Title>
        <Question.Step>1 of 2</Question.Step>
      </Question.Header>
      <Question.Description>I'll set up the schema and the connection once you choose.</Question.Description>
      <Question.Options value={value} onValueChange={(next) => setValue(next as string)}>
        {options.map((option, index) => (
          <Question.Option key={option.value} value={option.value} description={option.description} shortcut={"ABC"[index]}>
            {option.label}
          </Question.Option>
        ))}
      </Question.Options>
      <Question.Other aria-label="Something else" placeholder="Something else…" />
      <Question.Footer>
        <Question.Progress value={0} total={2} />
        <Question.Actions>
          <Button variant="ghost" size="small">
            Skip
          </Button>
          <Button variant="primary" size="small">
            Continue
          </Button>
        </Question.Actions>
      </Question.Footer>
    </Question.Root>
  );
}
