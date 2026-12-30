var sanitized = window.location.href
if (sanitized.includes("thumbnail")) {
 var sanitized = sanitized.replace("thumbnail" ,  "fullsize")
 window.location.replace(sanitized)
}