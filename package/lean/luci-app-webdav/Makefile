include $(TOPDIR)/rules.mk

LUCI_TITLE:=LuCI support for hacdias WebDAV
LUCI_DEPENDS:=+luci-base +gowebdav +jshn
PKG_LICENSE:=Apache-2.0

define Package/luci-app-webdav/conffiles
/etc/config/webdav
endef

include $(TOPDIR)/feeds/luci/luci.mk

# call BuildPackage - OpenWrt buildroot signature
