"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useSystem } from '@/hooks/use-system';

// Game constants
const GRAVITY = 0.5;
const JUMP_FORCE = -12;
const DINO_WIDTH = 30;
const DINO_HEIGHT = 50;
const DINO_DUCK_HEIGHT = 25;
const DINO_BOTTOM = 50;
const GAME_WIDTH = 800;
const OBSTACLE_MIN_GAP = 200;
const OBSTACLE_MAX_GAP = 500;
const GAME_SPEED_START = 6;
const GAME_SPEED_ACCELERATE = 0.0005;

const Dino = ({ dinoState, dinoY }: { dinoState: string; dinoY: number }) => {
    const isDucking = dinoState === 'ducking';
    return (
        <div
            className="absolute bg-foreground"
            style={{
                width: DINO_WIDTH,
                height: isDucking ? DINO_DUCK_HEIGHT : DINO_HEIGHT,
                left: 50,
                bottom: dinoY,
                transition: 'height 0.1s ease-out',
            }}
        />
    );
};

const Obstacle = ({ x, width, height, isBird }: { x: number; width: number; height: number; isBird?: boolean }) => (
    <div
        className="absolute bg-destructive"
        style={{
            width,
            height,
            left: x,
            bottom: isBird ? DINO_BOTTOM + 25 : DINO_BOTTOM,
        }}
    />
);


