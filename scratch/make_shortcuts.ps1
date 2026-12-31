
$wsh = New-Object -ComObject WScript.Shell

$locations = @(
  "C:\\Users\\Admin\\OneDrive\\Desktop",
  "C:\\Users\\Admin\\OneDrive\\Desktop\\Swasira info"
)

foreach ($loc in $locations) {
  if (-not (Test-Path $loc)) {
    New-Item -ItemType Directory -Path $loc -Force | Out-Null
  }

  # 1. Launch SWASIRA Shortcut
  $launchLink = Join-Path $loc "Launch SWASIRA.lnk"
  $sc1 = $wsh.CreateShortcut($launchLink)
  $sc1.TargetPath = "C:\\Swasira\\start_swasira.bat"
  $sc1.WorkingDirectory = "C:\\Swasira"
  $sc1.Description = "Launch SWASIRA Backend and Frontend"
  $sc1.IconLocation = "shell32.dll,247" # Green play / checkmark icon
  $sc1.Save()
  Write-Host "Created shortcut: $launchLink"

  # 2. Stop SWASIRA Shortcut
  $stopLink = Join-Path $loc "Stop SWASIRA.lnk"
  $sc2 = $wsh.CreateShortcut($stopLink)
  $sc2.TargetPath = "C:\\Swasira\\stop_swasira.bat"
  $sc2.WorkingDirectory = "C:\\Swasira"
  $sc2.Description = "Stop SWASIRA Backend and Frontend Servers"
  $sc2.IconLocation = "shell32.dll,131" # Red stop / power icon
  $sc2.Save()
  Write-Host "Created shortcut: $stopLink"
}
