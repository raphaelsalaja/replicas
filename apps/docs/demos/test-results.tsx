"use client";

import { TestResults } from "@replicas/ui";

export default function TestResultsDemo() {
  return (
    <TestResults.Root style={{ width: "100%", maxWidth: 480 }}>
      <TestResults.Header>
        <TestResults.Summary>
          <TestResults.Count status="passed">4 passed</TestResults.Count>
          <TestResults.Count status="failed">1 failed</TestResults.Count>
          <TestResults.Count status="skipped">1 skipped</TestResults.Count>
        </TestResults.Summary>
        <TestResults.Duration>1.42s</TestResults.Duration>
      </TestResults.Header>
      <TestResults.Progress passed={4} failed={1} skipped={1} />
      <TestResults.Suites>
        <TestResults.Suite status="passed">
          <TestResults.SuiteTrigger stats="3 passed">auth.test.ts</TestResults.SuiteTrigger>
          <TestResults.SuiteContent>
            <TestResults.Test status="passed" duration="12ms">logs in with valid credentials</TestResults.Test>
            <TestResults.Test status="passed" duration="8ms">rejects an invalid password</TestResults.Test>
            <TestResults.Test status="passed" duration="31ms">refreshes an expired token</TestResults.Test>
          </TestResults.SuiteContent>
        </TestResults.Suite>
        <TestResults.Suite status="failed" defaultOpen>
          <TestResults.SuiteTrigger stats="1 passed, 1 failed, 1 skipped">user-api.test.ts</TestResults.SuiteTrigger>
          <TestResults.SuiteContent>
            <TestResults.Test status="passed" duration="22ms">creates a user</TestResults.Test>
            <TestResults.Test status="failed" duration="104ms">updates a user profile</TestResults.Test>
            <TestResults.Error>{`Expected status 200, received 500
  at Object.<anonymous> (src/user-api.test.ts:45:12)`}</TestResults.Error>
            <TestResults.Test status="skipped">deletes a user</TestResults.Test>
          </TestResults.SuiteContent>
        </TestResults.Suite>
      </TestResults.Suites>
    </TestResults.Root>
  );
}
