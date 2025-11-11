chrome.action.onClicked.addListener((tab) => {
  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => alert('DAT Auto Search extension active! Open https://one.dat.com/search-loads')
  });
});