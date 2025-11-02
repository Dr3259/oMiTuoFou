'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import * as Tone from 'tone';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const durations = [
  { value: 5, label: '5分钟' },
  { value: 10, label: '10分钟' },
  { value: 15, label: '15分钟' },
  { value: 20, label: '20分钟' },
  { value: 30, label: '30分钟' },
];

const sounds = [
  { value: 'none', label: '静音' },
  { value: 'white', label: '白噪音' },
  { value: 'pink', label: '轻柔溪流' },
];

export function MeditationTimer() {
  const [duration, setDuration] = useState(300); // 5 minutes in seconds
  const [timeLeft, setTimeLeft] = useState(duration);
  const [isActive, setIsActive] = useState(false);
  const [soundType, setSoundType] = useState('none');
  const { toast } = useToast();

  const timerId = useRef<NodeJS.Timeout | null>(null);
  const audioPlayer = useRef<Tone.Noise | Tone.Player | null>(null);
  const filterRef = useRef<Tone.AutoFilter | null>(null);

  const playEndBell = useCallback(() => {
    // A simple synthesized bell sound
    const synth = new Tone.MetalSynth({
      frequency: 250,
      envelope: { attack: 0.001, decay: 0.4, release: 0.2 },
      harmonicity: 5.1,
      modulationIndex: 32,
      resonance: 4000,
      octaves: 1.5,
    }).toDestination();
    synth.triggerAttackRelease('C4', '8n', Tone.now());
  }, []);

  const stopAmbientSound = useCallback(() => {
    if (audioPlayer.current) {
      audioPlayer.current.stop();
      audioPlayer.current.dispose();
      audioPlayer.current = null;
    }
    if (filterRef.current) {
      filterRef.current.dispose();
      filterRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      // Cleanup on component unmount
      if (timerId.current) clearInterval(timerId.current);
      stopAmbientSound();
    };
  }, [stopAmbientSound]);

  useEffect(() => {
    stopAmbientSound();
    if (isActive && soundType !== 'none') {
      const noise = new Tone.Noise(soundType as 'white' | 'pink').start();
      noise.volume.value = -20; // Set volume on the noise source
      const filter = new Tone.AutoFilter('4n').toDestination().start();
      noise.connect(filter);
      
      audioPlayer.current = noise;
      filterRef.current = filter;
    }
  }, [isActive, soundType, stopAmbientSound]);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerId.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      playEndBell();
      setIsActive(false);
      setTimeLeft(duration);
    }

    return () => {
      if (timerId.current) {
        clearInterval(timerId.current);
      }
    };
  }, [isActive, timeLeft, duration, playEndBell]);

  const toggleTimer = async () => {
    if (Tone.context.state !== 'running') {
      await Tone.start();
    }
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(duration);
  };

  const handleDurationChange = (value: string) => {
    const newDuration = parseInt(value, 10) * 60;
    setDuration(newDuration);
    if (!isActive) {
      setTimeLeft(newDuration);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = (duration - timeLeft) / duration;

  return (
    <Card className="mx-auto w-full max-w-md">
      <CardContent className="flex flex-col items-center justify-center space-y-8 p-8">
        <div className="relative h-48 w-48">
          <svg className="h-full w-full" viewBox="0 0 100 100">
            <circle
              className="text-secondary"
              strokeWidth="7"
              stroke="currentColor"
              fill="transparent"
              r="45"
              cx="50"
              cy="50"
            />
            <circle
              className="text-primary"
              strokeWidth="7"
              stroke="currentColor"
              fill="transparent"
              r="45"
              cx="50"
              cy="50"
              style={{
                strokeDasharray: 2 * Math.PI * 45,
                strokeDashoffset: (2 * Math.PI * 45) * (1 - progress),
                transform: 'rotate(-90deg)',
                transformOrigin: '50% 50%',
                transition: 'stroke-dashoffset 1s linear',
              }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-mono text-4xl">{formatTime(timeLeft)}</span>
          </div>
        </div>

        <div className="flex w-full space-x-4">
          <Select onValueChange={handleDurationChange} defaultValue="5">
            <SelectTrigger aria-label="选择时长">
              <SelectValue placeholder="时长" />
            </SelectTrigger>
            <SelectContent>
              {durations.map((d) => (
                <SelectItem key={d.value} value={d.value.toString()}>
                  {d.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select onValueChange={setSoundType} defaultValue="none">
            <SelectTrigger aria-label="选择环境音">
              <SelectValue placeholder="声音" />
            </SelectTrigger>
            <SelectContent>
              {sounds.map((s) => (
                <SelectItem key={s.value} value={s.value}>
                  {s.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center space-x-4">
          <Button
            variant="outline"
            size="icon"
            className="h-16 w-16 rounded-full"
            onClick={resetTimer}
            aria-label="重置计时器"
          >
            <RotateCcw className="h-6 w-6" />
          </Button>
          <Button
            size="icon"
            className="h-20 w-20 rounded-full"
            onClick={toggleTimer}
            aria-label={isActive ? '暂停计时器' : '开始计时器'}
          >
            {isActive ? (
              <Pause className="h-8 w-8" />
            ) : (
              <Play className="h-8 w-8" />
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
