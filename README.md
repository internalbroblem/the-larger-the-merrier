Makes it so images viewed from twitter's image url (pbs.twimg.com) are in high resolution via modifying CND URLs to load in a larger version of an image when previewing. Works the same in Bluesky

# how does it work?

websites' media links specifies quality of a media through URL parameter, in this very case Twitter. one being ``small`` , ``medium`` ``large`` or any specified numeric image resolution like ``320x320``. these are often used for thumbnails and previewing.

# whats the issue then?

usually a user would right-click on a thumbnail image and open the preview tab, the issue is that the link leads to a low res version of the image, which is whatever the thumbnail is

the solution to set the image quality to high is to modify the url somewhere where it dictates the quality, you change it to where it assume it should be high quality.

# whats the point of this extension?

it automates the parameter modification while all you have to do is to redirect to the preview tab without any extra step.

# what platform does it support?

currently it supports: **X (formerly twitter)** and **Bluesky**

leave a suggestion or contribute to this project to add support to more platforms.

# is it available?

currently it is under review in firefox addons while chrome and other browsers are unsupported.

meanwhile you can download the xpi file to insert into your firefox browser.

# misc info

this is basically my first extension project which is just a simple project to begin with, expect bad coding in source code...
