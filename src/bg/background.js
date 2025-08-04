importScripts('../shared/shared.js');

// Bind the context handlers
chrome.contextMenus.create({
  id: 'copyColumn',
  'title': 'Copy this column',
  'contexts': ['all']
});
chrome.contextMenus.create({
  id: 'copyTable',
  'title': 'Copy entire table',
  'contexts': ['all']
});

chrome.contextMenus.onClicked.addListener(function(info, tab) {
  switch (info.menuItemId) {
    case 'copyColumn':
      chrome.tabs.sendMessage(tab.id, { columnCopyContextMenuClick: 'copyColumn' });
      break;

    case 'copyTable':
      chrome.tabs.sendMessage(tab.id, { columnCopyContextMenuClick: 'copyTable' });
      break;
  }
});

chrome.runtime.onMessage.addListener(function(message, sender, sendResponse) {
  if (message.method === 'getOptions') {
    sendResponse({ options: getOptions() });
  }
  else {
    sendResponse({});
  }
});
