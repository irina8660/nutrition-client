import styles from "./FlyingFruits.module.scss";

const FLIGHTS = [
  {
    src: "/tetris/fruit-orange-slice.png",
    left: "3%",
    top: "16%",
    size: 62,
    duration: "11s",
    delay: "0s",
    path: styles.pathA,
  },
  {
    src: "/tetris/fruit-kiwi-slice.png",
    left: "86%",
    top: "14%",
    size: 48,
    duration: "14s",
    delay: "-3s",
    path: styles.pathB,
  },
  {
    src: "/tetris/veg-tomato-slice.png",
    left: "10%",
    top: "62%",
    size: 52,
    duration: "13s",
    delay: "-6s",
    path: styles.pathC,
  },
  {
    src: "/tetris/fruit-lemon-slice.png",
    left: "78%",
    top: "58%",
    size: 58,
    duration: "16s",
    delay: "-2s",
    path: styles.pathD,
  },
  {
    src: "/tetris/veg-cucumber-slice.png",
    left: "42%",
    top: "6%",
    size: 44,
    duration: "12s",
    delay: "-8s",
    path: styles.pathB,
  },
  {
    src: "/tetris/veg-cabbage-slice.png",
    left: "90%",
    top: "38%",
    size: 50,
    duration: "15s",
    delay: "-5s",
    path: styles.pathA,
  },
  {
    src: "/tetris/veg-beet-slice.png",
    left: "18%",
    top: "36%",
    size: 40,
    duration: "10s",
    delay: "-4s",
    path: styles.pathD,
  },
  {
    src: "/tetris/fruit-orange-slice.png",
    left: "64%",
    top: "78%",
    size: 46,
    duration: "17s",
    delay: "-1s",
    path: styles.pathC,
  },
  {
    src: "/tetris/fruit-kiwi-slice.png",
    left: "30%",
    top: "80%",
    size: 42,
    duration: "12s",
    delay: "-7s",
    path: styles.pathA,
  },
  {
    src: "/tetris/fruit-lemon-slice.png",
    left: "52%",
    top: "24%",
    size: 36,
    duration: "9s",
    delay: "-2s",
    path: styles.pathD,
  },
  {
    src: "/tetris/veg-tomato-slice.png",
    left: "6%",
    top: "86%",
    size: 48,
    duration: "14s",
    delay: "-9s",
    path: styles.pathB,
  },
  {
    src: "/tetris/veg-cabbage-slice.png",
    left: "72%",
    top: "8%",
    size: 38,
    duration: "11s",
    delay: "-6s",
    path: styles.pathC,
  },
] as const;

export const FlyingFruits = () => {
  return (
    <div className={styles.layer} aria-hidden="true">
      {FLIGHTS.map((fruit, index) => (
        <span
          key={`${fruit.src}-${index}`}
          className={`${styles.fruit} ${fruit.path}`}
          style={{
            left: fruit.left,
            top: fruit.top,
            width: fruit.size,
            height: fruit.size,
            animationDuration: fruit.duration,
            animationDelay: fruit.delay,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={fruit.src} alt="" />
        </span>
      ))}
    </div>
  );
};
