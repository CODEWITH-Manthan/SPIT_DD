"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';

// Game constants
const GAME_WIDTH = 800;
const GAME_HEIGHT = 600;
const BIRD_SIZE = 30;
const GRAVITY = 0.5;
const JUMP_FORCE = -8;
const PIPE_WIDTH = 80;
const PIPE_GAP = 200;
const PIPE_SPEED = 4;
const PIPE_INTERVAL = 1500; // ms

const Bird = ({ birdPosition }: { birdPosition: number }) => (
    <div
        className="absolute bg-secondary rounded-full"
        style={{
            width: BIRD_SIZE,
            height: BIRD_SIZE,
            left: 50,
            top: birdPosition,
            transition: 'transform 0.1s linear',
        }}
    />
);

const Pipe = ({ x, topHeight }: { x: number; topHeight: number }) => (
    <>
        <div
            className="absolute bg-accent brutalist-border"
            style={{
                left: x,
                top: 0,
                width: PIPE_WIDTH,
                height: topHeight,
            }}
        />
        <div
            className="absolute bg-accent brutalist-border"
            style={{
                left: x,
                top: topHeight + PIPE_GAP,
                width: PIPE_WIDTH,
                height: GAME_HEIGHT - topHeight - PIPE_GAP,
            }}
        />
    </>
);

