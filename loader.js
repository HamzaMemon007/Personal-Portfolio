window.onload = () => {
    const spinner = document.querySelector(".spinnerContainer");
    const mainBody = document.querySelector(".main-body");
    const welcomeText = document.querySelector(".welcome-text");
    const subText = document.querySelector(".sub-text");

    // Texts to type
    const nameText = "Hamza Memon";
    const subTextContent = "Welcome to my Portfolio";

    // Clear initially
    if (welcomeText) welcomeText.innerHTML = '<span id="typing-name"></span><span class="cursor"></span>';
    if (subText) subText.innerHTML = ''; // Start empty

    const typingName = document.getElementById("typing-name");

    // Helper function for typing
    function typeText(element, text, speed, callback) {
        let i = 0;
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            } else {
                if (callback) callback();
            }
        }
        type();
    }

    // Sequence: Type Name -> Move Cursor -> Type Subtext -> Finish
    setTimeout(() => {
        if (typingName) {
            typeText(typingName, nameText, 100, () => {
                // Name done. styled span needs to be handled if we want "Memon" colored, 
                // but for typing effect plain text is safer first. 
                // Let's remove cursor from name and add to subtext
                welcomeText.querySelector(".cursor").style.display = "none";
                subText.innerHTML = '<span id="typing-sub"></span><span class="cursor"></span>';
                const typingSub = document.getElementById("typing-sub");

                typeText(typingSub, subTextContent, 50, () => {
                    // Subtext done. Wait then fade out.
                    setTimeout(finishLoader, 1000);
                });
            });
        }
    }, 500);

    function finishLoader() {
        spinner.classList.add("fade-out");
        mainBody.style.display = "block";

        setTimeout(() => {
            spinner.style.display = "none";
        }, 1000);
    }
};