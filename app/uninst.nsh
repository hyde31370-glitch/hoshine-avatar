!macro customUnInstall
  ${ifNot} ${isUpdated}
    ExecWait '"$INSTDIR\resources\app.asar.unpacked\vcam\x64\sumicam_reg.exe" u "$INSTDIR\resources\app.asar.unpacked\vcam\x64\sumicam.dll"'
    ExecWait '"$INSTDIR\resources\app.asar.unpacked\vcam\x86\sumicam_reg.exe" u "$INSTDIR\resources\app.asar.unpacked\vcam\x86\sumicam.dll"'
  ${endIf}
!macroend
