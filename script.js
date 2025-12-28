const textElement = document.getElementById("text");
const underlineCheckbox = document.getElementById("underline");
const boldCheckbox = document.getElementById("bold");
const italicCheckbox = document.getElementById("italic");
const bgColor = document.getElementById('bgColor')

underlineCheckbox.addEventListener("change", updateTextStyle);
boldCheckbox.addEventListener("change", updateTextStyle);
italicCheckbox.addEventListener("change", updateTextStyle);

function updateTextStyle() {
  let textDecoration = underlineCheckbox.checked ? "underline" : "none";
  let fontWeight = boldCheckbox.checked ? "bold" : "normal";
  let fontStyle = italicCheckbox.checked ? "italic" : "normal";
  textElement.style.textDecoration = textDecoration;
  textElement.style.fontWeight = fontWeight;
  textElement.style.fontStyle = fontStyle;
}

const alignmentOptions = document.querySelectorAll('input[name="alignment"]');
alignmentOptions.forEach((option) => {
  option.addEventListener("change", () => {
    textElement.style.textAlign = option.value;
  });
});

const bgOption =
document.querySelectorAll('input[name="bg"]');
bgOption.forEach((option2) => {
    option2.addEventListener('change', () => {
        bgColor.style.backgroundColor = option2.value;
    })
})