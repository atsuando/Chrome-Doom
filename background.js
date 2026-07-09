chrome.action.onClicked.addListener((tab) => {
    // ---- abrir jabela
    chrome.tabs.sendMessage(tab.id, {action: "toggle"}).catch(() => {
        console.log("Esta página bloqueia extensão.");
    });
});