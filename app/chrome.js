// 用使用者自己的 Chrome 開 Muse、貼上、按送出。靠 Windows 的無障礙介面找輸入框，不看畫面、不用座標
const { execFile } = require('child_process'), { shell } = require('electron'), fs = require('fs'), path = require('path');
const find = () => [process.env.ProgramFiles, process.env['ProgramFiles(x86)'], process.env.LOCALAPPDATA].filter(Boolean).map(d => path.join(d, 'Google', 'Chrome', 'Application', 'chrome.exe')).find(f => fs.existsSync(f));
async function web(u) { const c = find(); if (!c) { await shell.openExternal(u); return false } execFile(c, [u], { windowsHide: false }, () => { }); return true }
const PS = `$ErrorActionPreference='Stop';[Console]::InputEncoding=[Text.Encoding]::UTF8;$j=[Console]::In.ReadToEnd()|ConvertFrom-Json
Add-Type -AssemblyName UIAutomationClient,UIAutomationTypes,System.Windows.Forms
Add-Type -Namespace W -Name U -MemberDefinition '[DllImport("user32.dll")]public static extern bool SetForegroundWindow(IntPtr h);[DllImport("user32.dll")]public static extern IntPtr GetForegroundWindow();[DllImport("user32.dll")]public static extern bool ShowWindow(IntPtr h,int n);[DllImport("user32.dll")]public static extern bool IsIconic(IntPtr h);[DllImport("user32.dll")]public static extern void keybd_event(byte a,byte b,uint c,UIntPtr d);'
$A=[System.Windows.Automation.AutomationElement];$T=[System.Windows.Automation.TreeScope];$CT=[System.Windows.Automation.ControlType];$VP=[System.Windows.Automation.ValuePattern]::Pattern;$IP=[System.Windows.Automation.InvokePattern]::Pattern
function C($p,$v){New-Object System.Windows.Automation.PropertyCondition($p,$v)}
function Out($r){[Console]::Out.Write($r);exit}
function Val($e){try{$e.GetCurrentPattern($VP).Current.Value}catch{''}}
function Doc(){foreach($w in $A::RootElement.FindAll($T::Children,(C $A::ClassNameProperty 'Chrome_WidgetWin_1'))){try{if($w.Current.Name -notmatch 'Muse'){continue};if((Get-Process -Id $w.Current.ProcessId).ProcessName -ne 'chrome'){continue};foreach($d in $w.FindAll($T::Descendants,(C $A::ControlTypeProperty $CT::Document))){if((Val $d).StartsWith($j.url)){return @($w,$d)}}}catch{}};return $null}
function Box($d){foreach($e in $d.FindAll($T::Descendants,(C $A::ControlTypeProperty $CT::Edit))){if($e.Current.AutomationId -eq 'textarea'){return $e}};return $null}
$x=Doc;if(-not $x){Start-Process -FilePath $j.exe -ArgumentList $j.args}
$b=$null;$seen=$false;$end=(Get-Date).AddSeconds(45)
while((Get-Date) -lt $end){$x=Doc;if($x){$seen=$true;$b=Box $x[1];if($b){break}};Start-Sleep -Milliseconds 700}
if(-not $b){Out $(if($seen){'login'}else{'nopage'})}
Start-Sleep -Milliseconds 1200;$b=Box $x[1];if(-not $b){Out 'login'}
if((Val $b).Trim()){Out 'full'}
$h=[IntPtr]$x[0].Current.NativeWindowHandle;if([W.U]::IsIconic($h)){$null=[W.U]::ShowWindow($h,9)}
for($i=0;$i -lt 6;$i++){if([W.U]::GetForegroundWindow() -eq $h){break};[W.U]::keybd_event(0x12,0,0,[UIntPtr]::Zero);$null=[W.U]::SetForegroundWindow($h);[W.U]::keybd_event(0x12,0,2,[UIntPtr]::Zero);Start-Sleep -Milliseconds 300}
if([W.U]::GetForegroundWindow() -ne $h){Out 'focus'}
for($i=0;$i -lt 5;$i++){try{$b.SetFocus()}catch{};Start-Sleep -Milliseconds 350;if($b.Current.HasKeyboardFocus){break};[System.Windows.Forms.SendKeys]::SendWait('{ESC}');Start-Sleep -Milliseconds 400}
if(-not $b.Current.HasKeyboardFocus -or [W.U]::GetForegroundWindow() -ne $h){Out 'focus'}
$old=$null;try{if([System.Windows.Forms.Clipboard]::ContainsText()){$old=[System.Windows.Forms.Clipboard]::GetText()}}catch{}
[System.Windows.Forms.Clipboard]::SetText($j.text);[System.Windows.Forms.SendKeys]::SendWait('^v');Start-Sleep -Milliseconds 900
if($old){try{[System.Windows.Forms.Clipboard]::SetText($old)}catch{}}
$n={param($s)($s -replace '\\s','')};if((& $n (Val $b)) -ne (& $n $j.text)){Out 'unsure'}
$hit=$null;for($i=0;$i -lt 8 -and -not $hit;$i++){foreach($q in $x[1].FindAll($T::Descendants,(C $A::ControlTypeProperty $CT::Button))){if($q.Current.Name -match '^(傳送|送出|發送|发送|Send|送信)$' -and $q.Current.IsEnabled){$hit=$q}};if(-not $hit){Start-Sleep -Milliseconds 300}}
if(-not $hit){Out 'unsure'};$hit.GetCurrentPattern($IP).Invoke()
for($i=0;$i -lt 16;$i++){Start-Sleep -Milliseconds 400;$b=Box $x[1];if($b -and -not (Val $b).Trim()){Out 'sent'}};Out 'unsure'`;
let busy = false; async function muse(text, url, extra, log) { const exe = find(); if (!exe) return 'nochrome'; if (busy) return 'busy'; busy = true; try { return await new Promise(r => { const p = execFile('powershell.exe', ['-NoProfile', '-NonInteractive', '-STA', '-ExecutionPolicy', 'Bypass', '-EncodedCommand', Buffer.from(PS, 'utf16le').toString('base64')], { windowsHide: true, timeout: 90000 }, (e, so, se) => { if (e || !so) log && log('muse ps ' + String(se || e).slice(0, 900)); r((so || '').trim() || 'fail') }); p.stdin.end(JSON.stringify({ text, url, exe, args: [...(extra || []), url] }), 'utf8') }) } finally { busy = false } }
module.exports = { web, muse, find };
