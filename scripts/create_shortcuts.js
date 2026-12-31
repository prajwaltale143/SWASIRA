const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Determine desktop path
let desktopPath = '';
try {
  desktopPath = execSync('powershell -NoProfile -Command "[Environment]::GetFolderPath(\'Desktop\')"')
    .toString()
    .trim();
} catch (e) {
  desktopPath = path.join(process.env.USERPROFILE || 'C:\\Users\\Admin', 'Desktop');
}

console.log('Detected Desktop directory:', desktopPath);

const projectRoot = path.resolve(__dirname, '..');
const startBat = path.join(projectRoot, 'start_swasira.bat');
const stopBat = path.join(projectRoot, 'stop_swasira.bat');

const locations = [
  desktopPath,
  path.join(desktopPath, 'Swasira info')
];

const psScript = `
$wsh = New-Object -ComObject WScript.Shell

$locations = @(
  "${desktopPath.replace(/\\/g, '\\\\')}",
  "${path.join(desktopPath, 'Swasira info').replace(/\\/g, '\\\\')}"
)

foreach ($loc in $locations) {
  if (-not (Test-Path $loc)) {
    New-Item -ItemType Directory -Path $loc -Force | Out-Null
  }

  # 1. Launch SWASIRA Shortcut
  $launchLink = Join-Path $loc "Launch SWASIRA.lnk"
  $sc1 = $wsh.CreateShortcut($launchLink)
  $sc1.TargetPath = "${startBat.replace(/\\/g, '\\\\')}"
  $sc1.WorkingDirectory = "${projectRoot.replace(/\\/g, '\\\\')}"
  $sc1.Description = "Launch SWASIRA Backend and Frontend"
  $sc1.IconLocation = "shell32.dll,247" # Green play / checkmark icon
  $sc1.Save()
  Write-Host "Created shortcut: $launchLink"

  # 2. Stop SWASIRA Shortcut
  $stopLink = Join-Path $loc "Stop SWASIRA.lnk"
  $sc2 = $wsh.CreateShortcut($stopLink)
  $sc2.TargetPath = "${stopBat.replace(/\\/g, '\\\\')}"
  $sc2.WorkingDirectory = "${projectRoot.replace(/\\/g, '\\\\')}"
  $sc2.Description = "Stop SWASIRA Backend and Frontend Servers"
  $sc2.IconLocation = "shell32.dll,131" # Red stop / power icon
  $sc2.Save()
  Write-Host "Created shortcut: $stopLink"
}
`;

const tempPs1 = path.join(projectRoot, 'scratch', 'make_shortcuts.ps1');
fs.writeFileSync(tempPs1, psScript);

try {
  const result = execSync(`powershell -NoProfile -ExecutionPolicy Bypass -File "${tempPs1}"`);
  console.log(result.toString());
} catch (err) {
  console.error('Error creating shortcuts:', err.message);
}