export function DinoGame() {
    const { decreaseTrust, triggerCritique, triggerMemeBot } = useSystem();
    const [gameState, setGameState] = useState<'waiting' | 'playing' | 'gameOver'>('waiting');
    const [dinoY, setDinoY] = useState(DINO_BOTTOM);
    const [dinoVelocityY, setDinoVelocityY] = useState(0);
    const [dinoState, setDinoState] = useState('running');
    const [obstacles, setObstacles] = useState<{ x: number; width: number; height: number; isBird?: boolean }[]>([]);
    const [score, setScore] = useState(0);
    const [highScore, setHighScore] = useState(0);
    const [gameSpeed, setGameSpeed] = useState(GAME_SPEED_START);

    const gameLoopRef = useRef<number>();
    const lastTimeRef = useRef<number | null>(null);

    const gameContainerRef = useRef<HTMLDivElement>(null);

    const startGame = useCallback(() => {
        setGameState('playing');
        setDinoY(DINO_BOTTOM);
        setDinoVelocityY(0);
        setDinoState('running');
        setObstacles([]);
        setScore(0);
        setGameSpeed(GAME_SPEED_START);
        lastTimeRef.current = null;
        triggerCritique('game interaction', 'initiated new game session', 'Experiment 04');
        if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
        gameLoopRef.current = requestAnimationFrame(gameLoop);
    }, [triggerCritique]);

    const gameLoop = useCallback((time: number) => {
        if (lastTimeRef.current == null) {
            lastTimeRef.current = time;
            gameLoopRef.current = requestAnimationFrame(gameLoop);
            return;
        }

        const deltaTime = time - lastTimeRef.current;
        lastTimeRef.current = time;

        // Update Dino
        let newVelocityY = dinoVelocityY;
        let newDinoY = dinoY;
        if (dinoState === 'jumping' || newDinoY > DINO_BOTTOM) {
            newVelocityY += GRAVITY * (deltaTime / 16);
            newDinoY -= newVelocityY * (deltaTime / 16);
        }

        if (newDinoY <= DINO_BOTTOM) {
            newDinoY = DINO_BOTTOM;
            newVelocityY = 0;
            if (dinoState === 'jumping') {
                setDinoState('running');
            }
        }
        
        setDinoY(newDinoY);
        setDinoVelocityY(newVelocityY);

        // Update Speed & Score
        setGameSpeed(prev => prev + GAME_SPEED_ACCELERATE * deltaTime);
        setScore(prev => prev + deltaTime * 0.01);

        // Update Obstacles
        let newObstacles = obstacles
            .map(obs => ({ ...obs, x: obs.x - gameSpeed * (deltaTime / 16) }))
            .filter(obs => obs.x > -obs.width);

        const lastObstacle = newObstacles[newObstacles.length - 1];
        if (!lastObstacle || (GAME_WIDTH - lastObstacle.x) > (OBSTACLE_MIN_GAP + Math.random() * (OBSTACLE_MAX_GAP - OBSTACLE_MIN_GAP))) {
            const isBird = score > 300 && Math.random() < 0.2;
            newObstacles.push({
                x: GAME_WIDTH,
                width: isBird ? 35 : 15 + Math.random() * 20,
                height: isBird ? 20 : 20 + Math.random() * 30,
                isBird: isBird
            });
        }
        setObstacles(newObstacles);

        // Collision Detection
        const dinoRect = {
            x: 50,
            y: newDinoY,
            width: DINO_WIDTH,
            height: dinoState === 'ducking' ? DINO_DUCK_HEIGHT : DINO_HEIGHT,
        };

        for (const obs of newObstacles) {
            const obsRect = {
                x: obs.x,
                y: obs.isBird ? DINO_BOTTOM + 25 : DINO_BOTTOM,
                width: obs.width,
                height: obs.height,
            };

            if (
                dinoRect.x < obsRect.x + obsRect.width &&
                dinoRect.x + dinoRect.width > obsRect.x &&
                dinoRect.y < obsRect.y + obsRect.height &&
                dinoRect.height + dinoRect.y > obsRect.y
            ) {
                setGameState('gameOver');
                if (score > highScore) {
                    setHighScore(score);
                }
                decreaseTrust(5, 'failed dinosaur game experiment');
                triggerCritique('game interaction', `crashed with a score of ${Math.floor(score)}`);
                if (score > 1000) triggerMemeBot('epic gamer moment');
                if(gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
                return;
            }
        }

        gameLoopRef.current = requestAnimationFrame(gameLoop);

    }, [dinoY, dinoVelocityY, obstacles, score, highScore, gameSpeed, dinoState, decreaseTrust, triggerCritique, triggerMemeBot]);

    const handleKeyDown = useCallback((e: KeyboardEvent) => {
        if (e.target !== document.body) return;
        e.preventDefault();

        if (gameState === 'playing') {
            if (e.code === 'ArrowDown' && dinoState === 'running') {
                setDinoVelocityY(JUMP_FORCE);
                setDinoState('jumping');
                triggerCritique('input', 'used inverted jump control');
            } else if (e.code === 'ArrowUp' && dinoState !== 'jumping') {
                setDinoState('ducking');
                triggerCritique('input', 'used inverted duck control');
            }
        } else if (e.code === 'ArrowDown') {
             startGame();
        }
    }, [gameState, dinoState, startGame, triggerCritique]);

    const handleKeyUp = useCallback((e: KeyboardEvent) => {
        if (e.target !== document.body) return;
        if (gameState === 'playing' && e.code === 'ArrowUp' && dinoState === 'ducking') {
            setDinoState('running');
        }
    }, [gameState, dinoState]);

    useEffect(() => {
        document.body.focus();
        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);
        
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
            if (gameLoopRef.current) {
                cancelAnimationFrame(gameLoopRef.current);
            }
        };
    }, [handleKeyDown, handleKeyUp]);

    useEffect(() => {
        const storedHighScore = localStorage.getItem('dinoHighScore_v2');
        if (storedHighScore) {
            setHighScore(parseFloat(storedHighScore));
        }
    }, []);

    useEffect(() => {
        if (highScore > 0) {
            localStorage.setItem('dinoHighScore_v2', highScore.toString());
        }
    }, [highScore]);
    
    return (
        <div ref={gameContainerRef} tabIndex={-1} className="w-full h-[400px] brutalist-border bg-background relative overflow-hidden font-pixel p-4 flex flex-col justify-between focus:outline-none">
            <div className="flex justify-between text-2xl z-10">
                <span>HI {Math.floor(highScore).toString().padStart(5, '0')}</span>
                <span>{Math.floor(score).toString().padStart(5, '0')}</span>
            </div>
            
            <div className="w-full h-full relative">
                {gameState === 'playing' || gameState === 'gameOver' ? (
                    <>
                        <Dino dinoState={dinoState} dinoY={dinoY} />
                        {obstacles.map((obs, i) => (
                            <Obstacle key={i} {...obs} />
                        ))}
                    </>
                ) : null}

                <div className="absolute left-0 w-full h-px bg-foreground" style={{bottom: DINO_BOTTOM-1}}/>

                {gameState !== 'playing' && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-10">
                        {gameState === 'waiting' && (
                            <>
                                <p className="text-2xl">EXPERIMENT_04: REVERSED_REFLEX_TEST</p>
                                <p className="mt-4">USE [ARROW_DOWN] TO JUMP</p>
                                <p>USE [ARROW_UP] TO DUCK</p>
                                <p className="mt-8 text-lg animate-pulse">PRESS [ARROW_DOWN] TO BEGIN</p>
                            </>
                        )}
                        {gameState === 'gameOver' && (
                            <>
                                <p className="text-4xl text-destructive">EVALUATION FAILED</p>
                                <p className="mt-4">PRESS [ARROW_DOWN] TO RE-CALIBRATE</p>
                            </>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
