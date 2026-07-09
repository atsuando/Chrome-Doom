let doomContainer = null;
let bossOverlay = null;

const skullBtn = document.createElement('div');
skullBtn.innerHTML = '💀';
skullBtn.style.position = 'fixed';
skullBtn.style.bottom = '0px';
skullBtn.style.right = '0px';
skullBtn.style.width = '20px';
skullBtn.style.height = '20px';
skullBtn.style.backgroundColor = '#000';
skullBtn.style.border = '2px solid #444';
skullBtn.style.borderRadius = '10%';
skullBtn.style.fontSize = '10px';
skullBtn.style.display = 'flex';
skullBtn.style.justifyContent = 'center';
skullBtn.style.alignItems = 'center';
skullBtn.style.cursor = 'pointer';
skullBtn.style.zIndex = '2147483647';
skullBtn.style.boxShadow = '0 5px 15px rgba(0,0,0,0.8)';
skullBtn.style.userSelect = 'none';
skullBtn.style.transition = 'border-color 0.2s';

// mouse over
skullBtn.onmouseenter = () => { skullBtn.style.borderColor = '#8B0000'; };
skullBtn.onmouseleave = () => { skullBtn.style.borderColor = '#444'; };

// on off
skullBtn.addEventListener('click', toggleJanelaDoom);
document.body.appendChild(skullBtn);

function toggleJanelaDoom() {
    if (doomContainer) {
        doomContainer.style.display = doomContainer.style.display === "none" ? "flex" : "none";
    } else {
        criarJanelaDoom();
    }
}

//---- trigger bosskey X
window.addEventListener("message", (event) => {
    if (event.data && event.data.action === "toggleBossKey") {
        toggleBossOverlay();
    }
});

function toggleBossOverlay() {
    if (!bossOverlay) return;
    if (bossOverlay.style.display === 'none') {
        bossOverlay.style.display = 'block';
        bossOverlay.focus();
    } else {
        bossOverlay.style.display = 'none';
        // ------ retorna pro jogo
        const iframe = doomContainer.querySelector('iframe');
        if(iframe) iframe.focus();
    }
}

// --- keys do jogo
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "toggle") {
        toggleJanelaDoom();
    }
});

function criarJanelaDoom() {
    doomContainer = document.createElement('div');
    doomContainer.style.position = 'fixed';
    doomContainer.style.top = '50px';
    doomContainer.style.right = '50px';
    doomContainer.style.width = '640px';
    doomContainer.style.height = '430px';
    doomContainer.style.backgroundColor = '#111';
    doomContainer.style.border = '2px solid #444';
    doomContainer.style.borderRadius = '8px';
    doomContainer.style.boxShadow = '0 10px 40px rgba(0,0,0,0.8)';
    doomContainer.style.zIndex = '2147483647'; 
    doomContainer.style.overflow = 'hidden';
    doomContainer.style.display = 'flex';
    doomContainer.style.flexDirection = 'column';

    const header = document.createElement('div');
    header.style.height = '30px';
    header.style.backgroundColor = '#000000'; 
    header.style.cursor = 'grab';
    header.style.display = 'flex';
    header.style.alignItems = 'center';
    header.style.justifyContent = 'space-between';
    header.style.padding = '0 10px';
    header.style.color = '#fff';
    header.style.fontFamily = 'monospace';
    header.style.fontSize = '14px';
    header.style.fontWeight = 'bold';
    header.style.userSelect = 'none';
    header.innerHTML = '<span>DOOM (Z = release mouse | X = boss key)</span>';

    const closeBtn = document.createElement('span');
    closeBtn.innerHTML = '✖';
    closeBtn.style.cursor = 'pointer';
    closeBtn.onclick = () => { doomContainer.style.display = 'none'; };
    header.appendChild(closeBtn);

    const iframe = document.createElement('iframe');
    iframe.src = chrome.runtime.getURL('index.html');
    iframe.style.width = '100%';
    iframe.style.height = '400px';
    iframe.style.border = 'none';

    // bosskey
    bossOverlay = document.createElement('img');
    bossOverlay.src = chrome.runtime.getURL('popup.png');
    bossOverlay.style.position = 'absolute';
    bossOverlay.style.top = '0';
    bossOverlay.style.left = '0';
    bossOverlay.style.width = '100%';
    bossOverlay.style.height = '100%';
    bossOverlay.style.zIndex = '9999';
    bossOverlay.style.display = 'none';
    bossOverlay.tabIndex = 0; 
    bossOverlay.style.outline = 'none';
    bossOverlay.style.backgroundColor = '#ffffff';
    
    bossOverlay.addEventListener('keydown', (e) => {
        if (e.key.toLowerCase() === 'x') toggleBossOverlay();
    });
    bossOverlay.addEventListener('click', toggleBossOverlay);

    let isDragging = false;
    let startX, startY, initialX, initialY;

    header.addEventListener('mousedown', (e) => {
        isDragging = true;
        header.style.cursor = 'grabbing';
        iframe.style.pointerEvents = 'none'; 
        
        const rect = doomContainer.getBoundingClientRect();
        initialX = rect.left;
        initialY = rect.top;
        startX = e.clientX;
        startY = e.clientY;
        
        doomContainer.style.right = 'auto'; 
        doomContainer.style.left = initialX + 'px';
        doomContainer.style.top = initialY + 'px';
        e.preventDefault();
    });

    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        doomContainer.style.left = `${initialX + (e.clientX - startX)}px`;
        doomContainer.style.top = `${initialY + (e.clientY - startY)}px`;
    });

    document.addEventListener('mouseup', () => {
        isDragging = false;
        header.style.cursor = 'grab';
        iframe.style.pointerEvents = 'auto'; 
    });

    doomContainer.appendChild(header);
    doomContainer.appendChild(iframe);
    doomContainer.appendChild(bossOverlay);
    document.body.appendChild(doomContainer);
}