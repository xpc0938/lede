'use strict';
'require view';
'require form';
'require uci';
'require rpc';
'require poll';
'require tools.widgets as widgets';

var getService = rpc.declare({
	object: 'service',
	method: 'list',
	params: ['name'],
	expect: { '': {} }
});

return view.extend({
	load: function() {
		return uci.load('webdav');
	},

	render: function() {
		var m, s, o;
		var status = E('p', {}, _('Checking service status…'));

		m = new form.Map('webdav', _('WebDAV'),
			_('Share a directory with authenticated WebDAV clients. The server listens on the IPv4 address of the selected interface.'));
		s = m.section(form.NamedSection, 'main', 'webdav', _('Settings'));
		s.addremove = false;

		o = s.option(form.Flag, 'enabled', _('Enable'));
		o.default = '0';
		o.rmempty = false;

		o = s.option(widgets.NetworkSelect, 'interface', _('Listen interface'));
		o.default = 'lan';
		o.multiple = false;
		o.nocreate = true;
		o.exclude = 'loopback';
		o.rmempty = false;

		o = s.option(form.Value, 'port', _('Port'));
		o.datatype = 'range(1, 65535)';
		o.default = '6065';
		o.rmempty = false;

		o = s.option(form.Value, 'directory', _('Shared directory'), _('Use an existing absolute directory path.'));
		o.default = '/mnt';
		o.rmempty = false;
		o.validate = function(section_id, value) {
			return value.charAt(0) === '/' || _('An absolute directory path is required.');
		};

		o = s.option(form.Value, 'username', _('Username'));
		o.default = 'admin';
		o.rmempty = false;
		o.validate = function(section_id, value) {
			return (value.length > 0 && value.indexOf(':') < 0 && value.indexOf('{env}') !== 0) || _('Enter a username without a colon or an environment reference.');
		};

		o = s.option(form.Value, 'password', _('Password'), _('Set a password before enabling the service.'));
		o.password = true;
		o.rmempty = false;
		o.retain = true;
		o.depends('enabled', '1');
		o.validate = function(section_id, value) {
			return (value.length > 0 && value.indexOf('{env}') !== 0) || _('A password is required.');
		};

		o = s.option(form.Flag, 'read_only', _('Read only'));
		o.default = '1';
		o.rmempty = false;

		return m.render().then(function(form) {
			poll.add(function() {
				return getService('webdav').then(function(result) {
					var instances = (result.webdav || {}).instances || {};
					var running = Object.keys(instances).some(function(name) {
						return instances[name].running;
					});
					status.textContent = running ? _('WebDAV is running') : _('WebDAV is not running');
				}).catch(function() {
					status.textContent = _('Unable to read service status');
				});
			}, 5);
			return E('div', {}, [status, form]);
		});
	}
});
