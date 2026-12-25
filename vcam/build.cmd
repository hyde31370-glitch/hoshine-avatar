@echo off
rem %1 = x64 or x86
set O=out\%1
mkdir %O%\obj 2>nul
cl /nologo /std:c++17 /EHsc /O2 /MT /W3 /DNDEBUG /DUNICODE /D_UNICODE /DWIN32 /D_WINDOWS /D_USRDLL /Ivcam /Ivcam\baseclasses /Ivcam\softcamcore /Fo%O%\obj\ /LD vcam\baseclasses\*.cpp vcam\softcamcore\*.cpp vcam\softcam\*.cpp /Fe%O%\sumicam.dll /link /DEF:vcam\softcam\softcam.def strmiids.lib winmm.lib ole32.lib oleaut32.lib advapi32.lib user32.lib gdi32.lib || exit /b 1
cl /nologo /EHsc /O2 /MT /DUNICODE /D_UNICODE vcam\reg.cpp /Fo%O%\obj\ /Fe%O%\sumicam_reg.exe /link ole32.lib advapi32.lib || exit /b 1
del %O%\*.exp %O%\*.lib 2>nul
