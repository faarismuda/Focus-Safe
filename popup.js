document.addEventListener('DOMContentLoaded', () => {
  const masterToggle = document.getElementById('master-toggle');
  const statusDot = document.getElementById('status-dot');
  const statusText = document.getElementById('status-text');
  const keyToggles = document.querySelectorAll('.key-list input[type="checkbox"]');
  const customLettersInput = document.getElementById('custom-letters');
  const customNumbersInput = document.getElementById('custom-numbers');

  const defaultSettings = {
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

  // Load settings
  chrome.storage.local.get(defaultSettings, (settings) => {
    masterToggle.checked = settings.enabled;
    updateStatusUI(settings.enabled);

    keyToggles.forEach(toggle => {
      const key = toggle.dataset.key;
      if (settings[key] !== undefined) {
        toggle.checked = settings[key];
      }
    });

    if (settings.customLetters !== undefined) customLettersInput.value = settings.customLetters;
    if (settings.customNumbers !== undefined) customNumbersInput.value = settings.customNumbers;
  });

  function updateStatusUI(isEnabled) {
    if (isEnabled) {
      statusDot.classList.remove('disabled');
      statusText.textContent = "Extension Enabled";
      statusText.style.color = "var(--success-color)";
    } else {
      statusDot.classList.add('disabled');
      statusText.textContent = "Extension Disabled";
      statusText.style.color = "var(--danger-color)";
    }
  }

  // Master toggle listener
  masterToggle.addEventListener('change', (e) => {
    const isEnabled = e.target.checked;
    chrome.storage.local.set({ enabled: isEnabled });
    updateStatusUI(isEnabled);
  });

  // Individual key toggles listener
  keyToggles.forEach(toggle => {
    toggle.addEventListener('change', (e) => {
      const key = e.target.dataset.key;
      const isEnabled = e.target.checked;
      chrome.storage.local.set({ [key]: isEnabled });
    });
  });

  // Custom inputs listeners
  let debounceTimer;
  function handleInputSave(key, value) {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      chrome.storage.local.set({ [key]: value });
    }, 500); // 500ms debounce
  }

  customLettersInput.addEventListener('input', (e) => {
    handleInputSave('customLetters', e.target.value);
  });

  customNumbersInput.addEventListener('input', (e) => {
    handleInputSave('customNumbers', e.target.value);
  });
});
