function getDefaultOptions () {
  var defaultOptions = {
    columnSeparator: "\t",
    rowSeparator:    "\n",
    cellWrapper:     '"',

    columnHotkey:    'alt',
    tableHotkey:     'alt+shift',

    hyperlinkMode:   'off'
  };


  if (navigator.userAgent.match(/Windows/) !== null) {
    defaultOptions.rowSeparator = "\r\n"; // Yuck.
  }

  if (navigator.userAgent.match(/Linux/) !== null) {
    defaultOptions.columnHotkey = 'ctrl';
    defaultOptions.tableHotkey = 'ctrl+shift';
  }

  return defaultOptions;
}

function getOptions () {
  var options = getDefaultOptions();

  chrome.storage.local.get(['options']).then((collection) => {
    Object.assign(options, collection.options);
  });

  return options;
}
