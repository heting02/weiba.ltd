const tips = [...document.querySelectorAll('.tips figure')];
const controls = document.querySelector('.controls');
let current = 0;
function showTip(index) {
  current = (index + tips.length) % tips.length;
  tips.forEach((tip, n) => { tip.hidden = n !== current; });
}
showTip(0);
controls.hidden = false;
controls.firstElementChild.onclick = () => showTip(current - 1);
controls.lastElementChild.onclick = () => showTip(current + 1);

const copyButton = document.querySelector('#copy');
const statusLine = document.querySelector('#status');
let clearStatus;
if (navigator.clipboard?.writeText) {
  copyButton.hidden = false;
  copyButton.onclick = async () => {
    clearTimeout(clearStatus);
    try {
      await navigator.clipboard.writeText(copyButton.previousElementSibling.textContent);
      statusLine.textContent = 'Email copied';
    } catch {
      statusLine.textContent = 'Select the address to copy it.';
    }
    clearStatus = setTimeout(() => { statusLine.textContent = ''; }, 3000);
  };
}
