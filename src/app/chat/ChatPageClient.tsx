"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { io, Socket } from "socket.io-client";
import { useTranslations } from "next-intl";
import { getApiBaseUrl } from "@/lib/getApiBaseUrl";
import { useAuthStore } from "@/store/authStore";
import { useModalStore } from "@/store/modalStore";
import { ModalTypes } from "@/types/modalTypes";
import { Button } from "@/components/Button/Button";
import type { ChatMessage } from "@/types/chat";
import styles from "./Chat.module.scss";

export default function ChatPageClient() {
  const t = useTranslations("Chat");
  const isLoggedIn = useAuthStore((store) => store.isLoggedIn);
  const userInfo = useAuthStore((store) => store.userInfo);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [text, setText] = useState("");
  const [online, setOnline] = useState(0);
  const [status, setStatus] = useState<"idle" | "connecting" | "connected" | "error">(
    "idle",
  );
  const [error, setError] = useState<string | null>(null);
  const socketRef = useRef<Socket | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isLoggedIn) {
      socketRef.current?.disconnect();
      socketRef.current = null;
      setStatus("idle");
      setMessages([]);
      setOnline(0);
      return;
    }

    setStatus("connecting");
    setError(null);

    const socket = io(`${getApiBaseUrl()}/chat`, {
      withCredentials: true,
      transports: ["websocket"],
    });
    socketRef.current = socket;

    socket.on("connect", () => {
      setStatus("connected");
    });

    socket.on("history", (history: ChatMessage[]) => {
      setMessages(history);
    });

    socket.on("message", (message: ChatMessage) => {
      setMessages((prev) => {
        if (prev.some((item) => item.id === message.id)) return prev;
        return [...prev, message];
      });
    });

    socket.on("presence", (payload: { online: number }) => {
      setOnline(payload.online);
    });

    socket.on("connect_error", () => {
      setStatus("error");
      setError(t("connectionError"));
    });

    socket.on("disconnect", () => {
      setStatus((current) => (current === "error" ? current : "idle"));
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [isLoggedIn, t]);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    list.scrollTop = list.scrollHeight;
  }, [messages]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = text.trim();
    if (!trimmed || !socketRef.current) return;

    socketRef.current.emit("send_message", { text: trimmed }, (ack?: {
      ok?: boolean;
      message?: string;
    }) => {
      if (ack && ack.ok === false) {
        setError(typeof ack.message === "string" ? ack.message : t("sendError"));
      }
    });
    setText("");
  };

  if (isLoggedIn !== true) {
    return (
      <div className={styles.page}>
        <section className={styles.card}>
          <h1 className={styles.title}>{t("title")}</h1>
          {isLoggedIn === false ? (
            <>
              <p className={styles.description}>{t("loginRequired")}</p>
              <Button
                onClick={() => useModalStore.getState().openModal(ModalTypes.logIn)}
              >
                {t("logIn")}
              </Button>
            </>
          ) : (
            <p className={styles.description}>{t("connecting")}</p>
          )}
        </section>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <section className={styles.card}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.title}>{t("title")}</h1>
            <p className={styles.meta}>
              {t("online", { count: online })} ·{" "}
              {status === "connected" ? t("connected") : t("connecting")}
            </p>
          </div>
        </header>

        {error ? <p className={styles.error}>{error}</p> : null}

        <div className={styles.list} ref={listRef}>
          {messages.length === 0 ? (
            <p className={styles.empty}>{t("empty")}</p>
          ) : (
            messages.map((message) => {
              const isMine = message.author.id === userInfo?.id;
              const authorLabel = message.author.name || message.author.email;

              return (
                <article
                  key={message.id}
                  className={isMine ? styles.messageMine : styles.message}
                >
                  <div className={styles.messageMeta}>
                    <span className={styles.author}>{authorLabel}</span>
                    <time dateTime={message.createdAt}>
                      {new Date(message.createdAt).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </time>
                  </div>
                  <p className={styles.text}>{message.text}</p>
                </article>
              );
            })
          )}
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <input
            className={styles.input}
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder={t("placeholder")}
            maxLength={2000}
            disabled={status !== "connected"}
            aria-label={t("placeholder")}
          />
          <Button type="submit" disabled={status !== "connected" || !text.trim()}>
            {t("send")}
          </Button>
        </form>
      </section>
    </div>
  );
}
