const { execSync } = require('child_process');
const fs = require('fs');

const psScript = `
$wsh = New-Object -ComObject WScript.Shell
$sc1 = $wsh.CreateShortcut("C:\\Users\\Admin\\OneDrive\\Desktop\\Swasira info\\Launch SWASIRA.lnk")
Write-Host "Launch SWASIRA -> Target:" $sc1.TargetPath "Args:" $sc1.Arguments "WorkDir:" $sc1.WorkingDirectory "Icon:" $sc1.IconLocation

$sc2 = $wsh.CreateShortcut("C:\\Users\\Admin\\OneDrive\\Desktop\\Swasira info\\Stop SWASIRA.lnk")
Write-Host "Stop SWASIRA -> Target:" $sc2.TargetPath "Args:" $sc2.Arguments "WorkDir:" $sc2.WorkingDirectory "Icon:" $sc2.IconLocation
`;

fs.writeFileSync('scratch/inspect_shortcuts.ps1', psScript);
const out = execSync('powershell -ExecutionPolicy Bypass -File scratch/inspect_shortcuts.ps1');
console.log(out.toString());
