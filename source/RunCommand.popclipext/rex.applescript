on prepareRex(useNewTab)
	tell application id "com.superlogical.rex" to activate

	tell application "System Events"
		tell process "Rex"
			if (count of windows) is 0 then
				tell application id "com.superlogical.rex" to reopen
			end if
			set frontmost to true
		end tell
	end tell

	delay 0.2

	if useNewTab then
		tell application id "com.superlogical.rex" to perform "client.tab.new"
		delay 0.5
	end if

	return POSIX path of (path to application id "com.superlogical.rex")
end prepareRex
