// декоративные снежинки на фоне страницы
import { useState } from 'react';

const FLAKE_COUNT = 20;

interface Flake {
  id: number;
  left: string;
  size: string;
  opacity: string;
  duration: string;
  delay: string;
}

function makeFlakes(): Flake[] {
  const list: Flake[] = [];
  for (let i = 0; i < FLAKE_COUNT; i++) {
    // Math.random задает разные места, размеры и скорость, чтобы снег не выглядел одинаково
    list.push({
      id: i,
      left: String(Math.random() * 100) + '%',
      size: String(10 + Math.random() * 14) + 'px',
      opacity: String(0.45 + Math.random() * 0.5),
      duration: String(8 + Math.random() * 10) + 's',
      // отрицательная задержка сразу ставит снежинку в середине пути, иначе сначала фон пустой
      delay: String(-(Math.random() * 10)) + 's',
    });
  }
  return list;
}

function prefersLessMotion(): boolean {
  // matchMedia проверяет, включил ли человек в системе меньше анимации
  if (typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function Snow() {
  // useState хранит список снежинок, чтобы случайные значения не менялись при каждой отрисовке
  const [flakes] = useState(makeFlakes);

  if (prefersLessMotion()) {
    return null;
  }

  return (
    <div className="sky" aria-hidden="true">
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className="snowflake"
          style={{
            left: flake.left,
            fontSize: flake.size,
            opacity: flake.opacity,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
}
