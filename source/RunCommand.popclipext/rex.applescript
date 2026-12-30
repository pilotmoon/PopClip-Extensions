-- Send the selected command to the focused terminal block using Rex's bundled CLI.

on rex_cli_command()
	set rex_app_path to POSIX path of (path to application id "com.superlogical.rex")
	set rex_cli_path to rex_app_path & "Contents/Helpers/Rex Server.rex/Contents/MacOS/rex"
	-- Ignore inherited Rex context so the CLI uses the app's focused block.
	return "/usr/bin/env -u REX_BLOCK -u REX_SESSION -u REX_SERVER -u REX_CLIENT " & quoted form of rex_cli_path
end rex_cli_command

on call_forward()
	tell application id "com.superlogical.rex" to activate
	tell application "System Events"
		tell process "Rex"
			if (count of windows) is 0 then
				tell application id "com.superlogical.rex" to reopen
			end if
			set frontmost to true
		end tell
	end tell
end call_forward

set rex_cli to rex_cli_command()
call_forward()
delay 0.2

if "{popclip option newtab}" is "1" then
	tell application id "com.superlogical.rex" to perform "client.tab.new"
	delay 0.5
end if

set command_text to "{popclip text}"
set prepend_text to "{popclip option prepend}"
set append_text to "{popclip option append}"
if prepend_text is not "" then set command_text to prepend_text & " " & command_text
if append_text is not "" then set command_text to command_text & " " & append_text

-- Submit the command without retrying if either operation fails.
do shell script rex_cli & " send -- " & quoted form of command_text
do shell script rex_cli & " send-key enter"
