"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import cn from "classnames";
import { CloseIcon } from "@/components/icons/CloseIcon";
import {
  ToastErrorIcon,
  ToastInfoIcon,
  ToastSuccessIcon,
} from "@/components/icons/ToastIcons";
import {
  NotificationTypes,
  useNotificationStore,
  type Notification as NotificationItem,
} from "@/store/notificationStore";
import styles from "./Notification.module.scss";

const EXIT_DURATION_MS = 220;

type NotificationCardProps = {
  notification: NotificationItem;
  onRemove: (id: string) => void;
};

const TypeIcon = ({ type }: { type: NotificationTypes }) => {
  switch (type) {
    case NotificationTypes.error:
      return <ToastErrorIcon className={styles.typeIcon} />;
    case NotificationTypes.success:
      return <ToastSuccessIcon className={styles.typeIcon} />;
    default:
      return <ToastInfoIcon className={styles.typeIcon} />;
  }
};

const NotificationCard = ({
  notification,
  onRemove,
}: NotificationCardProps) => {
  const { id, message, type, icon, durationMs = 5000 } = notification;
  const [exiting, setExiting] = useState(false);

  const handleClose = () => {
    if (exiting) return;
    setExiting(true);
    window.setTimeout(() => onRemove(id), EXIT_DURATION_MS);
  };

  useEffect(() => {
    const showMs = Math.max(0, durationMs - EXIT_DURATION_MS);
    let exitTimer: number | undefined;
    const showTimer = window.setTimeout(() => {
      setExiting(true);
      exitTimer = window.setTimeout(() => onRemove(id), EXIT_DURATION_MS);
    }, showMs);

    return () => {
      window.clearTimeout(showTimer);
      if (exitTimer !== undefined) window.clearTimeout(exitTimer);
    };
  }, [durationMs, id, onRemove]);

  return (
    <div
      className={cn(
        styles.item,
        styles[`item--${type}`],
        exiting ? styles.itemExiting : styles.itemEntering,
      )}
      style={{ ["--toast-duration" as string]: `${durationMs}ms` }}
      role={type === NotificationTypes.error ? "alert" : "status"}
      aria-live={type === NotificationTypes.error ? "assertive" : "polite"}
    >
      <div className={styles.inner}>
        <span className={styles.iconSlot}>
          {icon ? (
            <Image
              src={icon}
              alt=""
              width={20}
              height={20}
              className={styles.icon}
            />
          ) : (
            <TypeIcon type={type} />
          )}
        </span>
        <p className={styles.message}>{message}</p>
        <button
          type="button"
          className={styles.close}
          onClick={handleClose}
          aria-label="Close notification"
        >
          <CloseIcon className={styles.closeIcon} />
        </button>
      </div>
      <div className={styles.progress} />
    </div>
  );
};

export const Notifications = () => {
  const notifications = useNotificationStore((s) => s.notifications);
  const removeNotification = useNotificationStore((s) => s.removeNotification);

  if (!notifications.length) return null;

  return (
    <div className={styles.wrapper}>
      {notifications.map((notification) => (
        <NotificationCard
          key={notification.id}
          notification={notification}
          onRemove={removeNotification}
        />
      ))}
    </div>
  );
};
