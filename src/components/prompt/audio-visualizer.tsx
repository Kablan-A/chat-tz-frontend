import { useEffect, useRef } from 'react';

import { cn } from '@/lib/utils';

interface AudioVisualizerProps {
  analyserNode: AnalyserNode | null;
  className?: string;
}

const BAR_COUNT = 32;
const BAR_GAP = 2;
const MIN_BAR_HEIGHT = 4;
const MAX_BYTE_VALUE = 255;

export function PromptAudioVisualizer({ analyserNode, className }: AudioVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    if (!analyserNode) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    const draw = () => {
      const bufferLength = analyserNode.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);
      analyserNode.getByteFrequencyData(dataArray);

      const { width, height } = canvas;
      const barWidth = (width - BAR_GAP * (BAR_COUNT - 1)) / BAR_COUNT;
      const step = Math.floor(bufferLength / BAR_COUNT);

      ctx.clearRect(0, 0, width, height);

      const primaryColor = getComputedStyle(document.documentElement)
        .getPropertyValue('--primary')
        .trim();

      for (let i = 0; i < BAR_COUNT; i += 1) {
        const value = dataArray[i * step];
        const normalizedValue = value / MAX_BYTE_VALUE;
        const barHeight = Math.max(
          normalizedValue * (height - MIN_BAR_HEIGHT) + MIN_BAR_HEIGHT,
          MIN_BAR_HEIGHT,
        );

        const x = i * (barWidth + BAR_GAP);
        const y = (height - barHeight) / 2;

        ctx.fillStyle = primaryColor || '#ffffff';
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, barHeight, 2);
        ctx.fill();
      }

      animationFrameRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [analyserNode]);

  return (
    <canvas className={cn('h-10 w-full', className)} height={40} ref={canvasRef} width={200} />
  );
}
