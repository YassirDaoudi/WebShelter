async function sendToBackground(msg) {
  return new Promise((resolve, reject) => {
    chrome.runtime.sendMessage({ text: msg }, function (resp) {
      resolve(resp);
    });
  });
}

window.onload = function () {
  alert("hello");
  if (
    document.location.href.includes("twitter.com") ||
    document.location.href.includes("x.com")
  ) {
    window.addEventListener("scroll", function () {
      // Code to execute when scrolling occurs

      a = document.querySelectorAll("[data-testid=tweetText]");
      a = [...a];
      for (let index = 0; index < a.length; index++) {
        const element = a[index];
        if (element.dataset.scanned == "1") {
          continue;
        }
        sendToBackground(element.innerText).then(function (resp) {
          jsn = JSON.parse(resp);
          console.log(jsn.response);
          if (jsn.response == 1) {
            element.innerText =
              "(This content was deemed inappropriate by WebShelter. If you think this is a mistake Contact Us.)";
            element.setAttribute("data-scanned", "1");
          }
        });
      }
    });
  }
  else if (document.location.href.includes("facebook.com")){
    window.addEventListener("scroll", function () {
        // Code to execute when scrolling occurs
  
        a = document.querySelectorAll("[data-ad-comet-preview = message]");
        a = [...a];
        for (let index = 0; index < a.length; index++) {
          const element = a[index];
          if (element.dataset.scanned == "1") {
            continue;
          }
          sendToBackground(element.innerText).then(function (resp) {
            jsn = JSON.parse(resp);
            console.log(jsn.response);
            if (jsn.response == 1) {
              element.innerText =
                "(This content was deemed inappropriate by WebShelter. If you think this is a mistake Contact Us.)";
              element.setAttribute("data-scanned", "1");
            }
          });
        }
      });
  }
  else if (document.location.href.includes("instagram.com")){
    window.addEventListener("scroll", function () {
        // Code to execute when scrolling occurs
  
        a = document.querySelectorAll("._aacl._aaco._aacu._aacx._aad7._aade");
        a = [...a];
        for (let index = 0; index < a.length; index++) {
          const element = a[index];
          if (element.dataset.scanned == "1") {
            continue;
          }
          sendToBackground(element.innerText).then(function (resp) {
            jsn = JSON.parse(resp);
            console.log(jsn.response);
            if (jsn.response == 1) {
              element.innerText =
                "(This content was deemed inappropriate by WebShelter. If you think this is a mistake Contact Us.)";
              element.setAttribute("data-scanned", "1");
            }
          });
        }
      });
  }
  else if (document.location.href.includes("reddit.com")){
    window.addEventListener("scroll", function () {
        // Code to execute when scrolling occurs
  
        a = document.querySelectorAll('[data-adclicklocation = title ]');;
        a = [...a];
        for (let index = 0; index < a.length; index++) {
          const element = a[index];
          if (element.dataset.scanned == "1") {
            continue;
          }
          sendToBackground(element.innerText).then(function (resp) {
            jsn = JSON.parse(resp);
            console.log(jsn.response);
            if (jsn.response == 1) {
              element.innerText =
                "(This content was deemed inappropriate by WebShelter. If you think this is a mistake Contact Us.)";
              element.setAttribute("data-scanned", "1");
            }
          });
        }
      });
  }
};
