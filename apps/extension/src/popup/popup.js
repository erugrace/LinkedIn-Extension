const previewButton = document.getElementById("preview-url");
const currentUrl = document.getElementById("current-url");

previewButton.addEventListener("click", async() =>{
    currentUrl.value = "Checking the current tab...";

    try{
        const [tab] = await chrome.tabs.query({
            active: true,
            currentWindow: true,
        });
        if (!tab?.url){
            currentUrl.value = "This tab's url isn't available";
            return;
        }

        currentUrl.value = tab.url;
        console.log(currentUrl.value)
    }catch (error){
        console.error("could not read the current tab URL:", error);
        currentUrl.value = "Could not read this tab's URL."
    }
});
