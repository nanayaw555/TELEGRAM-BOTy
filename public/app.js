const devices = [
  { name: "Lab workstation", platform: "Linux", icon: "⌘", status: "online", seen: "Just now" },
  { name: "Test handset A", platform: "Android", icon: "▣", status: "online", seen: "2 min ago" },
  { name: "Browser sandbox", platform: "Web", icon: "◇", status: "online", seen: "5 min ago" },
  { name: "Spare test device", platform: "Android", icon: "▣", status: "offline", seen: "Yesterday" }
];

const events = [
  ["✓", "Workspace started", "Local dashboard initialised · Just now"],
  ["◈", "Device inventory loaded", "4 sample records displayed · 2 min ago"],
  ["↻", "Status refresh completed", "Demo data refreshed · 8 min ago"],
  ["⚙", "Preferences checked", "Default workspace settings · 1 hour ago"]
];

function renderDevices() {
  document.querySelector("#deviceRows").innerHTML = devices.map(d => `
    <tr>
      <td><div class="device-cell"><span class="device-icon">${d.icon}</span>${d.name}</div></td>
      <td>${d.platform}</td>
      <td><span class="state ${d.status}">● ${d.status.toUpperCase()}</span></td>
      <td>${d.seen}</td>
    </tr>`).join("");
}

function renderEvents() {
  document.querySelector("#timeline").innerHTML = events.map(e => `
    <div class="event"><span class="event-dot">${e[0]}</span>
    <div><strong>${e[1]}</strong><small>${e[2]}</small></div></div>`).join("");
}

document.querySelector("#refreshBtn").addEventListener("click", () => {
  renderDevices();
  renderEvents();
  const button = document.querySelector("#refreshBtn");
  button.textContent = "✓ Updated";
  setTimeout(() => button.textContent = "↻ Refresh", 1100);
});

renderDevices();
renderEvents();
