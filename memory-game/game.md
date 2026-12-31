# Memory Game

The memory game is a classic card game where all of the cards are laid face down and two cards are flipped face up over each turn. The objective of the game is to turn over pairs of matching cards.

## How to Play

1. Shuffle the deck of cards and lay them face down in a grid.
2. On each turn, flip over two cards.
3. If the cards match, remove them from the grid or leave them face up.
4. If the cards do not match, flip them back face down.
5. Continue until all pairs are found.

## Tips

- Try to remember the positions of the cards that have been revealed.
- Pay attention to your opponent's moves to gain an advantage.
- Start by flipping cards from different areas of the grid to maximize your chances of finding matches.
- Practice regularly to improve your memory and pattern recognition skills.

## Technical Implementation

- Install Node.js from the official website.
- Initialize a new Node.js project using `npm init`.
- Install necessary packages such as `readline-sync` for user input.
- Create a JavaScript file (e.g., `memory-game.js`) to implement the game logic.
- Implement the game loop, card shuffling, and matching logic in the JavaScript file.
- Run the game using `node memory-game.js` and follow the prompts to play.

## Card Information

Yaml files containing card information are used to define the properties of each card, such as its name, image, and any other relevant attributes. These files are loaded by the game to dynamically create the deck of cards.

User can select which set of cards to use by choosing the corresponding YAML file.
The YAML files should follow a consistent structure to ensure that the game can correctly interpret the card properties.

## First set of cards

The first yaml file card set consists of cards on the subject: confusion matrix.