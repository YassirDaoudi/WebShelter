// console.log('dfsfsdfsd');
// console.log(fetch('http://127.0.0.1:3103'))

// chrome.runtime.onMessage.addListener(
//     function (request,sender,sendResponse) {
        
//         fetch('http://localhost:3103/',{method : 'POST', header : {'Content-Type' : 'application/json'},body: JSON.stringify({'text':request.text})}).then(data=>data.text()).then(data=>{console.log(data);
//         sendResponse({resp : data.response})})
//         return true
        
//     }
// )
console.log('dfsfsdfsd');

chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
    fetch('http://localhost:3103/',{method : 'POST', header : {'Content-Type' : 'application/json'},body: JSON.stringify({'text':request.text})}).then(data=>data.text()).then(data=>{console.log(data);
    sendResponse(data)})
  return true;
});