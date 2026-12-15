param([Parameter(Mandatory = $true)][string]$Script)
$ErrorActionPreference = 'Stop'

$compiler = (Get-Command makensis.exe -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1).Source
if (-not $compiler) {
    $compiler = Join-Path ${env:ProgramFiles(x86)} 'NSIS\makensis.exe'
}
if (Test-Path -LiteralPath $compiler -PathType Leaf) {
    & $compiler $Script
    exit $LASTEXITCODE
}

# Use the official portable compiler on agents without NSIS installed.
$temp = Join-Path $env:TEMP ([Guid]::NewGuid().ToString())
New-Item -ItemType Directory -Path $temp | Out-Null
try {
    $zip = Join-Path $temp 'nsis.zip'
    [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
    Invoke-WebRequest -UseBasicParsing -Uri 'https://downloads.sourceforge.net/project/nsis/NSIS%203/3.13/nsis-3.13.zip' -OutFile $zip
    if ((Get-FileHash -LiteralPath $zip -Algorithm SHA256).Hash -ne 'ba63dffc4410ee89193e1cb5a41989991bd77c61068da17e3156d136b7b0b3d8') {
        throw 'Unexpected checksum for the NSIS compiler archive'
    }
    Expand-Archive -LiteralPath $zip -DestinationPath $temp
    & (Join-Path $temp 'nsis-3.13\Bin\makensis.exe') $Script
    $result = $LASTEXITCODE
} finally {
    Remove-Item -LiteralPath $temp -Force -Recurse
}
exit $result
