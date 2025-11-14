# Activity List — Node.js Solutions

This repository contains Node.js implementations for a collection of 50 programming exercises ("LlSTA DE TAREFAS 2 - Dev. Full Stack Jr. +praTi & Codifica"). Each exercise is implemented as a standalone JavaScript file named `task01.js` through `task50.js` and is intended to be run in a terminal.

**Project structure**

- `task01.js` ... `task50.js` — individual solutions for each exercise.
- `README.md` — this file with instructions.
- `package.json` — basic npm scripts (optional).

**Dependencies**

- Node.js (recommended v16 LTS or newer). The scripts use only built-in Node modules (primarily `readline`) so there are no external npm dependencies.

To check your Node.js version run:

```bash
node --version
```

**Quick start**

1. Open a terminal and change to the project directory:

```bash
cd atividade-opcional-maisprati
```

2. Run a single task (example runs `task01`):

```bash
node task01.js
```

Most task scripts are interactive and will prompt for input. Type the requested values and press Enter.

**Run a specific task by number**

You can run any exercise by its filename. Use the exact file name or run via npm script. Examples:

```bash
node task07.js       # run task 7
npm run task50       # runs task50 (defined in package.json)
```

**Non-interactive / demo modes**

Some scripts provide a DEMO mode to allow automatic execution without typing many inputs. To run a script in demo mode, set the environment variable `DEMO=1` before the node command. Example:

```bash
DEMO=1 node task20.js   # run task20 using demo data (shorter set)
DEMO=1 node task50.js   # run task50 demo (seeds hotels and makes a reservation)
```

If a script does not have a DEMO mode and requires many inputs, you can also pipe answers from a heredoc or file. Example:

```bash
printf "20\n10\n" | node task01.js
# This pipes two answers (20 and 10) into task01.
```

**Tips for interactive use**

- The scripts use `readline` and behave best when run directly in a terminal.
- To stop an interactive script, press `Ctrl+C`.
- Some scripts accept short inputs (like `p` or `l` for popular/luxo) — check the prompt message if you're unsure.

**npm scripts**

This project includes a minimal `package.json` with a couple of convenience scripts. After cloning/opening the project directory you can run:

```bash
npm start        # runs task01.js by default
npm run task50   # runs task50.js
npm run list     # lists task*.js filenames (Unix/macOS)
```

**How tasks map to requirements**

- Filenames `task01.js`–`task50.js` correspond to the numbered exercises in "LlSTA DE TAREFAS 2". Each file contains a short comment at the top describing the requirement it implements.
- Many tasks use demo data for convenience (matrices, vectors). If you want full interactive input for those tasks I can change them to request every element from the user; tell me which tasks to modify.

**Examples**

- Run the smoker-life calculator (task 1) and enter answers interactively:

```bash
node task01.js
# then type the number of cigarettes per day and the number of years
```

- Show the hotel reservation demo:

```bash
DEMO=1 node task50.js
```

**Running all tasks automatically (optional)**

If you want a quick automated validation that executes all tasks with sample inputs, I can add a `run-all.js` script or an npm script that pipes predefined answers into each task and summarizes results. Tell me if you want that and whether you prefer interactive or non-interactive runs.

**Contributing & License**

This repository is intended for learning and demonstration purposes. Feel free to modify the task files to adapt inputs or add improvements. If you'd like, I can:

- Add DEMO modes to more tasks for easier automated validation;
- Create a `run-all` harness to exercise every task and collect outputs;
- Package the project as a zip for distribution.

If you want any of the above, tell me which option and I'll implement it.