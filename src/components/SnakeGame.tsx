import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Point, Direction } from '../types';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Direction = 'UP';
const GAME_SPEED = 120;

export const SnakeGame: React.FC = () => {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood(generateFood(INITIAL_SNAKE));
    setIsGameOver(false);
    setScore(0);
    setIsPaused(false);
  };

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      if (
        newHead.x < 0 || newHead.x >= GRID_SIZE ||
        newHead.y < 0 || newHead.y >= GRID_SIZE ||
        prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)
      ) {
        setIsGameOver(true);
        setIsPaused(true);
        if (score > highScore) setHighScore(score);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 16);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, score, highScore, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': 
          if (isGameOver) resetGame();
          else setIsPaused(p => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction, isGameOver]);

  useEffect(() => {
    if (!isPaused && !isGameOver) {
      gameLoopRef.current = setInterval(moveSnake, GAME_SPEED);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [isPaused, isGameOver, moveSnake]);

  return (
    <div className="flex flex-col items-center gap-4 p-2 w-full max-w-[450px]">
      <div className="flex justify-between w-full px-2 border-b-2 border-cyan pb-2">
        <div className="flex flex-col items-start">
          <span className="text-lg text-magenta">BYTES_CONSUMED</span>
          <span className="text-3xl text-white">0x{score.toString(16).toUpperCase()}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-lg text-cyan">MAX_OVERFLOW</span>
          <span className="text-3xl text-white">0x{highScore.toString(16).toUpperCase()}</span>
        </div>
      </div>

      <div 
        className={`relative bg-black crt-border overflow-hidden ${isGameOver ? 'tear' : ''}`}
        style={{ 
          width: '100%', 
          aspectRatio: '1/1',
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`
        }}
      >
        {snake.map((segment, i) => (
          <div
            key={`${i}-${segment.x}-${segment.y}`}
            className={`absolute ${i === 0 ? 'bg-white z-20' : 'bg-cyan z-10'}`}
            style={{
              width: '100%',
              height: '100%',
              left: `${(segment.x / GRID_SIZE) * 100}%`,
              top: `${(segment.y / GRID_SIZE) * 100}%`,
              border: '1px solid black'
            }}
          />
        ))}

        <div
          className="absolute bg-magenta z-15 animate-pulse"
          style={{
            width: '100%',
            height: '100%',
            left: `${(food.x / GRID_SIZE) * 100}%`,
            top: `${(food.y / GRID_SIZE) * 100}%`,
            border: '1px solid white'
          }}
        />

        {(isGameOver || isPaused) && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/90">
            {isGameOver ? (
              <>
                <h2 className="text-5xl text-magenta mb-4 glitch" data-text="FATAL_EXCEPTION">FATAL_EXCEPTION</h2>
                <p className="text-white mb-8 text-2xl">DUMP: 0x{score.toString(16).toUpperCase()}</p>
                <button 
                  onClick={resetGame}
                  className="px-6 py-2 bg-magenta text-black text-2xl hover:bg-white hover:text-black transition-none border-2 border-magenta"
                >
                  [ REBOOT_SEQUENCE ]
                </button>
              </>
            ) : (
              <>
                <h2 className="text-5xl text-cyan mb-8 glitch" data-text="SYS_HALT">SYS_HALT</h2>
                <button 
                  onClick={() => setIsPaused(false)}
                  className="px-6 py-2 bg-cyan text-black text-2xl hover:bg-white hover:text-black transition-none border-2 border-cyan"
                >
                  [ EXEC_CONTINUE ]
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
