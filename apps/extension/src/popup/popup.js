import {normalizeLinkedInProfileUrl} from "../features/contacts/normalize-profile-url.js";

const previewButton = document.getElementById("preview-url");
const currentUrl = document.getElementById("current-url");
const profileUrlInput = document.getElementById("profile-url");
const contactForm = document.getElementById("contact-form")
const intentionInput = document.getElementById("intention")
const saveButton = document.getElementById("save-contact")
const contactStatus = document.getElementById("contact-status")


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
        profileUrlInput.value = tab.url
    }catch (error){
        console.error("could not read the current tab URL:", error);
        currentUrl.value = "Could not read this tab's URL."
    }
});

saveButton.addEventListener("click", () =>{
    contactStatus.textContent= "";

    if (!contactForm.reportValidity()){
        return;
    }

    if (!intentionInput.value.trim()){
        contactStatus.textContent = "Enter why you want to connect."
        intentionInput.focus();
        return;
    }

    const result= normalizeLinkedInProfileUrl(profileUrlInput.value);

    if(!result.ok){
        contactStatus.textContent = result.message;
        profileUrlInput.focus();
        return;
    }

    profileUrlInput.value = result.normalizedUrl;
    contactStatus.textContent = "The details look valid. The contact has not been saved yet.";

});









































