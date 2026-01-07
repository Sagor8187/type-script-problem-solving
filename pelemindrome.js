var text = "bangladesh";
var revrse = "";
for (var i = text.length - 1; i >= 0; i--) {
    revrse += text[i];
}
if (text === revrse) {
    console.log("pelimindrome");
}
else {
    console.log("not pelimindrome");
}
