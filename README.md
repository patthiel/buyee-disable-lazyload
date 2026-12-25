# Buyee Disable Lazyloading

This simple Firefox plugin disables thumbnail lazyloading on Buyee.jp . I've found it helpful since buyee's CDN seems to deliver thumbnails noticeably slowly when requests are originating in the USA, mostly because edge cache misses have the requests going to or near origin.

## Installation:

In Firefox:

Open about:debugging#/runtime/this-firefox .

Click Load Temporary Add-on….

Select this file: buyee-disable-lazyload/manifest.json

Note: Temporary add-ons disappear when Firefox quits, so you'll need to repeat steps 3 and 4 after a restart.


## Pages in scope:

Buyee search pages: https://buyee.jp/item/search* are where the plugin runs for now.


## Future Features:

* I will submit this to Mozilla to become a signed add-on, for continuous installation. 

* I may disable lazyloading on product detail pages as well, but this is less of an issue than on browsing product tiles on category and search listing pages.


