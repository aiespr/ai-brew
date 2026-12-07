// Quiz data for "What's your AI brew?".
// Text follows ASD-STE100 Simplified Technical English: short, active sentences.
// Each question maps to one chapter of the Basic guide (Software Edition).
// Points: 3 = best practice, 2 = good, 1 = weak, 0 = risky.

window.BREW_QUESTIONS = [
  {
    chapter: "01 Handing work to a coding agent",
    text: "A coding agent must add a feature to a repo that it has not seen before. What do you do first?",
    options: [
      { text: "Type \"add login\" and let the agent find everything.", points: 0 },
      { text: "Write the feature yourself. Then ask the agent to review it.", points: 1 },
      { text: "Give the goal, the important files, the test command and what \"done\" means.", points: 3 },
      { text: "Ask the agent to make a plan. Approve it without reading.", points: 1 }
    ],
    tip: "A short brief with the goal, the files, the checks and the \"done\" state saves many rounds."
  },
  {
    chapter: "02 Git with AI",
    text: "An agent is about to change 30 files. What do you do before you let it start?",
    options: [
      { text: "Nothing. You can undo the changes in the editor.", points: 0 },
      { text: "Tell the agent to be careful.", points: 0 },
      { text: "Copy the project folder to a backup folder.", points: 1 },
      { text: "Commit your work, or start a new branch, so you can go back.", points: 3 }
    ],
    tip: "A clean commit or a branch gives you a safe point. Then you can review each change with a diff."
  },
  {
    chapter: "03 Systematic debugging",
    text: "A test fails. The agent tries three fixes, and each fix fails. What do you do next?",
    options: [
      { text: "Stop. Reproduce the failure, collect the error and the input, and test one cause at a time.", points: 3 },
      { text: "Tell the agent to try harder.", points: 0 },
      { text: "Start a new chat with the same prompt.", points: 1 },
      { text: "Delete the test, because the code looks correct.", points: 0 }
    ],
    tip: "Evidence first. One clear cause at a time beats many fast guesses."
  },
  {
    chapter: "04 Learning something new with AI as a tutor",
    text: "You must learn a new framework this week. How do you use AI?",
    options: [
      { text: "Ask the AI to write all the code. Copy it into your project.", points: 0 },
      { text: "Ask for a summary and skip the practice.", points: 1 },
      { text: "Ask the AI to explain the main ideas and to quiz you. Write small parts yourself and ask for a review.", points: 3 },
      { text: "Read only the official docs. Do not use AI.", points: 1 }
    ],
    tip: "You learn when you do the work. Use the AI as a tutor that asks questions and checks your work."
  },
  {
    chapter: "05 Reading codebases, docs and papers",
    text: "The AI tells you to use a library function. You cannot find this function anywhere. What do you do?",
    options: [
      { text: "Use it. The AI is usually right.", points: 0 },
      { text: "Ask the AI: \"Are you sure?\"", points: 1 },
      { text: "Ask a different AI model.", points: 1 },
      { text: "Check the official docs and the source for your version. Give the real page to the AI.", points: 3 }
    ],
    tip: "AI can invent names. The docs and the source for your exact version are the truth."
  },
  {
    chapter: "06 Context engineering and harnesses",
    text: "After a long chat, the agent forgets your rules and repeats old mistakes. What is the best fix?",
    options: [
      { text: "Paste the full chat history into the next message.", points: 0 },
      { text: "Put the stable rules in a project instruction file. Start a new session with a short summary.", points: 3 },
      { text: "Repeat the rules in every message.", points: 1 },
      { text: "Change to a larger model.", points: 1 }
    ],
    tip: "Less context, but the right context. Keep rules in a file, and keep each session short and clean."
  },
  {
    chapter: "07 Agent loops",
    text: "You let an agent work alone to make the failing tests pass. What do you set before it starts?",
    options: [
      { text: "Nothing. Let it run all night.", points: 0 },
      { text: "A clear stop condition, a limit on tries, and a check that it must pass.", points: 3 },
      { text: "Approval for every single step.", points: 1 },
      { text: "Permission to delete tests if it gets stuck.", points: 0 }
    ],
    tip: "A good loop has a goal, a check and a limit. Then it cannot run forever or cheat the check."
  },
  {
    chapter: "08 Testing AI output (evals)",
    text: "You changed the prompt of your code-review bot. How do you know that the new prompt is better?",
    options: [
      { text: "Run both prompts on the same set of examples. Compare the results with clear criteria.", points: 3 },
      { text: "Try one example. It looks good.", points: 0 },
      { text: "Ask the AI which prompt is better.", points: 1 },
      { text: "Show two outputs to a teammate and ask for an opinion.", points: 2 }
    ],
    tip: "A fixed set of examples and clear criteria turn \"it feels better\" into a result."
  },
  {
    chapter: "09 Tools, skills, parallel agents, cost and security",
    text: "The agent wants to run a command that deletes a folder and calls an API with your key. What do you do?",
    options: [
      { text: "Allow all commands, to save time.", points: 0 },
      { text: "Paste the API key into the chat so the agent can work.", points: 0 },
      { text: "Read the command and check what it deletes. Keep the key in an environment variable. Allow only what the task needs.", points: 3 },
      { text: "Refuse all commands, always.", points: 1 }
    ],
    tip: "Read before you allow. Keep secrets out of the chat, and give the agent only the access it needs."
  },
  {
    chapter: "10 Team projects with agents",
    text: "Two teammates and their agents change the same module. How do you work together?",
    options: [
      { text: "Everyone pushes to the main branch. Fix the conflicts later.", points: 0 },
      { text: "One person does all the work.", points: 1 },
      { text: "The agents merge the pull requests of the other agents.", points: 0 },
      { text: "Each person works on a branch with small pull requests. An agent can review, but a person approves.", points: 3 }
    ],
    tip: "Small branches and a human approval keep the team fast and safe."
  }
];

// Brews by total points (maximum 30).
// The cup looks like the real drink: liquid colour, crema or milk foam on top
// (topH, in SVG units) and how full the cup is (fill, 0 to 1).
window.BREW_LEVELS = [
  {
    min: 0, name: "Decaf Drip", liquid: "#5A3420", top: "#7A4A2C", topH: 2, fill: 0.85,
    text: "You are at the start. You use AI for quick answers. A clear method will make each answer more useful."
  },
  {
    min: 10, name: "Cold Brew", liquid: "#3B2216", top: "#5A3826", topH: 2, fill: 0.8, ice: true,
    text: "You get good results, but slowly. You give the AI some context. Add checks, and your results will come faster."
  },
  {
    min: 17, name: "Cortado", liquid: "#9A6A45", top: "#EFE2D0", topH: 6, fill: 0.62,
    text: "You have a good balance. You give context and you check most output. Now make your workflow repeatable."
  },
  {
    min: 23, name: "Espresso Shot", liquid: "#2E1A10", top: "#C08548", topH: 6, fill: 0.42,
    text: "You work with agents in a strong, focused way. You set limits and you check the results. Close the small gaps."
  },
  {
    min: 28, name: "Double Ristretto", liquid: "#1E100A", top: "#A8693A", topH: 7, fill: 0.36,
    text: "You get the most from each shot. You plan, you check, and you stay in control. Share this method with your team."
  }
];
