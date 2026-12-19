"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowIcon,
  DropIcon,
  PauseIcon,
} from "@/components/icons/TetrisControlIcons";
import {
  COLS,
  PIECE_COLOR,
  PIECE_SRC,
  ROWS,
  cellsOf,
  clearLines,
  collides,
  createEmptyBoard,
  dropIntervalMs,
  ghostPiece,
  hardDrop,
  mergePiece,
  randomPieceType,
  scoreForClear,
  spawnPiece,
  tryMove,
  tryRotate,
  type ActivePiece,
  type Board,
  type PieceType,
} from "./tetris";
import styles from "./ProduceTetris.module.scss";

const BEST_SCORE_KEY = "nutrition-tetris-best";

type Status = "ready" | "playing" | "paused" | "over";

type GameState = {
  board: Board;
  active: ActivePiece | null;
  next: PieceType;
  score: number;
  lines: number;
  level: number;
  status: Status;
};

const createReadyState = (): GameState => ({
  board: createEmptyBoard(),
  active: null,
  next: "T",
  score: 0,
  lines: 0,
  level: 1,
  status: "ready",
});

const readBestScore = () => {
  if (typeof window === "undefined") return 0;
  const raw = window.localStorage.getItem(BEST_SCORE_KEY);
  const value = raw ? Number(raw) : 0;
  return Number.isFinite(value) ? value : 0;
};

