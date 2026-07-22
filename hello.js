// Greeting helper
function greetUser(name = "Developer") {
    const timestamp = new Date().toLocaleTimeString();
    console.log(`[${timestamp}] Hello, ${name}! Welcome to Mastering Git.`);
}

greetUser("Amiud3soul");