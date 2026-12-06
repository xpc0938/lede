# WebDAV for LuCI

This package adds a JavaScript LuCI page, UCI configuration and a procd service
for the existing `gowebdav` package (`hacdias/webdav` 5.7.4). It does not replace
the backend. The package belongs in `package/lean/`, alongside the LuCI feed.

Select `CONFIG_PACKAGE_luci-app-webdav=y`; its dependencies include `gowebdav`
and `jshn`. The firmware workflow checks that both WebDAV packages remain
selected after `make defconfig`.

Open **Services → WebDAV**, select an interface, an existing shared directory,
port, username and password, then enable and save/apply. The default is disabled
and read only, with `/mnt` as the directory and `lan` as the interface. The
service binds only to that interface's IPv4 address, and refuses to start if
the directory, credentials or address are unavailable.

`/etc/config/webdav` is preserved across upgrades. The named section is
`config webdav 'main'`. Existing configurations with another schema need to be
migrated to the supplied format before use. Settings are translated to a
private JSON file under `/var/run/webdav/`; passwords are never passed in command
arguments. Service logs are available with `logread -e webdav`.
