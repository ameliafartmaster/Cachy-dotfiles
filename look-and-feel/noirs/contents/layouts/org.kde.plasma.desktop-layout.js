var plasma = getApiVersion(1);

var layout = {
    "desktops": [
        {
            "applets": [
            ],
            "config": {
                "/": {
                    "ItemGeometries-1536x864": "",
                    "ItemGeometries-1670x939": "",
                    "ItemGeometries-1920x1080": "",
                    "ItemGeometriesHorizontal": "",
                    "formfactor": "0",
                    "immutability": "1",
                    "lastScreen": "0",
                    "wallpaperplugin": "org.kde.image"
                },
                "/ConfigDialog": {
                    "DialogHeight": "540",
                    "DialogWidth": "857"
                },
                "/General": {
                    "iconSize": "2"
                },
                "/Wallpaper/org.kde.image/General": {
                    "FillMode": "0",
                    "Image": "file:///home/selicys/Pictures/Wallpapers/593841900887516243.jpeg",
                    "SlidePaths": "/,u,s,r,/,s,h,a,r,e,/,w,a,l,l,p,a,p,e,r,s,/"
                }
            },
            "wallpaperPlugin": "org.kde.image"
        }
    ],
    "panels": [
        {
            "alignment": "center",
            "applets": [
                {
                    "config": {
                        "/": {
                            "popupHeight": "524",
                            "popupWidth": "681"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "540",
                            "DialogWidth": "720"
                        },
                        "/General": {
                            "favoritesPortedToKAstats": "true",
                            "icon": "/home/selicys/Pictures/images/元をそのまま貼るほうが良かったんですかね…？一応作ってみました！.jpeg",
                            "menuLabel": "YURI",
                            "systemFavorites": "suspend\\,hibernate\\,reboot\\,shutdown"
                        },
                        "/Shortcuts": {
                            "global": "Alt+F1"
                        }
                    },
                    "plugin": "org.kde.plasma.kickoff"
                },
                {
                    "config": {
                    },
                    "plugin": "org.kde.plasma.pager"
                },
                {
                    "config": {
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "launchers": "preferred://filemanager,applications:kitty.desktop,applications:helium.desktop,applications:vesktop.desktop,applications:steam.desktop,applications:obsidian.desktop",
                            "unhideOnAttention": "false"
                        }
                    },
                    "plugin": "org.kde.plasma.icontasks"
                },
                {
                    "config": {
                    },
                    "plugin": "org.kde.plasma.marginsseparator"
                },
                {
                    "config": {
                    },
                    "plugin": "org.kde.plasma.systemtray"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "400",
                            "popupWidth": "560"
                        }
                    },
                    "plugin": "org.kde.plasma.digitalclock"
                },
                {
                    "config": {
                    },
                    "plugin": "org.kde.plasma.showdesktop"
                }
            ],
            "config": {
                "/": {
                    "formfactor": "2",
                    "immutability": "1",
                    "lastScreen": "0",
                    "wallpaperplugin": "org.kde.image"
                }
            },
            "floating": false,
            "floatingApplets": false,
            "height": 1.8888888888888888,
            "hiding": "autohide",
            "lengthMode": "fill",
            "location": "bottom",
            "maximumLength": 85.33333333333333,
            "minimumLength": 85.33333333333333,
            "offset": 0,
            "opacity": "translucent"
        },
        {
            "alignment": "left",
            "applets": [
                {
                    "config": {
                    },
                    "plugin": "org.kde.plasma.appmenu"
                }
            ],
            "config": {
                "/": {
                    "formfactor": "2",
                    "immutability": "1",
                    "lastScreen": "0",
                    "wallpaperplugin": "org.kde.image"
                }
            },
            "floating": true,
            "floatingApplets": false,
            "height": 1.7777777777777777,
            "hiding": "dodgewindows",
            "lengthMode": "fit",
            "location": "top",
            "maximumLength": 85.33333333333333,
            "minimumLength": 85.33333333333333,
            "offset": 0,
            "opacity": "adaptive"
        }
    ],
    "serializationFormatVersion": "1"
}
;

plasma.loadSerializedLayout(layout);
