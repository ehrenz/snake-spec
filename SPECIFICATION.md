# Snake Game Specification

## 1. Project Overview
This project is a browser-based Snake game implemented with plain HTML, CSS, and JavaScript. The player controls a snake on a 30×30 grid, eats food to grow and increase score, and loses if the snake collides with itself.

## 2. Objectives
- Provide a simple, playable Snake game in the browser.
- Support keyboard-controlled movement.
- Track score and increase gameplay speed as the player scores points.
- Include basic controls for starting and pausing the game.

## 3. Technology Stack
- **HTML**: game layout and control buttons.
- **CSS**: board layout, visual styling, and game appearance.
- **JavaScript**: game logic, rendering, movement, collision handling, and UI updates.

## 4. Game Board
- The board is a square grid of **30 × 30 cells**.
- Each cell is rendered as a DOM element.
- The board uses a grid layout with a visible border and small spacing between cells.

## 5. Core Gameplay Rules
### 5.1 Snake Initialization
- The snake starts with a length of 3 segments.
- Initial position:
  - Head: (2, 0)
  - Body: (1, 0)
  - Tail: (0, 0)
- Initial movement direction is to the right.

### 5.2 Movement
- The snake moves automatically at a fixed interval.
- The player can change direction using the arrow keys.
- Direct reversal into the opposite direction is prevented.
- The snake wraps around the board edges:
  - Moving past the left edge places it on the right edge.
  - Moving past the right edge places it on the left edge.
  - Moving past the top edge places it on the bottom edge.
  - Moving past the bottom edge places it on the top edge.

### 5.3 Food
- Food appears at a random cell on the board.
- When the snake head reaches the food location:
  - The score increases by 1.
  - A new food item is generated.
  - The snake does not remove its tail, so it grows by 1 segment.
  - The movement speed increases by reducing the interval delay, down to a minimum of 10 ms.

### 5.4 Collision and Game Over
- If the snake head moves into any part of its body, the game ends.
- On game over:
  - The game loop stops.
  - The running state is cleared.
  - An alert is displayed with the message "Game Over".

## 6. Controls
### 6.1 Buttons
- **Start**: initializes a new game and begins the game loop.
- **Pause**: pauses the game loop or resumes it if paused.

### 6.2 Keyboard Input
- **Arrow Up**: move upward.
- **Arrow Down**: move downward.
- **Arrow Left**: move left.
- **Arrow Right**: move right.

## 7. UI Requirements
- Display the game board centered on the page.
- Display the control buttons below the board.
- Display the current score next to the buttons.
- Use distinct colors for:
  - background
  - board
  - snake
  - food
  - buttons

## 8. Rendering Behavior
- The board is cleared and redrawn on each game tick.
- Snake segments are rendered by applying a CSS class to occupied cells.
- Food is rendered by applying a CSS class to the food cell.

## 9. Game State
The game maintains the following state values:
- `snake`: ordered list of snake segments.
- `direction`: current movement direction.
- `nextDirection`: queued direction from input.
- `food`: current food position.
- `score`: number of food items eaten.
- `speed`: delay between game ticks.
- `gameInterval`: timer handle for the game loop.
- `isRunning`: flag indicating whether the game is active.

## 10. Non-Functional Requirements
- Must run in a modern web browser without build tools.
- Must use only client-side code.
- Must remain responsive to keyboard input during gameplay.
- Must keep the codebase lightweight and easy to understand.

## 11. Known Constraints
- Food may theoretically spawn on the snake if not explicitly filtered.
- Game state is reset when Start is pressed again.
- Pause state is controlled only through the interval timer and running flag.

## 12. Acceptance Criteria
The project is considered complete when:
- The board renders correctly.
- The Start button begins a new playable game.
- Arrow keys move the snake.
- Food can be collected and increases the score.
- Snake growth and speed increase work correctly.
- Self-collision ends the game.
- Pause and resume operate as expected.
