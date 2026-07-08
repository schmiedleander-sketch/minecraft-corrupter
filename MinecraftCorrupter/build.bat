@echo off
echo Building Minecraft Corrupter...
dotnet publish -c Release -r win-x64 --self-contained true -p:PublishSingleFile=true -p:PublishReadyToRun=true -o ./Build
echo Done! The EXE can be found in the Build folder.
pause
