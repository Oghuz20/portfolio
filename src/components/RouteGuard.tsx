"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Heading, Column, PasswordInput, Text } from "@once-ui-system/core";

// Only protected pages render this form. Authorization is checked by PageAccess
// on the server; successful login refreshes that check rather than exposing children.
export function RouteGuard() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string>();
  const [submitting, setSubmitting] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setError(undefined);
    try {
      const response = await fetch("/api/authenticate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!response.ok) {
        setError(response.status === 401 ? "Incorrect password" : "Unable to sign in. Try again.");
        return;
      }
      setPassword("");
      router.refresh();
    } catch {
      setError("Unable to sign in. Check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Column paddingY="128" maxWidth={24} gap="24" center>
      <Heading align="center" wrap="balance">
        This page is password protected
      </Heading>
      <form onSubmit={submit} style={{ width: "100%" }}>
        <Column fillWidth gap="8">
          <PasswordInput
            id="password"
            label="Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            errorMessage={error}
          />
          {error && <Text role="alert">{error}</Text>}
          <Button type="submit" disabled={submitting}>
            {submitting ? "Checking…" : "Submit"}
          </Button>
        </Column>
      </form>
    </Column>
  );
}
