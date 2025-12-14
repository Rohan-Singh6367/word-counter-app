const text = document.getElementById("text");
const words = document.getElementById("words");
const chars = document.getElementById("chars");

text.addEventListener("input", () => {
  const value = text.value;

  chars.innerText = value.length;
  words.innerText =
    value.trim() === ""
      ? 0
      : value.trim().split(/\s+/).length;
});
