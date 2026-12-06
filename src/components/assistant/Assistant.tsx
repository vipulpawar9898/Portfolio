"use client";

import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Button, Column, IconButton, Input, Row, Spinner, Text } from "@once-ui-system/core";
import { person } from "@/resources";
import styles from "./Assistant.module.scss";

type Message = { role: "user" | "assistant"; content: string };

const GREETING: Message = {
  role: "assistant",
  content: `Hi! I'm ${person.firstName}'s AI assistant. Ask me about his voice AI work, experience, projects or skills.`,
};

export function Assistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages, loading, open]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    setMessages((prev) => [...prev, { role: "user", content: text }]);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });
      const data = await res.json();
      const reply = data.content
        ? data.content
        : `Sorry, something went wrong${data.error ? `: ${data.error}` : ""}. Please try again later.`;
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch (error) {
      console.error("AI Assistant Error:", error);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Sorry, I couldn't reach the server. Please try again later." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (!open) {
    return (
      <div className={styles.launcher}>
        <Row s={{ hide: true }}>
          <Button
            data-border="rounded"
            variant="primary"
            size="m"
            prefixIcon="chat"
            onClick={() => setOpen(true)}
            aria-label={`Talk to ${person.firstName}'s Assistant`}
          >
            Talk to {person.firstName}'s Assistant
          </Button>
        </Row>
        <Row hide s={{ hide: false }}>
          <IconButton
            data-border="rounded"
            icon="chat"
            variant="primary"
            size="l"
            onClick={() => setOpen(true)}
            aria-label={`Talk to ${person.firstName}'s Assistant`}
          />
        </Row>
      </div>
    );
  }

  return (
    <Column
      className={styles.panel}
      role="dialog"
      aria-label={`${person.firstName}'s AI Assistant`}
      background="surface"
      border="neutral-alpha-medium"
      radius="l"
      shadow="xl"
      overflow="hidden"
    >
      <Row
        fillWidth
        paddingX="20"
        paddingY="12"
        horizontal="between"
        vertical="center"
        borderBottom="neutral-alpha-weak"
      >
        <Row gap="8" vertical="center">
          <Row width="8" height="8" radius="full" solid="brand-strong" />
          <Text variant="label-strong-m">{person.firstName}'s AI Assistant</Text>
        </Row>
        <IconButton
          icon="close"
          variant="ghost"
          size="m"
          tooltip="Close"
          aria-label="Close assistant"
          onClick={() => setOpen(false)}
        />
      </Row>

      <Column ref={scrollRef} className={styles.messages} flex={1} fillWidth padding="16" gap="12">
        {messages.map((m, i) => (
          <Row key={i} fillWidth horizontal={m.role === "user" ? "end" : "start"}>
            <Column
              className={styles.bubble}
              paddingX="16"
              paddingY="12"
              radius="l"
              background={m.role === "user" ? "brand-alpha-medium" : "neutral-alpha-weak"}
              border={m.role === "user" ? "brand-alpha-medium" : "neutral-alpha-weak"}
              textVariant="body-default-s"
              onBackground="neutral-strong"
            >
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  a: ({ node, ...props }) => (
                    <a {...props} target="_blank" rel="noopener noreferrer" />
                  ),
                }}
              >
                {m.content}
              </ReactMarkdown>
            </Column>
          </Row>
        ))}
        {loading && (
          <Row aria-label="Assistant is typing" paddingX="16" paddingY="12">
            <Spinner size="s" />
          </Row>
        )}
      </Column>

      <Row fillWidth padding="12" gap="8" vertical="center" borderTop="neutral-alpha-weak">
        <Input
          id="assistant-input"
          placeholder={`Ask about ${person.firstName}...`}
          aria-label="Message"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.nativeEvent.isComposing) send();
          }}
        />
        <IconButton
          icon="send"
          variant="primary"
          size="l"
          aria-label="Send message"
          disabled={loading || !input.trim()}
          onClick={send}
        />
      </Row>
    </Column>
  );
}
