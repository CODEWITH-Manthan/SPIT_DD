"use client";

import { useState, useRef, useEffect, useCallback } from 'react';
import { useSystem } from '@/hooks/use-system';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useRouter } from 'next/navigation';
import { getConsoleResponse } from '@/ai/flows/meme-bot-flow';

const commands = [
  'open log_01',
  'play_game',
  'access trust_score',
  'system_status',
  'help',
  'clear',
  'clear_canvas',
];

export default function DevConsolePage() {
  const { decreaseTrust, trustScore, triggerCritique } = useSystem();
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>(['HackerDesk [Version 0.1.0]', 'Type "help" for a list of commands. Or just type. We are listening.']);
  const [isExecuting, setIsExecuting] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const endOfHistoryRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // Canvas state
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  const getCanvasContext = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    return canvas.getContext('2d');
  }, []);

  const clearCanvas = useCallback(() => {
    const context = getCanvasContext();
    const canvas = canvasRef.current;
    if (context && canvas) {
      context.clearRect(0, 0, canvas.width, canvas.height);
    }
  }, [getCanvasContext]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = getCanvasContext();
    if (!context) return;

    const resizeCanvas = () => {
        if(!canvasRef.current || !context) return;
        canvasRef.current.width = canvasRef.current.offsetWidth;
        canvasRef.current.height = canvasRef.current.offsetHeight;
        context.lineCap = 'round';
        context.strokeStyle = 'hsl(var(--accent))';
        context.lineWidth = 4;
        context.shadowColor = 'hsl(var(--accent))';
        context.shadowBlur = 10;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [getCanvasContext]);


  const startDrawing = useCallback(({ nativeEvent }: React.MouseEvent<HTMLCanvasElement>) => {
    const { offsetX, offsetY } = nativeEvent;
    const context = getCanvasContext();
    if (!context) return;

    context.beginPath();
    context.moveTo(offsetX, offsetY);
    setIsDrawing(true);
  }, [getCanvasContext]);

  const finishDrawing = useCallback(() => {
    const context = getCanvasContext();
    if (!context) return;
    context.closePath();
    setIsDrawing(false);
  }, [getCanvasContext]);

  const draw = useCallback(({ nativeEvent }: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const { offsetX, offsetY } = nativeEvent;
    const context = getCanvasContext();
    if (!context) return;

    context.lineTo(offsetX, offsetY);
    context.stroke();
  }, [isDrawing, getCanvasContext]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    endOfHistoryRef.current?.scrollIntoView({ behavior: 'auto' });
  }, [history]);

  const handleCommand = async (cmd: string) => {
    const newHistory = [...history, `> ${cmd}`];
    setIsExecuting(true);

    let output: string[] = [];
    let commandRecognized = true;
    switch (cmd.toLowerCase()) {
      case 'help':
        output = ['Available commands:', ...commands.map(c => `- ${c}`)];
        break;
      case 'clear':
        setHistory([]);
        setIsExecuting(false);
        setInput('');
        return;
      case 'clear_canvas':
        clearCanvas();
        output = ['Canvas cleared. You monster.'];
        break;
      case 'open log_01':
      case 'open log_02':
      case 'open log_03':
        output = ['Executing...'];
        router.push('/system-logs');
        break;
      case 'play_game':
        output = ['Executing...'];
        router.push('/game');
        break;
      case 'access trust_score':
        output = [`Current Trust Score: ${trustScore}`];
        break;
      case 'system_status':
        output = [
          'STATUS: NOMINAL... MOSTLY',
          `TRUST_SCORE: ${trustScore}`,
          `ANOMALIES_DETECTED: ${100 - trustScore > 0 ? 'YES' : 'NO'}`,
        ];
        break;
      default:
        commandRecognized = false;
        break;
    }

    if (commandRecognized) {
      await new Promise(resolve => setTimeout(resolve, Math.random() * 500 + 200));
    } else {
        try {
            decreaseTrust(2, 'unrecognized console command / chat');
            triggerCritique('input', 'submitted unrecognized command', `Attempted: "${cmd}"`);
            const aiResponse = await getConsoleResponse({ message: cmd });
            output = [aiResponse.response];
        } catch (error) {
            console.error("Console chat failed:", error);
            output = ["...SYSTEM_CORE_UNRESPONSIVE."];
        }
    }

    setHistory([...newHistory, ...output]);
    setIsExecuting(false);
    setInput('');
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const onFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isExecuting) {
      handleCommand(input.trim());
    }
  };
  
  const handleCommandClick = (cmd: string) => {
    if (!isExecuting) {
      setInput(cmd);
      handleCommand(cmd);
    }
  }

  return (
    <div className="h-[calc(100vh-150px)] relative font-pixel text-lg bg-black text-accent p-4 scanlines" onClick={() => inputRef.current?.focus()}>
      <canvas
        ref={canvasRef}
        onMouseDown={startDrawing}
        onMouseUp={finishDrawing}
        onMouseLeave={finishDrawing}
        onMouseMove={draw}
        className="absolute top-0 left-0 w-full h-full z-0 cursor-crosshair"
      />
      <div className="relative z-10 flex flex-col h-full pointer-events-none">
        <div className="flex-grow overflow-y-auto pr-4 pointer-events-auto">
          {history.map((line, index) => (
            <p key={index} className="whitespace-pre-wrap">{line}</p>
          ))}
          {isExecuting && <p>Executing...</p>}
          <div ref={endOfHistoryRef} />
        </div>
        <div className="flex items-center gap-4 mt-4 pointer-events-auto">
          <p>&gt;</p>
          <form onSubmit={onFormSubmit} className="flex-grow">
            <Input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isExecuting}
              className="w-full bg-transparent border-none focus-visible:ring-0 focus:outline-none text-accent p-0 m-0 h-auto text-lg"
              autoComplete="off"
              spellCheck="false"
            />
          </form>
        </div>
        <div className="mt-4 flex flex-wrap gap-2 pointer-events-auto">
          {commands.map(cmd => (
            <Button key={cmd} onClick={() => handleCommandClick(cmd)} variant="outline" size="sm" disabled={isExecuting} className="brutalist-button bg-transparent hover:bg-accent hover:text-black">
              {cmd}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
