# Use the redistributable selected by vcvars64.bat, even if the agent's
# additional libraries include older copies of the same DLLs.
param(
    [Parameter(Mandatory = $true)]
    [string]$BundleDir
)

$ErrorActionPreference = 'Stop'
if (!$env:VCToolsRedistDir) {
    throw 'VCToolsRedistDir is missing. Run the build from build.bat.'
}
$crt = @(Get-ChildItem -LiteralPath (Join-Path $env:VCToolsRedistDir 'x64') -Directory -Filter 'Microsoft.VC*.CRT')
if ($crt.Count -ne 1) {
    throw "Expected one x64 CRT directory under $env:VCToolsRedistDir, found $($crt.Count)."
}

# VS 2022 17.10 introduced a new std::mutex initialization used by shell
# extensions loaded into UGENE by the native file dialog.
$minimum = [version]'14.40'
$tools = [version]$env:VCToolsVersion
if ($tools -gt $minimum) {
    $minimum = [version]::new($tools.Major, $tools.Minor)
}

Write-Host "Deploying MSVC runtime from $($crt[0].FullName)"
foreach ($name in 'msvcp140.dll', 'msvcp140_1.dll', 'vcruntime140.dll', 'vcruntime140_1.dll') {
    $source = Join-Path $crt[0].FullName $name
    $target = Join-Path $BundleDir $name
    Copy-Item -LiteralPath $source -Destination $target -Force
    $info = (Get-Item -LiteralPath $target).VersionInfo
    Write-Host "$name $($info.FileVersion)"
    if ([version]::new($info.FileMajorPart, $info.FileMinorPart) -lt $minimum) {
        throw "$name requires MSVC runtime $minimum or later."
    }
}
