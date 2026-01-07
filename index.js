const textInput = document.getElementById("textInput");
const charCount = document.getElementById("charCount");
const wordCount = document.getElementById("wordCount");
const remaining = document.getElementById("remaining");
const clearBtn = document.getElementById("clearBtn");

const MAX_LIMIT = 200;

textInput.addEventListener("input", () => {
    const text = textInput.value;

    // Character count
    const chars = text.length;
    charCount.textContent = `${chars} Characters`;

    // Word count
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    wordCount.textContent = `${words} Words`;

    // Remaining characters
    const left = MAX_LIMIT - chars;
    remaining.textContent = `${left} remaining`;

    if (left < 0) {
        remaining.classList.add("limit");
    } else {
        remaining.classList.remove("limit");
    }

    // Auto resize textarea
    textInput.style.height = "auto";
    textInput.style.height = textInput.scrollHeight + "px";
});

// Clear button
clearBtn.addEventListener("click", () => {
    textInput.value = "";
    textInput.style.height = "auto";
    charCount.textContent = "0 Characters";
    wordCount.textContent = "0 Words";
    remaining.textContent = "200 remaining";
    remaining.classList.remove("limit");
});
