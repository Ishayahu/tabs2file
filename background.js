// console.log(chrome);
// console.log(chrome.action);
chrome.action.onClicked.addListener(function() {
	function logTabs(tabs) {
		let tabsLinks = [];
		const regex = /chrome-extension:\/\/.*&uri=(.*)/i;
		for (let tab of tabs) {
			// tab.url requires the `tabs` permission or a matching host permission.
			console.log(tab.url);
			let rawurl = tab.url;
			let tabUrl;
			if(rawurl){
				tabUrl = rawurl.replace(regex,"$1");
			}else{
				tabUrl = rawurl;
			}
			console.log(tabUrl);
			tabsLinks.push(`${tab.title}|${tabUrl}\n`);
		}
		obj = {
			"filename": "openedTabs.txt",
			"url": 'data:text/plain;charset=utf-8,' + encodeURIComponent(tabsLinks),
			"conflictAction": "prompt",
			"saveAs": true
		};
		chrome.downloads.download(obj);
	}

	function onError(error) {
	  console.log(`Error: ${error}`);
	}
	if (typeof browser === "undefined") {
		var browser = chrome;
	}
	let querying = browser.tabs.query({});
	querying.then(logTabs, onError);

});