window.Module = {
    canvas: document.getElementById('canvas'),
    locateFile: function(path, prefix) {
        return chrome.runtime.getURL(path);
    },

    preRun: [function() {
        FS.createPreloadedFile('/', 'doom1.wad', chrome.runtime.getURL('doom1.wad'), true, true);
    }],

    // audio ativar e desativar se estiver bugado
    arguments: ['-nosound'], 

    print: function(text) { console.log(text); },
    printErr: function(text) { console.error(text); }
};

window.addEventListener('keydown', function(e) {
    if (e.key.toLowerCase() === 'x') { // bosskey
        if (document.pointerLockElement) document.exitPointerLock();
        window.parent.postMessage({ action: "toggleBossKey" }, "*");
        e.preventDefault();
        return;
    }
    
    if (e.key.toLowerCase() === 'z') { // liberar mouse
        if (document.pointerLockElement) document.exitPointerLock();
        e.preventDefault();
        return; 
    }
    
    var teclasDoJogo = ['Enter', 'Escape', ' ', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Control', 'Shift', 'Alt'];
    if (teclasDoJogo.includes(e.key)) {
        e.preventDefault(); 
    }
}, { passive: false });

window.addEventListener('load', () => {
    window.focus();
    document.getElementById('canvas').focus();
});

document.addEventListener('click', () => {
    window.focus();
    const canvas = document.getElementById('canvas');
    canvas.focus();
    
    canvas.requestPointerLock = canvas.requestPointerLock || canvas.mozRequestPointerLock;
    if (canvas.requestPointerLock) {
        canvas.requestPointerLock();
    }
});