export function DinoGame() { // Kept name to avoid breaking import
    const [gameState, setGameState] = useState<'waiting' | 'playing' | 'gameOver'>('waiting');
    const [birdPosition, setBirdPosition] = useState(GAME_HEIGHT / 2 - BIRD_SIZE / 2);
    const [birdVelocity, setBirdVelocity] = useState(0);
    const [pipes, setPipes] = useState<{ x: number; topHeight: number; passed: boolean }[]>([]);
    const [score, setScore] = useState(0);
    const [highScore, setHighScore] = useState(0);

    const gameLoopRef = useRef<number>();
    const pipeTimerRef = useRef<NodeJS.Timeout>();

    const startGame = useCallback(() => {
        setGameState('playing');
        setBirdPosition(GAME_HEIGHT / 2 - BIRD_SIZE / 2);
        setBirdVelocity(0);
        setPipes([]);
        setScore(0);
        if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
        if (pipeTimerRef.current) clearInterval(pipeTimerRef.current);
        gameLoopRef.current = requestAnimationFrame(gameLoop);
        pipeTimerRef.current = setInterval(addPipe, PIPE_INTERVAL);
    }, []);

    const gameOver = useCallback(() => {
        setGameState('gameOver');
        if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
        if (pipeTimerRef.current) clearInterval(pipeTimerRef.current);
        if (score > highScore) {
            setHighScore(score);
        }
    }, [score, highScore]);
    
    const addPipe = () => {
        const topHeight = Math.random() * (GAME_HEIGHT - PIPE_GAP - 100) + 50;
        setPipes(prev => [...prev, { x: GAME_WIDTH, topHeight, passed: false }]);
    };
    
    const gameLoop = useCallback(() => {
        // Update bird position
        let newVelocity = 0;
        setBirdVelocity(v => {
            newVelocity = v + GRAVITY;
            return newVelocity;
        });

        setBirdPosition(p => {
            const newPos = p + newVelocity;
            // Ground and ceiling collision
            if (newPos > GAME_HEIGHT - BIRD_SIZE || newPos < 0) {
                gameOver();
                return p;
            }
            return newPos;
        });

        // Update pipe positions and score
        let pipesOnScreen : { x: number; topHeight: number; passed: boolean }[] = [];
        let scoreUpdated = false;
        setPipes(prevPipes => {
             pipesOnScreen = prevPipes
                .map(pipe => ({ ...pipe, x: pipe.x - PIPE_SPEED }))
                .filter(pipe => pipe.x > -PIPE_WIDTH);

            // Collision detection and score update
            const birdRect = { x: 50, y: birdPosition, width: BIRD_SIZE, height: BIRD_SIZE };
            for (const pipe of pipesOnScreen) {
                const topPipeRect = { x: pipe.x, y: 0, width: PIPE_WIDTH, height: pipe.topHeight };
                const bottomPipeRect = { x: pipe.x, y: pipe.topHeight + PIPE_GAP, width: PIPE_WIDTH, height: GAME_HEIGHT - pipe.topHeight - PIPE_GAP };

                if (
                    (birdRect.x < topPipeRect.x + topPipeRect.width &&
                     birdRect.x + birdRect.width > topPipeRect.x &&
                     birdRect.y < topPipeRect.y + topPipeRect.height &&
                     birdRect.height + birdRect.y > topPipeRect.y) ||
                    (birdRect.x < bottomPipeRect.x + bottomPipeRect.width &&
                     birdRect.x + birdRect.width > bottomPipeRect.x &&
                     birdRect.y < bottomPipeRect.y + bottomPipeRect.height &&
                     birdRect.height + birdRect.y > bottomPipeRect.y)
                ) {
                    gameOver();
                }

                if (!pipe.passed && pipe.x + PIPE_WIDTH < 50) {
                    setScore(s => s + 1);
                    scoreUpdated = true;
                    pipe.passed = true;
                }
            }

            return pipesOnScreen;
        });

        gameLoopRef.current = requestAnimationFrame(gameLoop);
    }, [birdPosition, gameOver]);


    const handleUserAction = useCallback(() => {
        if (gameState === 'playing') {
            setBirdVelocity(JUMP_FORCE);
        } else if (gameState !== 'playing') {
            startGame();
        }
    }, [gameState, startGame]);

    useEffect(() => {
        const handleKeyPress = (e: KeyboardEvent) => {
            if (e.code === 'Space') {
                e.preventDefault();
                handleUserAction();
            }
        };

        const handleMouseClick = (e: MouseEvent) => {
             if ((e.target as HTMLElement).closest('.brutalist-border')) {
                 e.preventDefault();
                 handleUserAction();
            }
        }

        window.addEventListener('keydown', handleKeyPress);
        document.addEventListener('click', handleMouseClick);

        return () => {
            window.removeEventListener('keydown', handleKeyPress);
            document.removeEventListener('click', handleMouseClick);
            if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
            if (pipeTimerRef.current) clearInterval(pipeTimerRef.current);
        };
    }, [handleUserAction]);

    return (
        <div tabIndex={-1} className="w-full h-[600px] brutalist-border bg-background relative overflow-hidden font-pixel p-4 flex flex-col justify-between focus:outline-none">
            <div className="flex justify-between text-4xl z-10 text-white" style={{textShadow: '2px 2px 0 #000'}}>
                <span>SCORE: {score}</span>
                <span>HIGH SCORE: {highScore}</span>
            </div>
            
            <div className="w-full h-full relative" style={{background: 'linear-gradient(to bottom, #87CEEB, #E0F6FF)'}}>
                {gameState === 'playing' || gameState === 'gameOver' ? (
                    <>
                        <Bird birdPosition={birdPosition} />
                        {pipes.map((pipe, i) => (
                            <Pipe key={i} {...pipe} />
                        ))}
                    </>
                ) : null}

                {gameState !== 'playing' && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-10">
                        {gameState === 'waiting' && (
                            <>
                                <p className="text-4xl font-bold text-white" style={{textShadow: '2px 2px 0 #000'}}>FLAPPY_EXPERIMENT</p>
                                <p className="mt-4 text-2xl text-white" style={{textShadow: '1px 1px 0 #000'}}>USE [SPACE] OR [CLICK] TO JUMP</p>
                                <p className="mt-8 text-lg animate-pulse text-white" style={{textShadow: '1px 1px 0 #000'}}>BEGIN EVALUATION</p>
                            </>
                        )}
                        {gameState === 'gameOver' && (
                            <>
                                <p className="text-6xl text-destructive font-extrabold" style={{textShadow: '3px 3px 0 #000'}}>GAME OVER</p>
                                <p className="mt-4 text-2xl text-white" style={{textShadow: '1px 1px 0 #000'}}>SCORE: {score}</p>
                                <p className="mt-4 text-xl animate-pulse text-white" style={{textShadow: '1px 1px 0 #000'}}>[SPACE] OR [CLICK] TO RESTART</p>
                            </>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
