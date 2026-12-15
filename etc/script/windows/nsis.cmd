@echo off
set "UGENE_SIGNTOOL="
for /f "delims=" %%I in ('where signtool.exe 2^>nul') do if not defined UGENE_SIGNTOOL set "UGENE_SIGNTOOL=%%I"
if not defined UGENE_SIGNTOOL (
    for /f "delims=" %%V in ('dir /b /ad /on "%ProgramFiles(x86)%\Windows Kits\10\bin" 2^>nul') do (
        if exist "%ProgramFiles(x86)%\Windows Kits\10\bin\%%V\x64\signtool.exe" set "UGENE_SIGNTOOL=%ProgramFiles(x86)%\Windows Kits\10\bin\%%V\x64\signtool.exe"
    )
)
if not defined UGENE_SIGNTOOL (
    echo Windows SDK signtool.exe not found
    exit /b 1
)

set TEAMCITY_WORK_DIR=%cd%
set UGENE_APP_DIR=%TEAMCITY_WORK_DIR%\ugene_app
set UGENE_GIT_DIR=%TEAMCITY_WORK_DIR%\ugene_git

SET GET_VERSION_CMD="type version.txt"
FOR /F "tokens=* USEBACKQ" %%F IN (`%GET_VERSION_CMD%`) DO (SET UGENE_VERSION=%%F)
SET UGENE_DISTRIB_FILE_NAME=ugene-n%TEAMCITY_BUILD_COUNTER%-p%TEAMCITY_PORTABLE_BUILD_COUNTER%-%UGENE_VERSION%-win-x86-64.exe
SET GENERATED_BUILD_NSH="%TEAMCITY_WORK_DIR%\build.nsh"

echo "    ##teamcity[blockOpened name='Building NSIS binary']"
    echo !define UGENE_DISTRIB_FILE_NAME %UGENE_DISTRIB_FILE_NAME% > %GENERATED_BUILD_NSH%
    echo !define UGENE_BUNDLE_DIR %UGENE_APP_DIR%\ugene-%UGENE_VERSION% >> %GENERATED_BUILD_NSH%
    echo !define UGENE_GIT_DIR %UGENE_GIT_DIR% >> %GENERATED_BUILD_NSH%
    echo !define ProductVersion %UGENE_VERSION% | sed 's/[\.-]/_/g' >> %GENERATED_BUILD_NSH%
    echo !define PrintableVersion %UGENE_VERSION%  >> %GENERATED_BUILD_NSH%
    cat "%UGENE_GIT_DIR%/etc/script/windows/nsis/ugene.nsh" >> %GENERATED_BUILD_NSH%
    cp "%UGENE_GIT_DIR%/etc/script/windows/nsis/ugene_extensions.nsh" .
    "%SystemRoot%\System32\WindowsPowerShell\v1.0\powershell.exe" -NoProfile -NonInteractive -ExecutionPolicy Bypass -File "%~dp0run_makensis.ps1" %GENERATED_BUILD_NSH%
    if errorlevel 1 exit /b 1
echo "    ##teamcity[blockClosed name='Building NSIS binary']"

echo "    ##teamcity[blockOpened name='Signing installer']"
    "%UGENE_SIGNTOOL%" sign /a /tr http://timestamp.globalsign.com/tsa/r6advanced1 /td SHA256 /fd SHA256 /n "NTSIT UNIPRO LLC" /debug /v "%TEAMCITY_WORK_DIR%\%UGENE_DISTRIB_FILE_NAME%"
    if errorlevel 1 exit /b 1
echo "    ##teamcity[blockClosed name='Signing installer']"

