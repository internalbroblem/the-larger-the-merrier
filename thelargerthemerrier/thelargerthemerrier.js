var sanitized = window.location.href
if (sanitized.includes("&name=small")) {
 var sanitized = sanitized.replace("&name=small" ,  "&name=large")
 window.location.replace(sanitized)
} else if (sanitized.includes("&name=medium")) {
 var sanitized = sanitized.replace("&name=medium", "&name=large")
 window.location.replace(sanitized)
} else if (sanitized.includes("&name=360x360")) {
 var sanitized = sanitized.replace("&name=360x360", "&name=large")
 window.location.replace(sanitized)
} else {
// welp! cant be helped!
}