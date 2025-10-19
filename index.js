// Updates the time display every 1s and shows milliseconds (epoch ms)
function formatTimeWithMs(date) {
  // e.g. "2025-10-19 14:43:30.123 (176xxxxxxx ms)"
  const pad = (n, len = 2) => String(n).padStart(len, "0");
  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());
  const h = pad(date.getHours());
  const m = pad(date.getMinutes());
  const s = pad(date.getSeconds());
  const ms = String(date.getMilliseconds()).padStart(3, "0");
  return `${year}-${month}-${day} ${h}:${m}:${s}.${ms} (${date.getTime()} ms)`;
}

function updateTime() {
  const el = document.getElementById("current-time");
  if (!el) return;
  const now = new Date();
  el.textContent = formatTimeWithMs(now);
}

// start
updateTime();
setInterval(updateTime, 1000);
