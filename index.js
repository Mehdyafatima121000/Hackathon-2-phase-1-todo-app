const readline = require('readline');
const TaskService = require('./src/services/TaskService');
const TaskRepository = require('./src/repositories/TaskRepository');

// Create an interface for reading user input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Initialize the TaskService with the TaskRepository
const taskService = new TaskService(TaskRepository);

console.log('Welcome to the Task Manager!');
console.log('Available commands:');
console.log('1. add <title> [description] - Add a new task');
console.log('2. delete <id> - Delete a task by ID');
console.log('3. update <id> <field>=<value> - Update a task (e.g., update 1 title=NewTitle)');
console.log('4. view - View all tasks');
console.log('5. help - Show this help message');
console.log('6. quit - Exit the application');
console.log('');

// Set the prompt
rl.setPrompt('> ');

// Function to process user commands
function processCommand(input) {
  const args = input.trim().split(' ');
  const command = args[0].toLowerCase();

  switch(command) {
    case 'add':
      if (args.length >= 2) {
        const title = args[1];
        const description = args.slice(2).join(' ') || '';
        taskService.addTask(title, description);
      } else {
        console.log('Usage: add <title> [description]');
      }
      break;

    case 'delete':
      if (args.length === 2) {
        taskService.deleteTask(args[1]);
      } else {
        console.log('Usage: delete <id>');
      }
      break;

    case 'update':
      if (args.length >= 3) {
        const taskId = args[1];
        const updateParts = args[2].split('=');
        
        if (updateParts.length === 2) {
          const field = updateParts[0];
          const value = updateParts[1];

          const updates = {};
          updates[field] = value;

          taskService.updateTask(taskId, updates);
        } else {
          console.log('Usage: update <id> <field>=<value> (e.g., update 1 title=NewTitle)');
        }
      } else {
        console.log('Usage: update <id> <field>=<value> (e.g., update 1 title=NewTitle)');
      }
      break;

    case 'view':
      const tasks = taskService.viewTasks();
      if (tasks.length > 0) {
        console.log('\nCurrent Tasks:');
        tasks.forEach(task => {
          console.log(`ID: ${task.id} | Title: ${task.title} | Description: ${task.description} | Status: ${task.status}`);
        });
      }
      break;

    case 'help':
      console.log('\nAvailable commands:');
      console.log('1. add <title> [description] - Add a new task');
      console.log('2. delete <id> - Delete a task by ID');
      console.log('3. update <id> <field>=<value> - Update a task (e.g., update 1 title=NewTitle)');
      console.log('4. view - View all tasks');
      console.log('5. help - Show this help message');
      console.log('6. quit - Exit the application');
      console.log('');
      break;

    case 'quit':
    case 'exit':
    case 'q':
      rl.close();
      break;

    case '':
      // Empty command, do nothing
      break;

    default:
      console.log(`Unknown command: ${command}. Type 'help' for available commands.`);
  }
}

// Main loop to read user input
rl.on('line', (input) => {
  processCommand(input);

  // Prompt for next command - only write if not exiting
  if (!input.toLowerCase().match(/^(quit|exit|q)$/)) {
    rl.prompt(); // Use prompt() instead of write() to avoid duplicate prompts
  }
});

// Handle exit event
rl.on('close', () => {
  process.exit(0);
});

// Initial prompt
rl.prompt();