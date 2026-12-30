const appPath = await popclip.runAppleScriptFile("rex.applescript", {
  handler: "prepareRex",
  parameters: [popclip.options.newtab],
});

const rex = `${appPath}Contents/Helpers/Rex Server.rex/Contents/MacOS/rex`;

const command = [
  popclip.options.prepend,
  popclip.input.text,
  popclip.options.append,
].filter(Boolean).join(" ");

await $`
  ${rex} send -- ${command}
  ${rex} send-key enter
`;
