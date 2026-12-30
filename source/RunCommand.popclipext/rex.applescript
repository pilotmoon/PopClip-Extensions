-- AppleScript for Rex integration with PopClip
-- This script takes the selected text from PopClip and sends it to Rex
-- It uses Rex's own CLI to deliver the text to the focused terminal block

-- Configuration Properties
-- Set this property to true to always open in a new window
property open_in_new_window : false

-- Set this property to false to reuse the current tab
property open_in_new_tab : false

-- Path to the Rex CLI shipped inside the app bundle
property rex_cli_path : "/Applications/Rex.app/Contents/Helpers/Rex Server.rex/Contents/MacOS/rex"

-- ========== Handler Definitions ==========

-- Creates a new Rex window using keyboard shortcut Cmd+N
on new_window()
	tell application "System Events"
		tell process "Rex"
			keystroke "n" using command down
		end tell
	end tell
end new_window

-- Creates a new tab in the current Rex window using Rex's New Tab action
on new_tab()
	tell application id "com.superlogical.rex"
		perform "New Tab"
	end tell
end new_tab

-- Activates Rex and brings it to the foreground
-- This ensures commands are sent to the correct application
on call_forward()
	tell application id "com.superlogical.rex"
		-- Launch Rex if not running or bring to front if it is
		activate

		-- Ensure Rex is the frontmost application using System Events
		tell application "System Events"
			tell process "Rex"
				if (count of windows) is 0 then
					-- If Rex has no window then tell it to reopen
					tell application id "com.superlogical.rex" to reopen
				end if

				set frontmost to true
			end tell
		end tell
	end tell
end call_forward

-- Sends text to Rex's focused terminal block and submits it with Enter
-- Uses the Rex CLI directly so it doesn't depend on the paste keybinding
on send_text(custom_text)
	set rex_cli to quoted form of rex_cli_path
	try
		do shell script rex_cli & " send -- " & quoted form of custom_text
		delay 0.05
		do shell script rex_cli & " send-key enter"
	on error
		-- Fallback to clipboard paste if the Rex CLI is unavailable
		tell application "System Events"
			tell process "Rex"
				delay 0.1

				set previousClipboard to the clipboard
				set the clipboard to custom_text

				delay 0.05

				keystroke "v" using {command down}

				delay 0.05

				key code 36

				if previousClipboard is not missing value then
					set the clipboard to previousClipboard
				end if
			end tell
		end tell
	end try
end send_text

-- ========== Main Program ==========

-- First activate Rex and bring it to the foreground
call_forward()
delay 0.2

-- Get the "Use New Tab" option from PopClip
set use_new_tab to "{popclip option newtab}" is "1"

-- Determine where to send the command based on configuration
if open_in_new_window then
	-- Create a new window if configured to do so
	new_window()
	delay 0.3
else if use_new_tab then
	-- Create a new tab if requested via PopClip option
	new_tab()
	-- Give the new tab time to initialize
	delay 0.5
else
	-- Otherwise reuse the current tab (no action needed)
end if

-- Ensure Rex is still in focus after potential window/tab changes
call_forward()
delay 0.1

-- Retrieve optional prefix and suffix text from PopClip extension settings
-- These allow customizing the command with text before or after the selection
set prepend_text to "{popclip option prepend}"
set append_text to "{popclip option append}"

-- Handle different combinations of prepend/append text
-- and construct the final command to execute
if prepend_text is not "" and append_text is not "" then
	-- Both prepend and append text are provided
	send_text(prepend_text & " {popclip text} " & append_text)
else if prepend_text is not "" then
	-- Only prepend text is provided
	send_text(prepend_text & " {popclip text}")
else if append_text is not "" then
	-- Only append text is provided
	send_text("{popclip text} " & append_text)
else
	-- No prepend or append text, just run the selected text as a command
	send_text("{popclip text}")
end if
