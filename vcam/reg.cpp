// 只替目前這個使用者登錄／移除虛擬攝影機，不需要系統管理員
#include <windows.h>
#include <stdio.h>
int wmain(int c, wchar_t** v){
  if(c<3){ return 2; } HKEY h; if(RegCreateKeyExW(HKEY_CURRENT_USER,L"Software\\Classes",0,0,0,KEY_ALL_ACCESS,0,&h,0)) return 3;
  HMODULE m=LoadLibraryExW(v[2],0,LOAD_WITH_ALTERED_SEARCH_PATH); if(!m){ printf("load %lu\n",GetLastError()); return 4; }
  CoInitialize(0); LoadLibraryW(L"quartz.dll"); LoadLibraryW(L"devenum.dll");
  RegOverridePredefKey(HKEY_CLASSES_ROOT,h);
  auto f=(HRESULT(WINAPI*)())GetProcAddress(m,v[1][0]==L'u'?"DllUnregisterServer":"DllRegisterServer"); HRESULT r=f?f():E_FAIL; RegOverridePredefKey(HKEY_CLASSES_ROOT,0); printf("hr %08lx\n",(unsigned long)r); return FAILED(r)?5:0; }
