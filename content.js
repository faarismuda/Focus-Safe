// content.js
// Script to block ALL shortcut combinations involving sensitive modifier keys.

let currentSettings = {
  enabled: true,
  Tab: true,
  PrintScreen: true,
  Shift: true,
  Control: true,
  Alt: true,
  Meta: true,
  customLetters: "",
  customNumbers: ""
};

// Initialize settings
if (typeof chrome !== 'undefined' && chrome.storage) {
  chrome.storage.local.get(currentSettings, (settings) => {
    currentSettings = { ...currentSettings, ...settings };
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'local') {
      for (let [key, { newValue }] of Object.entries(changes)) {
        currentSettings[key] = newValue;
      }
    }
  });
}

function blockAllSensitiveShortcuts() {
  function keyBlocker(event) {
    if (!currentSettings.enabled) return;

    const code = event.code;
    const key = event.key.toLowerCase();
    
    // Check if the specific key is meant to be blocked based on settings
    let shouldBlockKey = false;
    
    if (currentSettings.Tab && code === "Tab") shouldBlockKey = true;
    if (currentSettings.PrintScreen && code === "PrintScreen") shouldBlockKey = true;
    
    if (currentSettings.Shift && (code === "ShiftLeft" || code === "ShiftRight")) shouldBlockKey = true;
    if (currentSettings.Control && (code === "ControlLeft" || code === "ControlRight")) shouldBlockKey = true;
    if (currentSettings.Alt && (code === "AltLeft" || code === "AltRight")) shouldBlockKey = true;
    if (currentSettings.Meta && (code === "MetaLeft" || code === "MetaRight")) shouldBlockKey = true;

    // Check custom letters and numbers
    const customLettersArray = currentSettings.customLetters.split(';').map(s => s.trim().toLowerCase()).filter(s => s);
    const customNumbersArray = currentSettings.customNumbers.split(';').map(s => s.trim().toLowerCase()).filter(s => s);

    if (customLettersArray.includes(key) || customNumbersArray.includes(key)) {
      shouldBlockKey = true;
    }

    // A. If the key itself is one of the target blocked keys (pressed alone)
    if (shouldBlockKey) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    // B. If a modifier is held down, we check if THAT modifier is enabled for blocking
    const isShiftPressed = event.shiftKey && currentSettings.Shift;
    const isCtrlPressed = event.ctrlKey && currentSettings.Control;
    const isAltPressed = event.altKey && currentSettings.Alt;
    const isMetaPressed = event.metaKey && currentSettings.Meta;

    if (isShiftPressed || isCtrlPressed || isAltPressed || isMetaPressed) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
  }

  // Apply handler for keydown event (when key is pressed)
  document.addEventListener("keydown", keyBlocker, true);
  document.addEventListener("keyup", keyBlocker, true); // Optional, but good for consistency
}

blockAllSensitiveShortcuts();