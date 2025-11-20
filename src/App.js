//This is my assignment 3
import React, { useState, useEffect } from "react";
import "./App.css";

const GAME_WIDTH = 400;
const GAME_HEIGHT = 400;
const PLAYER_SIZE = 30;
const OBSTACLE_WIDTH = 50;

function createInitialState() {
    return {
        playerX: 50,
        playerY: 150,
        velocityY: 0,
        obstacleX: GAME_WIDTH,
        gapTop: 100,
        gapHeight: 120,
        score: 0,
        passed: false,
        gameOver: false
    };
}

function App() {
    const [game, setGame] = useState(createInitialState);

    useEffect(() => {
        const gravity = 0.6;
        const obstacleSpeed = 3;

        const interval = setInterval(() => {
            setGame(prev => {
                if (prev.gameOver) return prev;

                let {
                    playerX,
                    playerY,
                    velocityY,
                    obstacleX,
                    gapTop,
                    gapHeight,
                    score,
                    passed,
                    gameOver
                } = prev;

                velocityY += gravity;
                playerY += velocityY;

                if (playerY < 0) {
                    playerY = 0;
                    velocityY = 0;
                }
                if (playerY > GAME_HEIGHT - PLAYER_SIZE) {
                    playerY = GAME_HEIGHT - PLAYER_SIZE;
                    velocityY = 0;
                }

                obstacleX -= obstacleSpeed;

                if (obstacleX + OBSTACLE_WIDTH < 0) {
                    obstacleX = GAME_WIDTH;
                    gapHeight = 120;
                    const maxTop = GAME_HEIGHT - gapHeight - 40;
                    const minTop = 20;
                    gapTop = Math.floor(Math.random() * (maxTop - minTop)) + minTop;
                    passed = false;
                }

                const playerLeft = playerX;
                const playerRight = playerX + PLAYER_SIZE;
                const playerTop = playerY;
                const playerBottom = playerY + PLAYER_SIZE;

                const obstacleLeft = obstacleX;
                const obstacleRight = obstacleX + OBSTACLE_WIDTH;
                const gapBottom = gapTop + gapHeight;

                const withinX = playerRight > obstacleLeft && playerLeft < obstacleRight;
                const hitTopPipe = withinX && playerTop < gapTop;
                const hitBottomPipe = withinX && playerBottom > gapBottom;

                if (hitTopPipe || hitBottomPipe) {
                    gameOver = true;
                }

                if (!passed && obstacleRight < playerLeft) {
                    score += 1;
                    passed = true;
                }

                return {
                    ...prev,
                    playerX,
                    playerY,
                    velocityY,
                    obstacleX,
                    gapTop,
                    gapHeight,
                    score,
                    passed,
                    gameOver
                };
            });
        }, 20);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        function handleKeyDown(event) {
            const key = event.key;

            setGame(prev => {
                let newState = {...prev };

                if (prev.gameOver) {
                    if (key === "r" || key === "R") {
                        return createInitialState();
                    }
                    return prev;
                }

                if (key === "ArrowUp" || key === " " || key === "Spacebar") {
                    newState.velocityY = -10;
                }

                const moveAmount = 10;
                if (key === "ArrowLeft") {
                    newState.playerX = prev.playerX - moveAmount;
                }
                if (key === "ArrowRight") {
                    newState.playerX = prev.playerX + moveAmount;
                }

                if (newState.playerX < 0) {
                    newState.playerX = 0;
                }
                if (newState.playerX > GAME_WIDTH - PLAYER_SIZE) {
                    newState.playerX = GAME_WIDTH - PLAYER_SIZE;
                }

                return newState;
            });
        }

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    const playerStyle = {
        left: game.playerX,
        top: game.playerY
    };

    const topObstacleStyle = {
        left: game.obstacleX,
        height: game.gapTop
    };

    const bottomObstacleStyle = {
        left: game.obstacleX,
        top: game.gapTop + game.gapHeight,
        height: GAME_HEIGHT - (game.gapTop + game.gapHeight)
    };

    return ( <
        div className = "game-wrapper" >
        <
        h2 > Assignment 3 React Jump Game < /h2> <
        p className = "score" > Score: { game.score } < /p>

        {
            game.gameOver && < p className = "game-over" > Game Over– press R to restart < /p>}

            <
            div
            className = "game-area"
            style = {
                    { width: GAME_WIDTH, height: GAME_HEIGHT }
                } >
                <
                div className = "player"
            style = { playerStyle } > < /div> <
            div className = "obstacle top"
            style = { topObstacleStyle } > < /div> <
            div className = "obstacle bottom"
            style = { bottomObstacleStyle } > < /div> < /
            div >

                <
                p className = "controls" > Controls: ↑/ Space = jump, ← → = move, R = restart</p >
                <
                /div>
        );
    }

    export default App;