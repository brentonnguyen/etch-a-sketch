
const validateUserInput = () => {
    // Prompt user to input # of squares for new grid using prompt()
    const createGridBtn = document.querySelector('#create-grid');
    createGridBtn.addEventListener('click', () => {
        let userPrompt = prompt("Number of squares per side for the new grid: ");

        // if user exits prompt (which returns null), exit out of function early.
        if (userPrompt === null) {
            return;
        }

        // After passing check for null, reassign userPrompt and parseInt variable to convert string format to integer

        userPrompt = parseInt(userPrompt);
        
        // If user enters blank, send error message
        if (isNaN(userPrompt)) {
            alert("No value has been submitted. Please try again.");
            return;
        }

        else if (userPrompt > 100 || userPrompt < 1) {
            alert("Value you entered does not fall between 1 and 100. Please try again.")
            return;
        }

        createGrid(userPrompt);
    });
};

const createGrid = (userPrompt) => {

    // Select Etch-A-Sketch container using QuerySelector()
    const drawBoard = document.querySelector(".drawboard");
    // Clear out existing grid after user confirms alert prompt 
    drawBoard.innerHTML = "";

    // For-Loop logic to add # of squares onto Etch-a-Sketch Grid
    for (let i = 0; i < (userPrompt * userPrompt); i++) {

        // Set a square template
        let squareTemplate = document.createElement('div');
        // Create class for squareTemplate div to style in css
        squareTemplate.classList.add("square");
        drawBoard.appendChild(squareTemplate);

        squareTemplate.addEventListener("mouseover", () => {
            squareTemplate.style.backgroundColor = "silver";
        });
    }

    // Set the # of columns and rows dynamically using element.style
    drawBoard.style.gridTemplateColumns = (`repeat(${userPrompt}, 1fr)`);
    drawBoard.style.gridTemplateRows = (`repeat(${userPrompt}, 1fr)`);
};

// Load 16x16 grid by default
createGrid(16);
validateUserInput();

// Grid Generation Logic
