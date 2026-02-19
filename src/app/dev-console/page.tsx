"use client";

import { useState, useRef, useEffect } from 'react';
import { useSystem } from '@/hooks/use-system';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useRouter } from 'next/navigation';
import { getConsoleResponse } from '@/ai/flows/meme-bot-flow';

const commands = [
  'open log_01',
  '404',
  'access trust_score',
  'system_status',
  'help',
  'clear',
];

export default function DevConsolePage() {
  const { changeStability, systemStability, triggerCritique } = useSystem();
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>(['HackerDesk [Version 0.1.0]', 'Type "help" for a list of commands. Or just type. We are listening.']);
  const [isExecuting, setIsExecuting] = useState(false);
  const [commandToRetry, setCommandToRetry] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const endOfHistoryRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    endOfHistoryRef.current?.scrollIntoView({ behavior: 'auto' });
  }, [history]);

  const handleCommand = async (cmd: string) => {
    const newHistory = [...history, `> ${cmd}`];
    setIsExecuting(true);

    if (commandToRetry) {
      if (cmd !== commandToRetry) {
        setCommandToRetry(null);
        setHistory([...newHistory, "SEQUENCE_ABORTED."]);
        setIsExecuting(false);
        setInput('');
        return;
      }
      setCommandToRetry(null); // Correct command entered, proceed.
    } else {
      // Randomly require re-typing
      if (Math.random() < 0.25 && cmd.toLowerCase() !== 'clear') {
        setCommandToRetry(cmd);
        setHistory([...newHistory, "TRANSMISSION_ERROR. PLEASE_RE-ENTER_COMMAND."]);
        setIsExecuting(false);
        setInput('');
        return;
      }
    }

    let output: string[] = [];
    let commandRecognized = true;
    switch (cmd.toLowerCase()) {
      case 'help':
        output = ['Help is for the weak.'];
        break;
      case 'clear':
        setHistory([]);
        setIsExecuting(false);
        setInput('');
        return;
      case 'open log_01':
      case 'open log_02':
      case 'open log_03':
        output = ['Executing...'];
        router.push('/system-logs');
        break;
      case '404':
        output = ['INITIATING ANOMALY...'];
        router.push('/this-is-not-a-real-page');
        break;
      case 'access trust_score':
        output = [`Current System Stability: ${systemStability}`];
        break;
      case 'system_status':
        output = [
          'STATUS: NOMINAL... MOSTLY',
          `SYSTEM_STABILITY: ${systemStability}`,
          `ANOMALIES_DETECTED: ${100 - systemStability > 0 ? 'YES' : 'NO'}`,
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
            changeStability(-2, 'unrecognized console command / chat');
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
    <div className="h-[calc(100vh-150px)] font-pixel text-lg p-4" onClick={() => inputRef.current?.focus()}>
      <div className="flex flex-col h-full">
        <div className="flex-grow overflow-y-auto pr-4">
          {history.map((line, index) => (
            <p key={index} className="whitespace-pre-wrap">{line}</p>
          ))}
          {isExecuting && <p>Executing...</p>}
          <div ref={endOfHistoryRef} />
        </div>
        <div className="flex items-center gap-4 mt-4">
          <p className="irregular-blink">&gt;</p>
          <form onSubmit={onFormSubmit} className="flex-grow">
            <Input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isExecuting}
              className="w-full bg-transparent border-none focus-visible:ring-0 focus:outline-none text-foreground p-0 m-0 h-auto text-lg"
              autoComplete="off"
              spellCheck="false"
            />
          </form>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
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
