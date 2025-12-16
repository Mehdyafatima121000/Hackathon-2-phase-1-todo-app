import subprocess
import sys
import os

def run_node_project():
    """
    Runs the Node.js task manager project and displays the output.
    """
    print("Running the Task Manager project...")
    print("="*50)
    
    try:
        # Check if Node.js is available
        result = subprocess.run(['node', '--version'], 
                                capture_output=True, 
                                text=True, 
                                timeout=10)
        if result.returncode != 0:
            print("Error: Node.js is not installed or not in PATH")
            return
        print(f"Node.js version: {result.stdout.strip()}")
        
        # Check if npm is available
        result = subprocess.run(['npm', '--version'], 
                                capture_output=True, 
                                text=True, 
                                timeout=10)
        if result.returncode != 0:
            print("Error: npm is not installed or not in PATH")
            return
        print(f"npm version: {result.stdout.strip()}")
        
        print("\nProject structure:")
        print("-" * 20)
        for root, dirs, files in os.walk('.'):
            level = root.replace('.', '').count(os.sep)
            indent = ' ' * 2 * level
            print(f"{indent}{os.path.basename(root)}/")
            subindent = ' ' * 2 * (level + 1)
            for file in files:
                if not file.startswith('.') and file.endswith(('.js', '.json', '.md')):
                    print(f"{subindent}{file}")
        
        print("\n" + "="*50)
        print("Running tests...")
        print("-" * 20)
        
        # Run the tests
        result = subprocess.run(['npm', 'test'], 
                                capture_output=True, 
                                text=True, 
                                timeout=30)
        
        print("STDOUT:")
        print(result.stdout)
        if result.stderr:
            print("STDERR:")
            print(result.stderr)
        
        print(f"Tests exit code: {result.returncode}")
        
        print("\n" + "="*50)
        print("Project Commands:")
        print("-" * 20)
        print("To run the interactive task manager:")
        print("  node index.js")
        print("\nTo run tests:")
        print("  npm test")
        
        print("\n" + "="*50)
        print("Features implemented:")
        print("- Task model with id, title, description, and status")
        print("- Add tasks with console confirmation")
        print("- Delete tasks by ID with confirmation")
        print("- Update task properties")
        print("- View all tasks")
        print("- In-memory storage using Map")
        print("- Interactive command-line interface")
        
    except subprocess.TimeoutExpired:
        print("Error: Command timed out")
    except FileNotFoundError as e:
        print(f"Error: {e}. Make sure Node.js and npm are installed and in PATH.")
    except Exception as e:
        print(f"An error occurred: {e}")

if __name__ == "__main__":
    run_node_project()