export const ProduceTetris = () => {
  const [game, setGame] = useState<GameState>(createReadyState);
  const [best, setBest] = useState(0);
  const gameRef = useRef(game);
  const dropTimer = useRef(0);
  const boardRef = useRef<HTMLDivElement>(null);
  const holdDelay = useRef(0);
  const holdTimer = useRef(0);
  const held = useRef(false);

  gameRef.current = game;

  const stopHold = useCallback(() => {
    window.clearTimeout(holdDelay.current);
    window.clearInterval(holdTimer.current);
  }, []);

  const startHold = useCallback(
    (action: () => void) => {
      stopHold();
      held.current = false;
      holdDelay.current = window.setTimeout(() => {
        held.current = true;
        action();
        holdTimer.current = window.setInterval(action, 55);
      }, 180);
    },
    [stopHold],
  );

  const tapMove = useCallback((action: () => void) => {
    if (held.current) {
      held.current = false;
      return;
    }
    action();
  }, []);

  useEffect(() => stopHold, [stopHold]);

  useEffect(() => {
    setBest(readBestScore());
  }, []);

  const commit = useCallback((next: GameState) => {
    gameRef.current = next;
    setGame(next);
  }, []);

  const finishGame = useCallback(
    (state: GameState) => {
      const bestScore = Math.max(readBestScore(), state.score);
      window.localStorage.setItem(BEST_SCORE_KEY, String(bestScore));
      setBest(bestScore);
      commit({ ...state, active: null, status: "over" });
    },
    [commit],
  );

  const lockPiece = useCallback(
    (state: GameState, piece: ActivePiece) => {
      const merged = mergePiece(state.board, piece);
      const { board, cleared } = clearLines(merged);
      const lines = state.lines + cleared;
      const level = Math.floor(lines / 10) + 1;
      const score = state.score + scoreForClear(cleared, state.level);
      const upcoming = spawnPiece(state.next);
      const nextType = randomPieceType();

      if (collides(board, upcoming)) {
        finishGame({
          ...state,
          board,
          score,
          lines,
          level,
          next: nextType,
        });
        return;
      }

      commit({
        board,
        active: upcoming,
        next: nextType,
        score,
        lines,
        level,
        status: "playing",
      });
    },
    [commit, finishGame],
  );

  const startGame = useCallback(() => {
    const first = randomPieceType();
    const next = randomPieceType();
    commit({
      board: createEmptyBoard(),
      active: spawnPiece(first),
      next,
      score: 0,
      lines: 0,
      level: 1,
      status: "playing",
    });
    boardRef.current?.focus();
  }, [commit]);

  const move = useCallback(
    (dx: number, dy: number) => {
      const state = gameRef.current;
      if (state.status !== "playing" || !state.active) return false;
      const moved = tryMove(state.board, state.active, dx, dy);
      if (moved) {
        commit({ ...state, active: moved });
        return true;
      }
      if (dy > 0) lockPiece(state, state.active);
      return false;
    },
    [commit, lockPiece],
  );

  const rotate = useCallback(() => {
    const state = gameRef.current;
    if (state.status !== "playing" || !state.active) return;
    const rotated = tryRotate(state.board, state.active);
    if (rotated) commit({ ...state, active: rotated });
  }, [commit]);

  const drop = useCallback(() => {
    const state = gameRef.current;
    if (state.status !== "playing" || !state.active) return;
    const { piece, dropped } = hardDrop(state.board, state.active);
    lockPiece({ ...state, score: state.score + dropped * 2 }, piece);
  }, [lockPiece]);

  const togglePause = useCallback(() => {
    const state = gameRef.current;
    if (state.status === "playing") {
      commit({ ...state, status: "paused" });
      return;
    }
    if (state.status === "paused") {
      commit({ ...state, status: "playing" });
      boardRef.current?.focus();
    }
  }, [commit]);

  useEffect(() => {
    if (game.status !== "playing") {
      window.clearInterval(dropTimer.current);
      return;
    }

    dropTimer.current = window.setInterval(() => {
      move(0, 1);
    }, dropIntervalMs(game.level));

    return () => window.clearInterval(dropTimer.current);
  }, [game.level, game.status, move]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (document.body.classList.contains("modal-open")) return;

      const state = gameRef.current;
      if (event.key === "p" || event.key === "P" || event.key === "Escape") {
        if (state.status === "playing" || state.status === "paused") {
          event.preventDefault();
          togglePause();
        }
        return;
      }

      if (state.status !== "playing") {
        if (
          (event.key === "Enter" || event.key === " ") &&
          (state.status === "ready" || state.status === "over")
        ) {
          event.preventDefault();
          startGame();
        }
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        move(-1, 0);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        move(1, 0);
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        move(0, 1);
      } else if (event.key === "ArrowUp" || event.key === "x" || event.key === "X") {
        event.preventDefault();
        rotate();
      } else if (event.key === " ") {
        event.preventDefault();
        drop();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drop, move, rotate, startGame, togglePause]);

  const ghost =
    game.active && game.status === "playing"
      ? ghostPiece(game.board, game.active)
      : null;

  const cells = game.board.map((row) => [...row]);
  const ghostCells = new Set<string>();

  if (ghost) {
    for (const { x, y } of cellsOf(ghost)) {
      if (y >= 0) ghostCells.add(`${x}:${y}`);
    }
  }

  if (game.active) {
    for (const { x, y } of cellsOf(game.active)) {
      if (y >= 0 && y < ROWS && x >= 0 && x < COLS) {
        cells[y][x] = game.active.type;
      }
    }
  }

  return (
    <section className={styles.stage} aria-label="Тетріс з продуктів">
      <div className={styles.layout}>
        <aside className={styles.side}>
          <h1 className={styles.title}>Тетріс</h1>
          <dl className={styles.stats}>
            <div>
              <dt>Рахунок</dt>
              <dd>{game.score}</dd>
            </div>
            <div>
              <dt>Рекорд</dt>
              <dd>{best}</dd>
            </div>
            <div>
              <dt>Лінії</dt>
              <dd>{game.lines}</dd>
            </div>
            <div>
              <dt>Рівень</dt>
              <dd>{game.level}</dd>
            </div>
          </dl>
          <div className={styles.next}>
            <p>Далі</p>
            <Preview type={game.next} />
          </div>
          <button
            type="button"
            className={styles.mobilePause}
            onClick={togglePause}
            aria-label="Пауза"
          >
            <PauseIcon />
          </button>
          <div className={styles.help} aria-hidden="true">
            <div className={styles.keys}>
              <span className={`${styles.key} ${styles.keyUp}`}>
                <ArrowIcon direction="up" />
              </span>
              <span className={`${styles.key} ${styles.keyLeft}`}>
                <ArrowIcon direction="left" />
              </span>
              <span className={`${styles.key} ${styles.keyDown}`}>
                <ArrowIcon direction="down" />
              </span>
              <span className={`${styles.key} ${styles.keyRight}`}>
                <ArrowIcon direction="right" />
              </span>
            </div>
            <div className={styles.extraKeys}>
              <span className={`${styles.key} ${styles.keyWide}`}>
                <DropIcon />
              </span>
              <span className={styles.key}>
                <PauseIcon />
              </span>
            </div>
          </div>
        </aside>

        <div
          ref={boardRef}
          className={styles.board}
          tabIndex={0}
          role="application"
          aria-label="Ігрове поле"
        >
          {cells.map((row, y) =>
            row.map((cell, x) => {
              const isGhost =
                !cell && ghostCells.has(`${x}:${y}`) && Boolean(ghost);
              const type = cell ?? (isGhost ? ghost?.type : null);
              return (
                <div
                  key={`${x}:${y}`}
                  className={styles.cell}
                  data-filled={cell ? "true" : "false"}
                  style={
                    type
                      ? {
                          background: isGhost
                            ? `color-mix(in srgb, ${PIECE_COLOR[type]} 5%, transparent)`
                            : `color-mix(in srgb, ${PIECE_COLOR[type]} 22%, transparent)`,
                        }
                      : undefined
                  }
                >
                  {type ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={PIECE_SRC[type]}
                      alt=""
                      className={isGhost ? styles.ghost : styles.tile}
                    />
                  ) : null}
                </div>
              );
            }),
          )}

          <div className={styles.nextOverlay}>
            <Preview type={game.next} />
          </div>

          {game.status !== "playing" ? (
            <div className={styles.overlay}>
              <p>
                {game.status === "ready"
                  ? "Збери лінії з овочів і фруктів"
                  : game.status === "paused"
                    ? "Пауза"
                    : "Гру завершено"}
              </p>
              {game.status === "paused" ? (
                <button type="button" onClick={togglePause}>
                  Продовжити
                </button>
              ) : (
                <button type="button" onClick={startGame}>
                  {game.status === "over" ? "Ще раз" : "Грати"}
                </button>
              )}
            </div>
          ) : null}
        </div>
      </div>

      <div className={styles.pad}>
        <div className={styles.padLeft}>
          <button
            type="button"
            aria-label="Вліво"
            onClick={() => tapMove(() => move(-1, 0))}
            onPointerDown={(event) => {
              event.currentTarget.setPointerCapture(event.pointerId);
              startHold(() => move(-1, 0));
            }}
            onPointerUp={stopHold}
            onPointerCancel={stopHold}
          >
            <ArrowIcon direction="left" />
          </button>
          <button
            type="button"
            aria-label="Вниз"
            onClick={() => tapMove(() => move(0, 1))}
            onPointerDown={(event) => {
              event.currentTarget.setPointerCapture(event.pointerId);
              startHold(() => move(0, 1));
            }}
            onPointerUp={stopHold}
            onPointerCancel={stopHold}
          >
            <ArrowIcon direction="down" />
          </button>
        </div>
        <div className={styles.padRight}>
          <button type="button" onClick={rotate} aria-label="Повернути">
            <ArrowIcon direction="up" />
          </button>
          <button
            type="button"
            aria-label="Вправо"
            onClick={() => tapMove(() => move(1, 0))}
            onPointerDown={(event) => {
              event.currentTarget.setPointerCapture(event.pointerId);
              startHold(() => move(1, 0));
            }}
            onPointerUp={stopHold}
            onPointerCancel={stopHold}
          >
            <ArrowIcon direction="right" />
          </button>
        </div>
      </div>
    </section>
  );
};

const Preview = ({ type }: { type: PieceType }) => {
  const filled = new Set(
    cellsOf({ type, rotation: 0, x: 0, y: 0 }).map(({ x, y }) => `${x}:${y}`),
  );

  return (
    <div className={styles.preview} aria-hidden="true">
      {Array.from({ length: 16 }, (_, index) => {
        const x = index % 4;
        const y = Math.floor(index / 4);
        const on = filled.has(`${x}:${y}`);
        return (
          <span
            key={index}
            className={styles.previewCell}
            style={
              on
                ? {
                    background: `color-mix(in srgb, ${PIECE_COLOR[type]} 22%, transparent)`,
                  }
                : undefined
            }
          >
            {on ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={PIECE_SRC[type]} alt="" />
            ) : null}
          </span>
        );
      })}
    </div>
  );
};
