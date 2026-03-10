const zones = [
    {name: "Eastern", tz: "America/New_York"},
    {name: "Central", tz: "America/Chicago"},
    {name: "Mountain", tz: "America/Denver"},
    {name: "Pacific", tz: "America/Los_Angeles"},
    {name: "Alaska", tz: "America/Anchorage"},
    {name: "Hawaii", tz: "Pacific/Honolulu"},
    {name: "Philippines", tz: "Asia/Manila"}
];

const grid = document.getElementById('clockGrid');
const header = document.getElementById('tableHeader');
const body = document.getElementById('tableBody');

function init() {
    zones.forEach(z => {
        grid.innerHTML += `
            <div class="glass-card clock-widget" id="widget-${z.name}">
                <div class="w-name">${z.name}</div>
                <div class="w-time" id="time-${z.name}">00:00:00</div>
                <div class="w-date" id="date-${z.name}">--- --</div>
            </div>`;
        header.innerHTML += `<th>${z.name}</th>`;
    });

    buildTable();
    setInterval(tick, 1000);
    tick();
    detectLocal();
}

function buildTable() {
    body.innerHTML = '';
    for (let i = 0; i < 24; i++) {
        let row = `<tr id="row-hour-${i}">`;
        zones.forEach(z => {
            const d = new Date();
            d.setHours(i, 0, 0, 0); 
            const timeStr = d.toLocaleTimeString('en-US', {
                timeZone: z.tz, 
                hour: 'numeric', 
                minute: '2-digit',
                hour12: true
            });
            row += `<td>${timeStr}</td>`;
        });
        body.innerHTML += row + "</tr>";
    }
}

function tick() {
    const now = new Date();
    const currentHour = now.getHours();
    
    document.querySelectorAll('tr').forEach(r => r.classList.remove('current-hour-row'));
    const activeRow = document.getElementById(`row-hour-${currentHour}`);
    if(activeRow) activeRow.classList.add('current-hour-row');

    zones.forEach(z => {
        document.getElementById(`time-${z.name}`).textContent = now.toLocaleTimeString('en-US', {
            timeZone: z.tz, 
            hour: 'numeric',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
        });
        document.getElementById(`date-${z.name}`).textContent = now.toLocaleDateString('en-US', {timeZone: z.tz, month:'short', day:'numeric'});
    });
}

function detectLocal() {
    const userTZ = Intl.DateTimeFormat().resolvedOptions().timeZone;
    // Logic runs, but no text is output to the UI
    const match = zones.find(z => z.tz === userTZ);
    if (match) document.getElementById(`widget-${match.name}`).style.borderColor = "var(--primary)";
}

function toggleTheme() {
    const b = document.body;
    const btn = document.getElementById('theme-toggle');
    b.classList.toggle('light-mode');
    btn.textContent = b.classList.contains('light-mode') ? 'Dark Mode' : 'Light Mode';
}

function openMap() { document.getElementById('mapModal').style.display = 'flex'; }
function closeMap() { document.getElementById('mapModal').style.display = 'none'; }

function announceStatus() {
    const now = new Date();
    let msg = "Reporting current times. ";
    zones.forEach(z => {
        msg += `In ${z.name}, it is ${now.toLocaleTimeString('en-US', {timeZone: z.tz, hour:'numeric', minute:'2-digit', hour12: true})}. `;
    });
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(new SpeechSynthesisUtterance(msg));
}

init();