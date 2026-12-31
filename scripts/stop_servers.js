const { execSync } = require('child_process');

const targetPorts = [5000, 5173];
console.log('Scanning for SWASIRA server processes (ports ' + targetPorts.join(', ') + ')...');

const targetPids = new Set();

for (const port of targetPorts) {
  try {
    const netstatOutput = execSync(`netstat -ano | findstr :${port}`, { stdio: ['ignore', 'pipe', 'ignore'] }).toString();
    const lines = netstatOutput.split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed) continue;
      const parts = trimmed.split(/\s+/);
      const pidStr = parts[parts.length - 1];
      const pid = parseInt(pidStr, 10);
      if (pid && !isNaN(pid) && pid > 0 && pid !== process.pid) {
        targetPids.add(pid);
      }
    }
  } catch (err) {
    // findstr exits with code 1 if no match found
  }
}

if (targetPids.size === 0) {
  console.log('[INFO] No active SWASIRA servers are currently running on ports ' + targetPorts.join(' or ') + '.');
} else {
  let killedCount = 0;
  for (const pid of targetPids) {
    try {
      execSync(`taskkill /F /T /PID ${pid}`, { stdio: ['ignore', 'pipe', 'ignore'] });
      console.log(`[OK] Stopped process tree for PID ${pid}.`);
      killedCount++;
    } catch (e) {
      // Process may have already exited
    }
  }
  console.log(`[OK] All SWASIRA server processes have been stopped (${killedCount} process tree(s) terminated).`);
}
