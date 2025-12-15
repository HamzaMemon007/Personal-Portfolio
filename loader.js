window.onload = () => {
    const spinner = document.querySelector(".spinnerContainer");
    const mainBody = document.querySelector(".main-body");

    // Wait for 3 seconds (or however long you want the intro to last)
    setTimeout(() => {
        // 1. Trigger Fade Out
        spinner.classList.add("fade-out");

        // 2. Show Main Content immediately (it will be behind the fading loader)
        mainBody.style.display = "block";

        // 3. Remove Loader from DOM after fade completes (1s matches CSS transition)
        setTimeout(() => {
            spinner.style.display = "none";
        }, 1000);

    }, 3000);
};