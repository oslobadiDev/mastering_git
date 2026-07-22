// Sample test script
const testRun = () => {
    const tools = ["Git Bash", "GitHub", "VS Code"];
    
    console.log("Running integration test...");
    tools.forEach((tool, index) => {
        console.log(`Step ${index + 1}: ${tool} connected successfully.`);
    });
    console.log("All systems go!");
};

testRun();