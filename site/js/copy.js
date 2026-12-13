export const copyFrom = async (box, note) => {
  try {
    await navigator.clipboard.writeText(box.value);
    note.textContent = "Copied.";
  } catch {
    box.focus();
    box.select();
    note.textContent = "Press Ctrl+C or Cmd+C to copy.";
  }
};
