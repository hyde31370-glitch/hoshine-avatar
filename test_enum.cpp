#include <windows.h>
#include <dshow.h>
#include <stdio.h>
#pragma comment(lib,"strmiids.lib")
#pragma comment(lib,"ole32.lib")
#pragma comment(lib,"oleaut32.lib")
int main(){ CoInitialize(0); ICreateDevEnum*d=0; CoCreateInstance(CLSID_SystemDeviceEnum,0,CLSCTX_INPROC_SERVER,IID_ICreateDevEnum,(void**)&d); IEnumMoniker*e=0; HRESULT h=d->CreateClassEnumerator(CLSID_VideoInputDeviceCategory,&e,0); printf("%d-bit enum hr=%lx\n",(int)sizeof(void*)*8,h); if(!e) return 1; IMoniker*m; while(e->Next(1,&m,0)==S_OK){ IPropertyBag*p=0; m->BindToStorage(0,0,IID_IPropertyBag,(void**)&p); VARIANT v; VariantInit(&v); p->Read(L"FriendlyName",&v,0); IBaseFilter*f=0; HRESULT b=m->BindToObject(0,0,IID_IBaseFilter,(void**)&f); printf("  %ls bind=%lx\n",v.bstrVal,b); } return 0; }
