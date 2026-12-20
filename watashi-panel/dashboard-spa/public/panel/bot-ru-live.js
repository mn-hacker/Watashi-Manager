(function () {
	var W = {
		notConnected: "\u0415\u0449\u0451 \u043d\u0435 \u043f\u043e\u0434\u043a\u043b\u044e\u0447\u0435\u043d\u043e",
		connected: "\u041f\u043e\u0434\u043a\u043b\u044e\u0447\u0435\u043d\u043e",
		failed: "\u042d\u0442\u043e \u043d\u0435 \u0441\u0440\u0430\u0431\u043e\u0442\u0430\u043b\u043e.",
		saved: "\u0421\u043e\u0445\u0440\u0430\u043d\u0435\u043d\u043e.",
		disconnected: "\u041e\u0442\u043a\u043b\u044e\u0447\u0435\u043d\u043e.",
		sendOk: "\u0421\u043e\u043e\u0431\u0449\u0435\u043d\u0438\u0435 \u043e\u0442\u043f\u0440\u0430\u0432\u043b\u0435\u043d\u043e.",
		loading: "\u0417\u0430\u0433\u0440\u0443\u0437\u043a\u0430...",
		noUsers: "\u041f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u0438 \u043d\u0435 \u043d\u0430\u0439\u0434\u0435\u043d\u044b.",
		noPanels: "\u041f\u0430\u043d\u0435\u043b\u0435\u0439 \u043f\u043e\u043a\u0430 \u043d\u0435\u0442.",
		noProducts: "\u041f\u0440\u043e\u0434\u0443\u043a\u0442\u043e\u0432 \u043f\u043e\u043a\u0430 \u043d\u0435\u0442.",
		noOrders: "\u0417\u0430\u043a\u0430\u0437\u043e\u0432 \u043f\u043e\u043a\u0430 \u043d\u0435\u0442.",
		noPayments: "\u041f\u043b\u0430\u0442\u0435\u0436\u0435\u0439 \u043f\u043e\u043a\u0430 \u043d\u0435\u0442.",
		noDiscounts: "\u0421\u043a\u0438\u0434\u043e\u043a \u043f\u043e\u043a\u0430 \u043d\u0435\u0442.",
		noServices: "\u0421\u0435\u0440\u0432\u0438\u0441\u043e\u0432 \u043f\u043e\u043a\u0430 \u043d\u0435\u0442.",
		noCancels: "\u0417\u0430\u043f\u0440\u043e\u0441\u043e\u0432 \u043d\u0430 \u043e\u0442\u043c\u0435\u043d\u0443 \u043f\u043e\u043a\u0430 \u043d\u0435\u0442.",
		noInbounds: "\u0418\u043d\u0431\u0430\u0443\u043d\u0434\u044b \u043d\u0435 \u043d\u0430\u0439\u0434\u0435\u043d\u044b.",
		noBackups: "\u0420\u0435\u0437\u0435\u0440\u0432\u043d\u044b\u0445 \u043a\u043e\u043f\u0438\u0439 \u043f\u043e\u043a\u0430 \u043d\u0435\u0442.",
		noCrons: "\u0417\u0430\u0434\u0430\u0447 cron \u043d\u0435\u0442.",
		noDomains: "\u041a\u043e\u043d\u0444\u0438\u0433\u0443\u0440\u0430\u0446\u0438\u0438 \u0432\u0435\u0431-\u0441\u0435\u0440\u0432\u0435\u0440\u0430 \u043d\u0435 \u043d\u0430\u0439\u0434\u0435\u043d\u044b.",
		noCategories: "\u041a\u0430\u0442\u0435\u0433\u043e\u0440\u0438\u0439 \u043f\u043e\u043a\u0430 \u043d\u0435\u0442.",
		noXui: "\u041f\u0430\u043d\u0435\u043b\u0435\u0439 X-UI \u043f\u043e\u043a\u0430 \u043d\u0435\u0442.",
		noKeyboard: "\u041a\u043b\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u0430 \u043f\u0443\u0441\u0442\u0430.",
		needBoth: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 ID \u0447\u0430\u0442\u0430 \u0438 \u0441\u043e\u043e\u0431\u0449\u0435\u043d\u0438\u0435.",
		connectedFirst: "\u0421\u043d\u0430\u0447\u0430\u043b\u0430 \u043f\u043e\u0434\u043a\u043b\u044e\u0447\u0438\u0442\u0435 \u0431\u043e\u0442\u0430.",
		installedOff: "\u0423\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d \u043d\u0430 \u044d\u0442\u043e\u043c \u0441\u0435\u0440\u0432\u0435\u0440\u0435 (\u043e\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d)",
		installedOn: "\u0423\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d \u0438 \u0440\u0430\u0431\u043e\u0442\u0430\u0435\u0442 \u043d\u0430 \u044d\u0442\u043e\u043c \u0441\u0435\u0440\u0432\u0435\u0440\u0435",
		notInstalled: "\u041d\u0435 \u0443\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d \u043d\u0430 \u044d\u0442\u043e\u043c \u0441\u0435\u0440\u0432\u0435\u0440\u0435",
		removed: "\u0423\u0434\u0430\u043b\u0435\u043d\u043e.",
		ok: "\u0413\u043e\u0442\u043e\u0432\u043e.",
		cancel: "\u041e\u0442\u043c\u0435\u043d\u0430",
		close: "\u0417\u0430\u043a\u0440\u044b\u0442\u044c",
		confirm: "\u041f\u043e\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044c",
		prev: "\u041d\u0430\u0437\u0430\u0434",
		next: "\u0414\u0430\u043b\u0435\u0435",
		range: "{from}\u2013{to} \u0438\u0437 {total}",
		perPage: "\u0421\u0442\u0440\u043e\u043a \u043d\u0430 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0435",
		block: "\u0417\u0430\u0431\u043b\u043e\u043a\u0438\u0440\u043e\u0432\u0430\u0442\u044c",
		unblock: "\u0420\u0430\u0437\u0431\u043b\u043e\u043a\u0438\u0440\u043e\u0432\u0430\u0442\u044c",
		balance: "\u0411\u0430\u043b\u0430\u043d\u0441",
		message: "\u0421\u043e\u043e\u0431\u0449\u0435\u043d\u0438\u0435",
		details: "\u041f\u043e\u0434\u0440\u043e\u0431\u043d\u043e\u0441\u0442\u0438",
		yes: "\u0414\u0430",
		no: "\u041d\u0435\u0442",
		amount: "\u0421\u0443\u043c\u043c\u0430",
		days: "\u0414\u043d\u0438",
		percentage: "\u041f\u0440\u043e\u0446\u0435\u043d\u0442",
		testCount: "\u041a\u043e\u043b-\u0432\u043e \u0442\u0435\u0441\u0442\u043e\u0432",
		balanceAdd: "\u041f\u043e\u043f\u043e\u043b\u043d\u0438\u0442\u044c \u0431\u0430\u043b\u0430\u043d\u0441",
		balanceSub: "\u0421\u043f\u0438\u0441\u0430\u0442\u044c \u0441 \u0431\u0430\u043b\u0430\u043d\u0441\u0430",
		balanceSet: "\u0423\u0441\u0442\u0430\u043d\u043e\u0432\u0438\u0442\u044c \u0431\u0430\u043b\u0430\u043d\u0441",
		zeroBalance: "\u041e\u0431\u043d\u0443\u043b\u0438\u0442\u044c \u0431\u0430\u043b\u0430\u043d\u0441",
		wallet: "\u041a\u043e\u0448\u0435\u043b\u0451\u043a",
		account: "\u0410\u043a\u043a\u0430\u0443\u043d\u0442",
		agency: "\u0410\u0433\u0435\u043d\u0442\u0441\u0442\u0432\u043e",
		security: "\u041f\u043e\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043d\u0438\u0435 \u0438 \u043b\u0438\u043c\u0438\u0442\u044b",
		other: "\u041f\u0440\u043e\u0447\u0435\u0435",
		verify: "\u041f\u043e\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044c",
		unverify: "\u0421\u043d\u044f\u0442\u044c \u043f\u043e\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043d\u0438\u0435",
		makeAgent: "\u0421\u0434\u0435\u043b\u0430\u0442\u044c \u0430\u0433\u0435\u043d\u0442\u043e\u043c",
		removeAgent: "\u0423\u0431\u0440\u0430\u0442\u044c \u0430\u0433\u0435\u043d\u0442\u0441\u0442\u0432\u043e",
		agentExpire: "\u0423\u0441\u0442\u0430\u043d\u043e\u0432\u0438\u0442\u044c \u0441\u0440\u043e\u043a \u0430\u0433\u0435\u043d\u0442\u0441\u0442\u0432\u0430",
		agentMax: "\u0423\u0441\u0442\u0430\u043d\u043e\u0432\u0438\u0442\u044c \u043b\u0438\u043c\u0438\u0442 \u043f\u043e\u043a\u0443\u043f\u043e\u043a \u0430\u0433\u0435\u043d\u0442\u0441\u0442\u0432\u0430",
		discountPct: "\u0423\u0441\u0442\u0430\u043d\u043e\u0432\u0438\u0442\u044c \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0441\u043a\u0438\u0434\u043a\u0438",
		limitTest: "\u0423\u0441\u0442\u0430\u043d\u043e\u0432\u0438\u0442\u044c \u043b\u0438\u043c\u0438\u0442 \u0442\u0435\u0441\u0442\u0430",
		cronNotif: "\u041f\u0435\u0440\u0435\u043a\u043b\u044e\u0447\u0438\u0442\u044c \u0443\u0432\u0435\u0434\u043e\u043c\u043b\u0435\u043d\u0438\u044f cron",
		cardPay: "\u041f\u0435\u0440\u0435\u043a\u043b\u044e\u0447\u0438\u0442\u044c \u043e\u043f\u043b\u0430\u0442\u0443 \u043a\u0430\u0440\u0442\u043e\u0439",
		resetAff: "\u0421\u0431\u0440\u043e\u0441\u0438\u0442\u044c \u0440\u0435\u0444\u0435\u0440\u0430\u043b\u043e\u0432",
		edit: "\u0418\u0437\u043c\u0435\u043d\u0438\u0442\u044c",
		del: "\u0423\u0434\u0430\u043b\u0438\u0442\u044c",
		remove: "\u0423\u0434\u0430\u043b\u0438\u0442\u044c",
		addButton: "\u0414\u043e\u0431\u0430\u0432\u0438\u0442\u044c \u043a\u043d\u043e\u043f\u043a\u0443",
		removeRow: "\u0423\u0434\u0430\u043b\u0438\u0442\u044c \u0440\u044f\u0434",
		kbText: "\u0422\u0435\u043a\u0441\u0442 \u043a\u043d\u043e\u043f\u043a\u0438",
		yesRemove: "\u0423\u0434\u0430\u043b\u0438\u0442\u044c \u044d\u0442\u043e\u0442 \u044d\u043b\u0435\u043c\u0435\u043d\u0442?",
		all: "\u0412\u0441\u0435",
		waiting: "\u041e\u0436\u0438\u0434\u0430\u043d\u0438\u0435",
		paid: "\u041e\u043f\u043b\u0430\u0447\u0435\u043d\u043e",
		failedPay: "\u041e\u0448\u0438\u0431\u043a\u0430",
		active: "\u0410\u043a\u0442\u0438\u0432\u043d\u044b\u0439",
		disabled: "\u041e\u0442\u043a\u043b\u044e\u0447\u0435\u043d\u043e",
		copied: "\u0421\u043a\u043e\u043f\u0438\u0440\u043e\u0432\u0430\u043d\u043e.",
		importSql: "\u0421\u043d\u0430\u0447\u0430\u043b\u0430 \u0432\u0441\u0442\u0430\u0432\u044c\u0442\u0435 \u0441\u043e\u0434\u0435\u0440\u0436\u0438\u043c\u043e\u0435 SQL \u0438\u043b\u0438 \u0432\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u0444\u0430\u0439\u043b.",
		confirmImport: "\u0418\u043c\u043f\u043e\u0440\u0442 \u044d\u0442\u043e\u0439 \u043a\u043e\u043f\u0438\u0438 \u0437\u0430\u043c\u0435\u043d\u0438\u0442 \u0442\u0435\u043a\u0443\u0449\u0438\u0435 \u0434\u0430\u043d\u043d\u044b\u0435 \u0431\u0430\u0437\u044b \u0434\u0430\u043d\u043d\u044b\u0445. \u041f\u0440\u043e\u0434\u043e\u043b\u0436\u0438\u0442\u044c?",
		confirmUpdate: "\u041e\u0431\u043d\u043e\u0432\u0438\u0442\u044c \u0444\u0430\u0439\u043b\u044b \u0431\u043e\u0442\u0430 \u0441 GitHub? config.php, API-\u043a\u043b\u044e\u0447 \u0438 \u0440\u0435\u0437\u0435\u0440\u0432\u043d\u044b\u0435 \u043a\u043e\u043f\u0438\u0438 \u0441\u043e\u0445\u0440\u0430\u043d\u044f\u0442\u0441\u044f.",
		confirmUpdateRelease: "\u041e\u0431\u043d\u043e\u0432\u0438\u0442\u044c \u0431\u043e\u0442\u0430 \u0434\u043e \u043f\u043e\u0441\u043b\u0435\u0434\u043d\u0435\u0433\u043e \u0440\u0435\u043b\u0438\u0437\u0430 GitHub? config.php, API-\u043a\u043b\u044e\u0447 \u0438 \u0440\u0435\u0437\u0435\u0440\u0432\u043d\u044b\u0435 \u043a\u043e\u043f\u0438\u0438 \u0441\u043e\u0445\u0440\u0430\u043d\u044f\u0442\u0441\u044f.",
		confirmRemoveFiles: "\u0423\u0434\u0430\u043b\u0438\u0442\u044c \u0444\u0430\u0439\u043b\u044b \u0431\u043e\u0442\u0430 \u0441 \u044d\u0442\u043e\u0433\u043e \u0441\u0435\u0440\u0432\u0435\u0440\u0430? \u0411\u0430\u0437\u0430 \u0434\u0430\u043d\u043d\u044b\u0445 \u043e\u0441\u0442\u0430\u043d\u0435\u0442\u0441\u044f.",
		confirmRemoveAll: "\u0423\u0434\u0430\u043b\u0438\u0442\u044c \u0444\u0430\u0439\u043b\u044b \u0431\u043e\u0442\u0430 \u0418 \u0431\u0430\u0437\u0443 \u0434\u0430\u043d\u043d\u044b\u0445? \u042d\u0442\u043e \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435 \u043d\u0435\u043e\u0431\u0440\u0430\u0442\u0438\u043c\u043e.",
		confirmSsl: "\u041f\u0440\u043e\u0434\u043b\u0438\u0442\u044c SSL-\u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442 \u0441\u0435\u0439\u0447\u0430\u0441?",
		confirmDomainRemove: "\u0423\u0434\u0430\u043b\u0438\u0442\u044c \u0434\u043e\u043c\u0435\u043d \u0438\u0437 \u0431\u043e\u0442\u0430 \u0438 \u043a\u043e\u043d\u0444\u0438\u0433\u0443\u0440\u0430\u0446\u0438\u0438 \u0432\u0435\u0431-\u0441\u0435\u0440\u0432\u0435\u0440\u0430?",
		confirmUninstall: "\u0423\u0434\u0430\u043b\u0438\u0442\u044c \u0444\u0430\u0439\u043b\u044b \u0431\u043e\u0442\u0430 \u0438 \u0435\u0433\u043e \u0441\u043b\u0443\u0436\u0431\u0443 \u0441 \u044d\u0442\u043e\u0433\u043e \u0441\u0435\u0440\u0432\u0435\u0440\u0430? \u0411\u0430\u0437\u0430 \u0434\u0430\u043d\u043d\u044b\u0445 \u043e\u0441\u0442\u0430\u043d\u0435\u0442\u0441\u044f.",
		confirmDeleteUser: "\u0423\u0434\u0430\u043b\u0438\u0442\u044c \u044d\u0442\u043e\u0433\u043e \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044f?",
		confirmDeleteInvoice: "\u0423\u0434\u0430\u043b\u0438\u0442\u044c \u044d\u0442\u043e\u0442 \u0437\u0430\u043a\u0430\u0437?",
		confirmDeleteService: "\u0423\u0434\u0430\u043b\u0438\u0442\u044c \u044d\u0442\u043e\u0442 \u0441\u0435\u0440\u0432\u0438\u0441?",
		confirmDeleteCancel: "\u0423\u0434\u0430\u043b\u0438\u0442\u044c \u044d\u0442\u043e\u0442 \u0437\u0430\u043f\u0440\u043e\u0441 \u043d\u0430 \u043e\u0442\u043c\u0435\u043d\u0443?",
		confirmResetKb: "\u0421\u0431\u0440\u043e\u0441\u0438\u0442\u044c \u043e\u0441\u043d\u043e\u0432\u043d\u0443\u044e \u043a\u043b\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u0443 \u043f\u043e \u0443\u043c\u043e\u043b\u0447\u0430\u043d\u0438\u044e?",
		confirmZero: "\u041e\u0431\u043d\u0443\u043b\u0438\u0442\u044c \u0431\u0430\u043b\u0430\u043d\u0441 \u044d\u0442\u043e\u0433\u043e \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044f?",
		confirmResetAff: "\u0421\u0431\u0440\u043e\u0441\u0438\u0442\u044c \u0440\u0435\u0444\u0435\u0440\u0430\u043b\u043e\u0432 \u044d\u0442\u043e\u0433\u043e \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044f?",
		confirmCron: "\u0423\u0434\u0430\u043b\u0438\u0442\u044c \u044d\u0442\u0443 \u0437\u0430\u0434\u0430\u0447\u0443 cron?",
		confirmBackup: "\u0423\u0434\u0430\u043b\u0438\u0442\u044c \u044d\u0442\u0443 \u0440\u0435\u0437\u0435\u0440\u0432\u043d\u0443\u044e \u043a\u043e\u043f\u0438\u044e?",
		confirmSite: "\u0423\u0434\u0430\u043b\u0438\u0442\u044c \u044d\u0442\u0443 \u043a\u043e\u043d\u0444\u0438\u0433\u0443\u0440\u0430\u0446\u0438\u044e \u0432\u0435\u0431-\u0441\u0435\u0440\u0432\u0435\u0440\u0430?",
		confirmCategory: "\u0423\u0434\u0430\u043b\u0438\u0442\u044c \u044d\u0442\u0443 \u043a\u0430\u0442\u0435\u0433\u043e\u0440\u0438\u044e?",
		confirmBlock: "\u0417\u0430\u0431\u043b\u043e\u043a\u0438\u0440\u043e\u0432\u0430\u0442\u044c \u044d\u0442\u043e\u0433\u043e \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044f?",
		confirmUnblock: "\u0420\u0430\u0437\u0431\u043b\u043e\u043a\u0438\u0440\u043e\u0432\u0430\u0442\u044c \u044d\u0442\u043e\u0433\u043e \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044f?",
		backupSent: "\u0420\u0435\u0437\u0435\u0440\u0432\u043d\u0430\u044f \u043a\u043e\u043f\u0438\u044f \u0441\u043e\u0437\u0434\u0430\u043d\u0430 \u0438 \u043e\u0442\u043f\u0440\u0430\u0432\u043b\u0435\u043d\u0430.",
		imported: "\u0420\u0435\u0437\u0435\u0440\u0432\u043d\u0430\u044f \u043a\u043e\u043f\u0438\u044f \u0438\u043c\u043f\u043e\u0440\u0442\u0438\u0440\u043e\u0432\u0430\u043d\u0430."
	};
	var CSRF = "";
	function $(id) { return document.getElementById(id); }
	function esc(s) {
		return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
			return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
		});
	}
	function num(v) { return '<span dir="ltr">' + esc(v == null || v === '' ? '—' : v) + '</span>'; }
	function post(url, body) {
		var opts = {
			method: 'POST', credentials: 'same-origin',
			headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'fetch', 'Accept': 'application/json', 'X-CSRFToken': CSRF },
			body: JSON.stringify(body || {})
		};
		var run = window.wsPost ? window.wsPost(url, opts) : fetch(url, opts);
		return run.then(function (res) { return res.json().catch(function () { return {}; }); });
	}
	function get(url) {
		return fetch(url, { credentials: 'same-origin', headers: { 'Accept': 'application/json', 'X-Requested-With': 'fetch' } })
			.then(function (res) { return res.json().catch(function () { return {}; }); });
	}
	function note(el, text, kind) { if (!el) { return; } el.textContent = text || ''; el.className = 'bt-note' + (kind ? ' ' + kind : ''); }
	function connected() { return !!window.__btConnected; }
	function act(name, extra) {
		var body = extra || {};
		body.action = name;
		return post(wsApi('bot/action'), body);
	}
	function msgOf(r, fallback) {
		if (!r) { return fallback || W.failed; }
		if (r.ok === false && !r.status) { return r.msg || fallback || W.failed; }
		if (r.status === false) { return r.msg || fallback || W.failed; }
		return (r.msg && r.msg !== 'ok' && r.msg !== 'Done' && r.msg !== 'Saved') ? r.msg : (fallback || W.ok);
	}
	function good(r) { return !!r && (r.ok === true || r.status === true); }
	function objOf(r) { return (r && (r.obj || r)) || {}; }

	/* ---------- own dialog (never the browser prompt/confirm) ---------- */
	function fieldHtml(f) {
		if (f.type === 'html') { return f.html || ''; }
		var label = f.label ? '<label>' + esc(f.label) + '</label>' : '';
		var full = f.full ? ' full' : '';
		var dir = f.dir || 'auto';
		if (f.type === 'select') {
			var opts = f.options || [];
			if (opts.length && opts.length <= 4 && f.segmented !== false) {
				var cur = String(f.value == null ? opts[0].value : f.value);
				return '<div class="bt-field' + full + '">' + label + '<div class="bt-seg" role="radiogroup" data-bt-seg>' + opts.map(function (o) {
					var on = String(o.value) === cur;
					return '<button type="button" role="radio" aria-checked="' + (on ? 'true' : 'false') + '" class="bt-seg-btn' + (on ? ' on' : '') + '" data-seg-val="' + esc(o.value) + '">' + esc(o.label) + '</button>';
				}).join('') + '<input type="hidden" data-f="' + esc(f.key) + '" value="' + esc(cur) + '"></div></div>';
			}
			return '<div class="bt-field' + full + '">' + label + '<select data-f="' + esc(f.key) + '">' + opts.map(function (o) {
				return '<option value="' + esc(o.value) + '"' + (String(o.value) === String(f.value == null ? '' : f.value) ? ' selected' : '') + '>' + esc(o.label) + '</option>';
			}).join('') + '</select></div>';
		}
		if (f.type === 'textarea') {
			return '<div class="bt-field' + full + '">' + label + '<textarea rows="' + (f.rows || 4) + '" data-f="' + esc(f.key) + '" dir="' + dir + '" placeholder="' + esc(f.placeholder || '') + '">' + esc(f.value == null ? '' : f.value) + '</textarea></div>';
		}
		if (f.type === 'checkbox') {
			return '<label class="bt-check"><input type="checkbox" data-f="' + esc(f.key) + '"' + (f.value ? ' checked' : '') + '> <span>' + esc(f.label || '') + '</span></label>';
		}
		return '<div class="bt-field' + full + '">' + label + '<input type="' + (f.type || 'text') + '" data-f="' + esc(f.key) + '" value="' + esc(f.value == null ? '' : f.value) + '" dir="' + dir + '" placeholder="' + esc(f.placeholder || '') + '"></div>';
	}
	function btDialog(opts) {
		return new Promise(function (resolve) {
			var ov = document.createElement('div');
			ov.className = 'bt-modal-ov';
			var fields = opts.fields || [];
			var html = '<div class="bt-modal' + (opts.wide ? ' wide' : '') + '" role="dialog" aria-modal="true">' +
				'<div class="bt-modal-head"><span>' + (opts.icon ? '<i class="' + esc(opts.icon) + '"></i>' : '') + esc(opts.title || '') + '</span>' +
				'<button type="button" class="bt-modal-x" data-bt-x aria-label="' + esc(W.close) + '"><i class="fa-solid fa-xmark"></i></button></div>' +
				'<div class="bt-modal-body">' + (opts.html || '') + fields.map(fieldHtml).join('') + '</div>' +
				'<div class="bt-modal-foot"><div class="bt-note" data-bt-msg></div>' +
				(opts.cancel === false ? '' : '<button type="button" class="bt-btn" data-bt-x>' + esc(opts.cancelText || W.cancel) + '</button>') +
				(opts.ok === false ? '' : '<button type="button" class="bt-btn ' + (opts.danger ? 'danger' : 'green') + '" data-bt-ok>' + esc(opts.okText || W.confirm) + '</button>') +
				'</div></div>';
			ov.innerHTML = html;
			document.body.appendChild(ov);
			var closed = false;
			function close(val) {
				if (closed) { return; }
				closed = true;
				document.removeEventListener('keydown', onKey);
				if (ov.parentNode) { ov.parentNode.removeChild(ov); }
				resolve(val);
			}
			function onKey(e) {
				if (e.key === 'Escape') { close(null); }
				if (e.key === 'Enter' && e.target && e.target.tagName !== 'TEXTAREA' && e.target.tagName !== 'BUTTON' && !(e.target.closest && e.target.closest('[data-bt-ok]'))) {
					var okBtn = ov.querySelector('[data-bt-ok]');
					if (okBtn) { okBtn.click(); }
				}
			}
			document.addEventListener('keydown', onKey);
			ov.addEventListener('click', function (e) {
				if (e.target === ov || (e.target.closest && e.target.closest('[data-bt-x]'))) { close(null); }
			});
			ov.querySelectorAll('[data-bt-seg]').forEach(function (seg) {
				seg.addEventListener('click', function (e) {
					var b = e.target.closest ? e.target.closest('[data-seg-val]') : null;
					if (!b || !seg.contains(b)) { return; }
					seg.querySelectorAll('[data-seg-val]').forEach(function (x) {
						var on = x === b;
						x.classList.toggle('on', on);
						x.setAttribute('aria-checked', on ? 'true' : 'false');
					});
					var inp = seg.querySelector('input[data-f]');
					if (inp) { inp.value = b.getAttribute('data-seg-val'); }
				});
			});
			var okBtn = ov.querySelector('[data-bt-ok]');
			if (okBtn) {
				okBtn.addEventListener('click', function () {
					if (fields.length) {
						var out = {};
						fields.forEach(function (f) {
							var el = ov.querySelector('[data-f="' + f.key + '"]');
							if (!el) { return; }
							out[f.key] = f.type === 'checkbox' ? el.checked : el.value;
						});
						close(out);
					} else {
						close(true);
					}
				});
			}
			if (opts.ready) { opts.ready(ov, close, ov.querySelector('[data-bt-msg]')); }
			var first = ov.querySelector('.bt-modal-body input, .bt-modal-body textarea, .bt-modal-body select');
			if (first) { setTimeout(function () { first.focus(); }, 40); }
		});
	}
	function btConfirm(title, text, danger) {
		return btDialog({ title: title, icon: danger ? 'fa-solid fa-triangle-exclamation' : 'fa-solid fa-circle-question', html: '<p class="bt-modal-text">' + esc(text) + '</p>', danger: !!danger });
	}
	function btPrompt(title, fields, okText) {
		return btDialog({ title: title, icon: 'fa-solid fa-pen', fields: fields, okText: okText || W.confirm });
	}
	function modalNote(el, text, kind) { if (!el) { return; } el.textContent = text || ''; el.className = 'bt-note' + (kind ? ' ' + kind : ''); }

	/* ---------- pagination (same behaviour as the users page) ---------- */
	var PG = {};
	function pg(name, load) {
		if (!PG[name]) { PG[name] = { page: 1, limit: 25, total: 0 }; }
		PG[name].load = load;
		return PG[name];
	}
	function pageList(cur, total) {
		var out = [];
		for (var i = 1; i <= total; i++) {
			if (i === 1 || i === total || Math.abs(i - cur) <= 2) { out.push(i); }
			else if (out[out.length - 1] !== '…') { out.push('…'); }
		}
		return out;
	}
	function drawPager(elId, name) {
		var st = PG[name], box = $(elId);
		if (!box) { return; }
		if (!st.total) { box.innerHTML = ''; return; }
		var pages = Math.max(1, Math.ceil(st.total / st.limit));
		if (st.page > pages) { st.page = pages; }
		var from = (st.page - 1) * st.limit + 1, to = Math.min(st.total, st.page * st.limit);
		var h = '<span class="bt-pg-info">' + esc(W.range.replace('{from}', from).replace('{to}', to).replace('{total}', st.total)) + '</span>';
		h += '<select class="bt-pg-size" data-pg-size="' + name + '" aria-label="' + esc(W.perPage) + '">' + [10, 25, 50, 100].map(function (n) {
			return '<option value="' + n + '"' + (n === st.limit ? ' selected' : '') + '>' + n + '</option>';
		}).join('') + '</select>';
		h += '<div class="bt-pg-nav">';
		h += '<button type="button" class="bt-pg-btn" data-pg-go="' + name + '" data-page="' + (st.page - 1) + '"' + (st.page <= 1 ? ' disabled' : '') + '>' + esc(W.prev) + '</button>';
		pageList(st.page, pages).forEach(function (p) {
			if (p === '…') { h += '<span class="bt-pg-dots">…</span>'; return; }
			h += '<button type="button" class="bt-pg-btn' + (p === st.page ? ' on' : '') + '" data-pg-go="' + name + '" data-page="' + p + '">' + p + '</button>';
		});
		h += '<button type="button" class="bt-pg-btn" data-pg-go="' + name + '" data-page="' + (st.page + 1) + '"' + (st.page >= pages ? ' disabled' : '') + '>' + esc(W.next) + '</button>';
		h += '</div>';
		box.innerHTML = h;
	}
	document.addEventListener('click', function (ev) {
		var g = ev.target.closest ? ev.target.closest('[data-pg-go]') : null;
		if (!g || g.disabled) { return; }
		var st = PG[g.getAttribute('data-pg-go')];
		if (!st || !st.load) { return; }
		var p = parseInt(g.getAttribute('data-page'), 10);
		if (isNaN(p) || p < 1) { return; }
		st.page = p;
		st.load();
	});
	document.addEventListener('change', function (ev) {
		var s = ev.target.closest ? ev.target.closest('[data-pg-size]') : null;
		if (!s) { return; }
		var st = PG[s.getAttribute('data-pg-size')];
		if (!st || !st.load) { return; }
		st.limit = parseInt(s.value, 10) || 25;
		st.page = 1;
		st.load();
	});

	/* ---------- connection and install ---------- */
	function setPill(on, bad) {
		var pill = $('btPillTop');
		pill.className = 'bt-pill' + (on ? ' on' : (bad ? ' bad' : ''));
		pill.querySelector('span').textContent = on ? W.connected : W.notConnected;
	}
	function showManage(on) {
		$('btManage').classList.toggle('bt-hidden', !on);
		$('btInstallCard').classList.toggle('bt-hidden', on);
	}
	function drawLocal(local, state) {
		var pill = $('btLocalPill');
		if (local && local.installed) {
			pill.className = 'bt-pill' + (local.running ? ' on' : ' bad');
			pill.querySelector('span').textContent = local.running ? W.installedOn : W.installedOff;
			$('btUninstall').classList.remove('bt-hidden');
			note($('btLocalNote'), local.dir + (local.port ? ' :' + local.port : ''), '');
		} else {
			pill.className = 'bt-pill';
			pill.querySelector('span').textContent = W.notInstalled;
			$('btUninstall').classList.add('bt-hidden');
		}
	}
	function fillState(s) {
		if (!s) { return; }
		window.__btConnected = !!s.token_set;
		$('btUrl').value = s.url || '';
		$('btToken2').value = '';
		if (s.token_set) {
			$('btToken2').placeholder = s.token_hint || '••••••••';
			$('btTokenHint').textContent = "\u0422\u043e\u043a\u0435\u043d \u0441\u043e\u0445\u0440\u0430\u043d\u0451\u043d";
			$('btOff').classList.remove('bt-hidden');
		} else {
			$('btOff').classList.add('bt-hidden');
		}
		setPill(!!s.token_set, false);
		showManage(!!s.token_set);
		if (s.token_set) { loadAll(); }
	}
	function installCommon(prefix) {
		return {
			bot_token: $(prefix + 'Token').value.trim(),
			admin_id: $(prefix + 'AdminId').value.trim(),
			public_url: $(prefix + 'PublicUrl').value.trim()
		};
	}
	function runInstall(mode, payload, btn, noteEl) {
		if (btn) { btn.disabled = true; }
		note(noteEl, W.loading, '');
		post(wsApi('bot/install'), payload).then(function (r) {
			if (btn) { btn.disabled = false; }
			if (good(r)) {
				note(noteEl, r.msg || W.ok, 'ok');
				if (r.state) { fillState(r.state); }
				if (r.local) { drawLocal(r.local, r.state); }
				if (r.warnings && r.warnings.length) { note(noteEl, r.msg + ' — ' + r.warnings.join(' ; '), 'ok'); }
				loadStatus();
			} else {
				note(noteEl, msgOf(r), 'bad');
			}
		}).catch(function () { if (btn) { btn.disabled = false; } note(noteEl, W.failed, 'bad'); });
	}
	$('btModeTabs').addEventListener('click', function (ev) {
		var t = ev.target.closest('[data-mode]');
		if (!t) { return; }
		var mode = t.getAttribute('data-mode');
		Array.prototype.forEach.call(document.querySelectorAll('#btModeTabs .bt-tab'), function (b) {
			b.classList.toggle('on', b === t);
		});
		Array.prototype.forEach.call(document.querySelectorAll('.bt-pane'), function (p) {
			p.classList.toggle('bt-hidden', p.id !== 'btPane-' + mode);
		});
	});
	var btPanelDb = null;
	function applyDbAuto() {
		var manual = $('btDbManual').checked;
		var auto = !manual && !!(btPanelDb && btPanelDb.has_pass);
		$('btDbHost').disabled = auto;
		$('btDbUser').disabled = auto;
		$('btDbPass').disabled = auto;
		if (auto) {
			$('btDbHost').value = btPanelDb.host || 'localhost';
			$('btDbUser').value = btPanelDb.user || '';
			$('btDbPass').value = '••••••••';
			$('btDbHint').textContent = "\u0418\u0437 \u043d\u0430\u0441\u0442\u0440\u043e\u0435\u043a \u043f\u0430\u043d\u0435\u043b\u0438";
		} else if (!manual) {
			$('btDbHost').value = 'localhost';
			$('btDbUser').value = 'root';
			$('btDbPass').value = '';
			$('btDbHint').textContent = '';
		} else if ($('btDbPass').value === '••••••••') {
			$('btDbPass').value = '';
		}
	}
	$('btDbManual').addEventListener('change', applyDbAuto);
	applyDbAuto();
	$('btInstallLocal').addEventListener('click', function () {
		var p = installCommon('bt');
		var manual = $('btDbManual').checked;
		var auto = !manual && !!(btPanelDb && btPanelDb.has_pass);
		p.mode = 'local';
		p.install_dir = $('btInstallDir').value.trim();
		p.web_port = $('btWebPort').value.trim();
		p.db_name = $('btDbName').value.trim();
		if (auto) {
			p.db_auto = '1';
		} else {
			p.db_auto = '0';
			p.db_host = $('btDbHost').value.trim();
			p.db_user = $('btDbUser').value.trim();
			p.db_pass = $('btDbPass').value;
		}
		runInstall('local', p, this, $('btLocalNote'));
	});
	$('btInstallSsh').addEventListener('click', function () {
		var p = installCommon('btSsh');
		p.mode = 'ssh';
		p.ssh_host = $('btSshHost').value.trim(); p.ssh_port = $('btSshPort').value.trim();
		p.ssh_user = $('btSshUser').value.trim(); p.ssh_pass = $('btSshPass').value; p.ssh_key = $('btSshKey').value.trim();
		p.install_dir = $('btSshDir').value.trim(); p.web_port = $('btSshWebPort').value.trim();
		p.db_host = $('btSshDbHost').value.trim(); p.db_name = $('btSshDbName').value.trim();
		p.db_user = $('btSshDbUser').value.trim(); p.db_pass = $('btSshDbPass').value;
		runInstall('ssh', p, this, $('btSshNote'));
	});
	$('btInstallFtp').addEventListener('click', function () {
		var p = installCommon('btFtp');
		p.mode = 'ftp';
		p.ftp_host = $('btFtpHost').value.trim(); p.ftp_port = $('btFtpPort').value.trim();
		p.ftp_user = $('btFtpUser').value.trim(); p.ftp_pass = $('btFtpPass').value; p.ftp_dir = $('btFtpDir').value.trim();
		p.db_host = $('btFtpDbHost').value.trim(); p.db_name = $('btFtpDbName').value.trim();
		p.db_user = $('btFtpDbUser').value.trim(); p.db_pass = $('btFtpDbPass').value;
		runInstall('ftp', p, this, $('btFtpNote'));
	});
	$('btUninstall').addEventListener('click', function () {
		btConfirm("\u0423\u0434\u0430\u043b\u0438\u0442\u044c \u043b\u043e\u043a\u0430\u043b\u044c\u043d\u0443\u044e \u0443\u0441\u0442\u0430\u043d\u043e\u0432\u043a\u0443", W.confirmUninstall, true).then(function (ok) {
			if (!ok) { return; }
			post(wsApi('bot/uninstall'), {}).then(function (r) {
				if (good(r)) { note($('btLocalNote'), W.removed, 'ok'); if (r.local) { drawLocal(r.local, r.state); } if (r.state) { fillState(r.state); } }
				else { note($('btLocalNote'), msgOf(r), 'bad'); }
			});
		});
	});
	$('btSave').addEventListener('click', function () {
		note($('btNote'), W.loading, '');
		post(wsApi('bot/save'), { url: $('btUrl').value.trim(), token: $('btToken2').value.trim() }).then(function (r) {
			if (good(r)) { fillState(r); note($('btNote'), r.msg || W.saved, 'ok'); }
			else { note($('btNote'), msgOf(r), 'bad'); }
		}).catch(function () { note($('btNote'), W.failed, 'bad'); });
	});
	$('btTest').addEventListener('click', function () {
		note($('btNote'), W.loading, '');
		post(wsApi('bot/test'), {}).then(function (r) {
			if (good(r)) { note($('btNote'), W.connected, 'ok'); setPill(true, false); window.__btConnected = true; showManage(true); drawStatus(r); loadAll(); }
			else { note($('btNote'), msgOf(r), 'bad'); setPill(false, true); }
		}).catch(function () { note($('btNote'), W.failed, 'bad'); });
	});
	$('btOff').addEventListener('click', function () {
		post(wsApi('bot/disconnect'), {}).then(function (r) {
			fillState(r || {});
			note($('btNote'), (r && r.msg) || W.disconnected, r && r.ok ? 'ok' : 'bad');
			setPill(false, false);
		}).catch(function () { note($('btNote'), W.failed, 'bad'); });
	});

	/* ---------- tabs ---------- */
	var currentTab = 'overview';
	var loaders = {};
	function openTab(name) {
		currentTab = name;
		Array.prototype.forEach.call(document.querySelectorAll('#btNavTabs .bt-tab'), function (b) {
			b.classList.toggle('on', b.getAttribute('data-tab') === name);
		});
		Array.prototype.forEach.call(document.querySelectorAll('.bt-pane-mg'), function (p) {
			p.classList.toggle('bt-hidden', p.id !== 'btTab-' + name);
		});
		if (loaders[name]) { loaders[name](); }
	}
	$('btNavTabs').addEventListener('click', function (ev) {
		var t = ev.target.closest('[data-tab]');
		if (t) { openTab(t.getAttribute('data-tab')); }
	});

	/* ---------- overview ---------- */
	function drawStatus(r) {
		var o = objOf(r), c = o.counts || {}, b = o.bot || {};
		$('btUsers').textContent = c.users != null ? c.users : '—';
		$('btPanelsCount').textContent = c.panels != null ? c.panels : '—';
		$('btProductsCount').textContent = c.products != null ? c.products : '—';
		$('btServices').textContent = c.services != null ? c.services : '—';
		$('btPayPending').textContent = c.payments_pending != null ? c.payments_pending : '—';
		$('btDiscountCount').textContent = c.discounts != null ? c.discounts : '—';
		$('btAdminCount').textContent = c.admins != null ? c.admins : '—';
		$('btVersion').textContent = o.version || '—';
		$('btAccount').textContent = b.username ? '@' + b.username : (b.first_name || '—');
		$('btTime').textContent = o.time || '—';
		note($('btStatusNote'), good(r) ? '' : msgOf(r), good(r) ? '' : 'bad');
	}
	function loadStatus() { return act('status', {}).then(drawStatus); }

	/* ---------- users ---------- */
	function loadUsers() {
		var st = pg('users', loadUsers);
		note($('btUsersNote'), W.loading, '');
		act('users', { search: $('btUserSearch').value.trim(), limit: st.limit, offset: (st.page - 1) * st.limit }).then(function (r) {
			var o = objOf(r), rows = o.users || [], body = $('btUsersBody');
			window.__btUsers = rows;
			if (o.total != null) { st.total = Number(o.total) || 0; }
			if (!good(r)) {
				body.innerHTML = '<tr><td colspan="6" class="bt-empty">' + esc(msgOf(r)) + '</td></tr>';
				note($('btUsersNote'), '', '');
				drawPager('btUsersPager', 'users');
				return;
			}
			if (!rows.length) {
				body.innerHTML = '<tr><td colspan="6" class="bt-empty">' + esc(W.noUsers) + '</td></tr>';
				note($('btUsersNote'), '', '');
				drawPager('btUsersPager', 'users');
				return;
			}
			body.innerHTML = rows.map(function (u) {
				var blocked = u.User_Status === 'block';
				return '<tr>' +
					'<td class="bt-num">' + num(u.id) + '</td>' +
					'<td>' + esc(u.username || '—') + '</td>' +
					'<td class="bt-num">' + num(u.number) + '</td>' +
					'<td class="bt-num">' + num(u.Balance) + '</td>' +
					'<td><span class="bt-badge ' + (blocked ? 'bad' : 'ok') + '">' + esc(u.User_Status || '—') + '</span></td>' +
					'<td><div class="bt-row-actions">' +
						'<button type="button" class="bt-btn small" data-uact="balance" data-id="' + esc(u.id) + '"><i class="fa-solid fa-wallet"></i> ' + esc(W.balance) + '</button>' +
						'<button type="button" class="bt-btn small' + (blocked ? '' : ' danger') + '" data-uact="' + (blocked ? 'active' : 'block') + '" data-id="' + esc(u.id) + '"><i class="fa-solid fa-' + (blocked ? 'lock-open' : 'ban') + '"></i> ' + esc(blocked ? W.unblock : W.block) + '</button>' +
						'<button type="button" class="bt-btn small" data-uact="message" data-id="' + esc(u.id) + '"><i class="fa-solid fa-paper-plane"></i> ' + esc(W.message) + '</button>' +
						'<button type="button" class="bt-btn small" data-uact="details" data-id="' + esc(u.id) + '"><i class="fa-solid fa-sliders"></i> ' + esc(W.details) + '</button>' +
					'</div></td></tr>';
			}).join('');
			note($('btUsersNote'), '', '');
			drawPager('btUsersPager', 'users');
		});
	}
	loaders.users = loadUsers;
	$('btUserSearchBtn').addEventListener('click', function () { var st = pg('users', loadUsers); st.page = 1; loadUsers(); });
	$('btUserSearch').addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { var st = pg('users', loadUsers); st.page = 1; loadUsers(); } });

	function userDo(id, doName, extra) {
		var body = extra || {};
		body.id = id;
		body.do = doName;
		return act('user_action', body);
	}
	function askUserDo(id, doName, modalNoteEl, closeFn) {
		var prompts = {
			balance_add: { key: 'amount', label: W.amount, type: 'number' },
			balance_sub: { key: 'amount', label: W.amount, type: 'number' },
			balance_set: { key: 'amount', label: W.amount, type: 'number' },
			set_expire_agent: { key: 'days', label: W.days, type: 'number' },
			set_maxbuyagent: { key: 'amount', label: W.amount, type: 'number' },
			set_pricediscount: { key: 'percentage', label: W.percentage, type: 'number' },
			set_limit_test: { key: 'limit_test', label: W.testCount, type: 'number' }
		};
		var run = function (extra) {
			modalNote(modalNoteEl, W.loading, '');
			userDo(id, doName, extra).then(function (r) {
				if (good(r)) {
					note($('btUsersNote'), msgOf(r, W.saved), 'ok');
					if (closeFn) { closeFn(true); }
					loadUsers();
					loadStatus();
				} else {
					modalNote(modalNoteEl, msgOf(r), 'bad');
				}
			}).catch(function () { modalNote(modalNoteEl, W.failed, 'bad'); });
		};
		if (prompts[doName]) {
			var f = prompts[doName];
			f.dir = 'ltr';
			btPrompt(W[doName] || W.ok, [f]).then(function (v) {
				if (!v) { return; }
				var extra = {};
				extra[f.key] = v[f.key];
				run(extra);
			});
			return;
		}
		if (doName === 'zero_balance') {
			btConfirm(W.zeroBalance, W.confirmZero, true).then(function (ok) { if (ok) { run({}); } });
			return;
		}
		if (doName === 'reset_affiliates') {
			btConfirm(W.resetAff, W.confirmResetAff, true).then(function (ok) { if (ok) { run({}); } });
			return;
		}
		run({});
	}
	function openUser(id) {
		act('user', { id: id }).then(function (r) {
			if (!good(r)) { note($('btUsersNote'), msgOf(r), 'bad'); return; }
			var u = objOf(r).user || {};
			var kv = [
				[W.id || 'ID', u.id], [W.name || 'Name', u.username], [W.number || 'Number', u.number],
				[W.balance, u.Balance], [W.status || 'Status', u.User_Status],
				[W.agent || 'Agent', u.agent === 't' ? W.yes : W.no],
				[W.registered || 'Registered', u.register], [W.affiliates || 'Affiliates', u.affiliatescount],
				[W.verified || 'Verified', u.verify === '1' ? W.yes : W.no],
				[W.cardPayment || 'Card payment', u.cardpayment === '1' ? W.yes : W.no],
				[W.expire || 'Expire', u.expire], [W.maxBuyAgent || 'Max buy', u.maxbuyagent],
				[W.orders || 'Orders', u.orders]
			];
			var html = '<div class="bt-kv">' + kv.map(function (x) {
				return '<div><span>' + esc(x[0]) + '</span><b>' + esc(x[1] == null || x[1] === '' ? '—' : x[1]) + '</b></div>';
			}).join('') + '</div>';
			html += '<div class="bt-dsec"><h4>' + esc(W.wallet) + '</h4><div class="bt-acts">' +
				'<button type="button" class="bt-btn small" data-udo="balance_add"><i class="fa-solid fa-plus"></i> ' + esc(W.balanceAdd) + '</button>' +
				'<button type="button" class="bt-btn small" data-udo="balance_sub"><i class="fa-solid fa-minus"></i> ' + esc(W.balanceSub) + '</button>' +
				'<button type="button" class="bt-btn small" data-udo="balance_set"><i class="fa-solid fa-equals"></i> ' + esc(W.balanceSet) + '</button>' +
				'<button type="button" class="bt-btn small danger" data-udo="zero_balance"><i class="fa-solid fa-eraser"></i> ' + esc(W.zeroBalance) + '</button></div></div>';
			html += '<div class="bt-dsec"><h4>' + esc(W.account) + '</h4><div class="bt-acts">' +
				'<button type="button" class="bt-btn small" data-udo="verify"><i class="fa-solid fa-user-check"></i> ' + esc(W.verify) + '</button>' +
				'<button type="button" class="bt-btn small" data-udo="unverify"><i class="fa-solid fa-user-xmark"></i> ' + esc(W.unverify) + '</button>' +
				'<button type="button" class="bt-btn small" data-udo="toggle_cron_notif"><i class="fa-solid fa-bell"></i> ' + esc(W.cronNotif) + '</button>' +
				'<button type="button" class="bt-btn small" data-udo="toggle_cardpayment"><i class="fa-solid fa-credit-card"></i> ' + esc(W.cardPay) + '</button></div></div>';
			html += '<div class="bt-dsec"><h4>' + esc(W.agency) + '</h4><div class="bt-acts">' +
				'<button type="button" class="bt-btn small" data-udo="agent"><i class="fa-solid fa-user-tie"></i> ' + esc(W.makeAgent) + '</button>' +
				'<button type="button" class="bt-btn small" data-udo="noagent"><i class="fa-solid fa-user-slash"></i> ' + esc(W.removeAgent) + '</button>' +
				'<button type="button" class="bt-btn small" data-udo="set_expire_agent"><i class="fa-solid fa-calendar"></i> ' + esc(W.agentExpire) + '</button>' +
				'<button type="button" class="bt-btn small" data-udo="set_maxbuyagent"><i class="fa-solid fa-cart-shopping"></i> ' + esc(W.agentMax) + '</button>' +
				'<button type="button" class="bt-btn small" data-udo="set_pricediscount"><i class="fa-solid fa-percent"></i> ' + esc(W.discountPct) + '</button></div></div>';
			html += '<div class="bt-dsec"><h4>' + esc(W.security) + '</h4><div class="bt-acts">' +
				'<button type="button" class="bt-btn small" data-udo="set_limit_test"><i class="fa-solid fa-flask"></i> ' + esc(W.limitTest) + '</button>' +
				'<button type="button" class="bt-btn small danger" data-udo="reset_affiliates"><i class="fa-solid fa-users-slash"></i> ' + esc(W.resetAff) + '</button></div></div>';
			btDialog({
				title: (W.details || '') + ' · ' + (u.username || ('#' + u.id)),
				icon: 'fa-solid fa-user',
				wide: true,
				html: html,
				ok: false,
				cancelText: W.close,
				ready: function (ov, close, msgEl) {
					ov.addEventListener('click', function (ev) {
						var b = ev.target.closest ? ev.target.closest('[data-udo]') : null;
						if (!b) { return; }
						askUserDo(id, b.getAttribute('data-udo'), msgEl, close);
					});
				}
			});
		});
	}
	$('btUsersBody').addEventListener('click', function (ev) {
		var b = ev.target.closest ? ev.target.closest('[data-uact]') : null;
		if (!b) { return; }
		var id = b.getAttribute('data-id'), what = b.getAttribute('data-uact');
		if (what === 'details') { openUser(id); return; }
		if (what === 'balance') {
			btPrompt(W.balance, [
				{ key: 'op', label: W.balance, type: 'select', value: 'balance_add', options: [
					{ value: 'balance_add', label: W.balanceAdd }, { value: 'balance_sub', label: W.balanceSub }, { value: 'balance_set', label: W.balanceSet }
				] },
				{ key: 'amount', label: W.amount, type: 'number', dir: 'ltr' }
			]).then(function (v) {
				if (!v) { return; }
				var extra = { amount: v.amount };
				note($('btUsersNote'), W.loading, '');
				userDo(id, v.op, extra).then(function (r) {
					note($('btUsersNote'), good(r) ? msgOf(r, W.saved) : msgOf(r), good(r) ? 'ok' : 'bad');
					if (good(r)) { loadUsers(); loadStatus(); }
				});
			});
			return;
		}
		if (what === 'message') {
			btPrompt(W.message, [{ key: 'text', label: W.message, type: 'textarea', rows: 3, dir: 'auto' }]).then(function (v) {
				if (!v || !v.text.trim()) { return; }
				userDo(id, 'message', { text: v.text.trim() }).then(function (r) {
					note($('btUsersNote'), good(r) ? W.sendOk : msgOf(r), good(r) ? 'ok' : 'bad');
				});
			});
			return;
		}
		if (what === 'block' || what === 'active') {
			btConfirm(what === 'block' ? W.block : W.unblock, what === 'block' ? W.confirmBlock : W.confirmUnblock, what === 'block').then(function (ok) {
				if (!ok) { return; }
				userDo(id, what, {}).then(function (r) {
					note($('btUsersNote'), good(r) ? msgOf(r, W.saved) : msgOf(r), good(r) ? 'ok' : 'bad');
					loadUsers();
				});
			});
		}
	});

	W.id = "ID";
	W.name = "\u0418\u043c\u044f";
	W.number = "\u041d\u043e\u043c\u0435\u0440";
	W.status = "\u0421\u0442\u0430\u0442\u0443\u0441";
	W.agent = "\u0410\u0433\u0435\u043d\u0442";
	W.registered = "\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044f";
	W.affiliates = "\u0420\u0435\u0444\u0435\u0440\u0430\u043b\u044b";
	W.verified = "\u041f\u043e\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0451\u043d";
	W.cardPayment = "\u041e\u043f\u043b\u0430\u0442\u0430 \u043a\u0430\u0440\u0442\u043e\u0439";
	W.expire = "\u0421\u0440\u043e\u043a \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044f";
	W.maxBuyAgent = "\u041c\u0430\u043a\u0441. \u043f\u043e\u043a\u0443\u043f\u043a\u0430";
	W.orders = "\u0417\u0430\u043a\u0430\u0437\u044b";
	W.location = "\u041b\u043e\u043a\u0430\u0446\u0438\u044f";
	W.volume = "\u041e\u0431\u044a\u0451\u043c";
	W.price = "\u0426\u0435\u043d\u0430";
	W.date = "\u0414\u0430\u0442\u0430";
	W.product = "\u041f\u0440\u043e\u0434\u0443\u043a\u0442";
	W.user = "\u041f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044c";
	W.order = "\u0417\u0430\u043a\u0430\u0437";
	W.method = "\u0421\u043f\u043e\u0441\u043e\u0431";
	W.code = "\u041a\u043e\u0434";
	W.percent = "\u041f\u0440\u043e\u0446\u0435\u043d\u0442";
	W.used = "\u0418\u0441\u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u043d\u043e";
	W.useLimit = "\u041b\u0438\u043c\u0438\u0442 \u0438\u0441\u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u043d\u0438\u044f";
	W.panelName = "\u041d\u0430\u0437\u0432\u0430\u043d\u0438\u0435 \u043f\u0430\u043d\u0435\u043b\u0438";
	W.panelType = "\u0422\u0438\u043f \u043f\u0430\u043d\u0435\u043b\u0438";
	W.panelUrl = "URL \u043f\u0430\u043d\u0435\u043b\u0438";
	W.apiKey = "API-\u043a\u043b\u044e\u0447";
	W.panelPass = "\u041f\u0430\u0440\u043e\u043b\u044c \u043f\u0430\u043d\u0435\u043b\u0438";
	W.panelCode = "\u041a\u043e\u0434 \u043f\u0430\u043d\u0435\u043b\u0438";
	W.protocol = "\u041f\u0440\u043e\u0442\u043e\u043a\u043e\u043b";
	W.setting = "\u041d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0430";
	W.kind = "\u0422\u0438\u043f";
	W.amount = "\u0421\u0443\u043c\u043c\u0430";
	W.service = "\u0421\u043b\u0443\u0436\u0431\u0430";
	W.panel = "\u041f\u0430\u043d\u0435\u043b\u044c";
	W.text = "\u0422\u0435\u043a\u0441\u0442";
	W.userId = "ID \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044f";
	W.description = "\u041e\u043f\u0438\u0441\u0430\u043d\u0438\u0435";
	W.value = "\u0417\u043d\u0430\u0447\u0435\u043d\u0438\u0435";
	W.output = "\u0412\u044b\u0432\u043e\u0434";
	W.expire = "\u0421\u0440\u043e\u043a \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044f";
	W.reason = "\u041f\u0440\u0438\u0447\u0438\u043d\u0430";
	W.port = "\u041f\u043e\u0440\u0442";
	W.network = "\u0421\u0435\u0442\u044c";
	W.cancel = "\u041e\u0442\u043c\u0435\u043d\u0430";
	W.request = "\u0417\u0430\u043f\u0440\u043e\u0441";
	W.save = "\u0421\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c";
	W.add = "\u0414\u043e\u0431\u0430\u0432\u0438\u0442\u044c";
	W.copied = "\u0421\u043a\u043e\u043f\u0438\u0440\u043e\u0432\u0430\u043d\u043e.";
	W.rowActions = "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044f";
	W.kbReset = "\u0421\u0431\u0440\u043e\u0441\u0438\u0442\u044c \u043a\u043b\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u0443";
	W.reset = "\u0421\u0431\u0440\u043e\u0441";
	W.updateMain = "\u041e\u0431\u043d\u043e\u0432\u0438\u0442\u044c \u0438\u0437 \u0432\u0435\u0442\u043a\u0438 main";
	W.updateRelease = "\u041e\u0431\u043d\u043e\u0432\u0438\u0442\u044c \u0434\u043e \u043f\u043e\u0441\u043b\u0435\u0434\u043d\u0435\u0433\u043e \u0440\u0435\u043b\u0438\u0437\u0430";
	W.ssl = "\u041f\u0440\u043e\u0434\u043b\u0438\u0442\u044c SSL";
	W.removeFiles = "\u0423\u0434\u0430\u043b\u0438\u0442\u044c \u0444\u0430\u0439\u043b\u044b \u0431\u043e\u0442\u0430";
	W.removeAll = "\u0423\u0434\u0430\u043b\u0438\u0442\u044c \u0431\u043e\u0442\u0430 \u0438 \u0431\u0430\u0437\u0443 \u0434\u0430\u043d\u043d\u044b\u0445";
	W.domainChange = "\u0421\u043c\u0435\u043d\u0438\u0442\u044c \u0434\u043e\u043c\u0435\u043d";
	W.importBackup = "\u0418\u043c\u043f\u043e\u0440\u0442\u0438\u0440\u043e\u0432\u0430\u0442\u044c \u0440\u0435\u0437\u0435\u0440\u0432\u043d\u0443\u044e \u043a\u043e\u043f\u0438\u044e";

	/* ---------- products ---------- */
	function resetProdForm() {
		$('btProdId').value = '0';
		['btProdName', 'btProdPrice', 'btProdVolume', 'btProdLocation', 'btProdCategory', 'btProdInbounds', 'btProdProxies', 'btProdNote'].forEach(function (id) { $(id).value = ''; });
		$('btProdTime').value = '30';
		$('btProdAgent').value = 'f';
		$('btProdStatus').value = 'active';
		$('btProdFormTitle').textContent = "\u041d\u043e\u0432\u044b\u0439 \u043f\u0440\u043e\u0434\u0443\u043a\u0442";
		$('btProdCancel').classList.add('bt-hidden');
	}
	function loadProducts() {
		note($('btProductsNote'), W.loading, '');
		act('products', {}).then(function (r) {
			var rows = objOf(r).products || [], body = $('btProductsBody');
			window.__btProducts = rows;
			if (!good(r)) { body.innerHTML = '<tr><td colspan="8" class="bt-empty">' + esc(msgOf(r)) + '</td></tr>'; note($('btProductsNote'), '', ''); return; }
			if (!rows.length) { body.innerHTML = '<tr><td colspan="8" class="bt-empty">' + esc(W.noProducts) + '</td></tr>'; note($('btProductsNote'), '', ''); return; }
			body.innerHTML = rows.map(function (p) {
				var st = p.status === 'disable' ? 'bad' : 'ok';
				return '<tr>' +
					'<td class="bt-num">' + num(p.id) + '</td>' +
					'<td>' + esc(p.name_product || '—') + '</td>' +
					'<td class="bt-num">' + num(p.price_product) + '</td>' +
					'<td class="bt-num">' + num(p.Volume_constraint) + '</td>' +
					'<td>' + esc(p.Location || '—') + '</td>' +
					'<td class="bt-num">' + num(p.Service_time) + '</td>' +
					'<td><span class="bt-badge ' + st + '">' + esc(p.status || '—') + '</span></td>' +
					'<td><div class="bt-row-actions">' +
						'<button type="button" class="bt-btn small" data-pact="edit" data-id="' + esc(p.id) + '"><i class="fa-solid fa-pen"></i> ' + esc(W.edit) + '</button>' +
						'<button type="button" class="bt-btn small danger" data-pact="del" data-id="' + esc(p.id) + '"><i class="fa-solid fa-trash"></i> ' + esc(W.del) + '</button>' +
					'</div></td></tr>';
			}).join('');
			note($('btProductsNote'), '', '');
		});
	}
	loaders.products = loadProducts;
	$('btProdSave').addEventListener('click', function () {
		note($('btProdNoteMsg'), W.loading, '');
		act('product_save', {
			id: $('btProdId').value || 0,
			name_product: $('btProdName').value.trim(),
			price_product: $('btProdPrice').value.trim(),
			Volume_constraint: $('btProdVolume').value.trim(),
			Location: $('btProdLocation').value.trim(),
			Service_time: $('btProdTime').value.trim(),
			category: $('btProdCategory').value.trim(),
			agent: $('btProdAgent').value,
			status: $('btProdStatus').value,
			note: $('btProdNote').value.trim(),
			inbounds: $('btProdInbounds').value.trim(),
			proxies: $('btProdProxies').value.trim()
		}).then(function (r) {
			note($('btProdNoteMsg'), good(r) ? msgOf(r, W.saved) : msgOf(r), good(r) ? 'ok' : 'bad');
			if (good(r)) { resetProdForm(); loadProducts(); }
		}).catch(function () { note($('btProdNoteMsg'), W.failed, 'bad'); });
	});
	$('btProdCancel').addEventListener('click', resetProdForm);
	$('btProductsBody').addEventListener('click', function (ev) {
		var b = ev.target.closest ? ev.target.closest('[data-pact]') : null;
		if (!b) { return; }
		var id = b.getAttribute('data-id');
		if (b.getAttribute('data-pact') === 'edit') {
			var p = (window.__btProducts || []).filter(function (x) { return String(x.id) === String(id); })[0];
			if (!p) { return; }
			$('btProdId').value = p.id;
			$('btProdName').value = p.name_product || '';
			$('btProdPrice').value = p.price_product || '';
			$('btProdVolume').value = p.Volume_constraint || '';
			$('btProdLocation').value = p.Location || '';
			$('btProdTime').value = p.Service_time || '30';
			$('btProdCategory').value = p.category || '';
			$('btProdAgent').value = p.agent === 't' ? 't' : 'f';
			$('btProdStatus').value = p.status === 'disable' ? 'disable' : 'active';
			$('btProdNote').value = p.note || '';
			$('btProdInbounds').value = p.inbounds || '';
			$('btProdProxies').value = p.proxies || '';
			$('btProdFormTitle').textContent = "\u0420\u0435\u0434\u0430\u043a\u0442\u0438\u0440\u043e\u0432\u0430\u0442\u044c \u043f\u0440\u043e\u0434\u0443\u043a\u0442";
			$('btProdCancel').classList.remove('bt-hidden');
			$('btProdName').focus();
			return;
		}
		btConfirm(W.del, W.yesRemove, true).then(function (ok) {
			if (!ok) { return; }
			act('product_delete', { id: id }).then(function (r) {
				note($('btProductsNote'), good(r) ? msgOf(r, W.removed) : msgOf(r), good(r) ? 'ok' : 'bad');
				loadProducts();
			});
		});
	});

	/* ---------- invoices ---------- */
	function loadInvoices() {
		var st = pg('invoices', loadInvoices);
		note($('btInvoicesNote'), W.loading, '');
		act('invoices', { search: $('btInvoiceSearch').value.trim(), limit: st.limit, offset: (st.page - 1) * st.limit }).then(function (r) {
			var o = objOf(r), rows = o.invoices || [], body = $('btInvoicesBody');
			if (o.total != null) { st.total = Number(o.total) || 0; }
			if (!good(r)) { body.innerHTML = '<tr><td colspan="8" class="bt-empty">' + esc(msgOf(r)) + '</td></tr>'; note($('btInvoicesNote'), '', ''); drawPager('btInvoicesPager', 'invoices'); return; }
			if (!rows.length) { body.innerHTML = '<tr><td colspan="8" class="bt-empty">' + esc(W.noOrders) + '</td></tr>'; note($('btInvoicesNote'), '', ''); drawPager('btInvoicesPager', 'invoices'); return; }
			body.innerHTML = rows.map(function (v) {
				return '<tr>' +
					'<td class="bt-num">' + num(v.id_invoice != null ? v.id_invoice : v.id) + '</td>' +
					'<td>' + esc(v.username || v.id_user || '—') + '</td>' +
					'<td>' + esc(v.name_product || v.product || '—') + '</td>' +
					'<td class="bt-num">' + num(v.price_product) + '</td>' +
					'<td class="bt-num">' + num(v.Volume) + '</td>' +
					'<td>' + esc(v.Service_location || v.Location || '—') + '</td>' +
					'<td class="bt-num">' + num(v.time_sell || v.time) + '</td>' +
					'<td><button type="button" class="bt-btn small danger" data-iact="del" data-id="' + esc(v.id_invoice != null ? v.id_invoice : v.id) + '"><i class="fa-solid fa-trash"></i> ' + esc(W.del) + '</button></td></tr>';
			}).join('');
			note($('btInvoicesNote'), '', '');
			drawPager('btInvoicesPager', 'invoices');
		});
	}
	loaders.invoices = loadInvoices;
	$('btInvoiceSearchBtn').addEventListener('click', function () { var st = pg('invoices', loadInvoices); st.page = 1; loadInvoices(); });
	$('btInvoiceSearch').addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { var st = pg('invoices', loadInvoices); st.page = 1; loadInvoices(); } });
	$('btInvoicesBody').addEventListener('click', function (ev) {
		var b = ev.target.closest ? ev.target.closest('[data-iact]') : null;
		if (!b) { return; }
		btConfirm(W.del, W.confirmDeleteInvoice, true).then(function (ok) {
			if (!ok) { return; }
			act('invoice_delete', { id: b.getAttribute('data-id') }).then(function (r) {
				note($('btInvoicesNote'), good(r) ? msgOf(r, W.removed) : msgOf(r), good(r) ? 'ok' : 'bad');
				loadInvoices();
			});
		});
	});

	/* ---------- payments ---------- */
	function loadPayments() {
		var st = pg('payments', loadPayments);
		note($('btPaymentsNote'), W.loading, '');
		act('payments', { status: $('btPayStatus').value, limit: st.limit, offset: (st.page - 1) * st.limit }).then(function (r) {
			var o = objOf(r), rows = o.payments || [], body = $('btPaymentsBody');
			if (o.total != null) { st.total = Number(o.total) || 0; }
			if (!good(r)) { body.innerHTML = '<tr><td colspan="7" class="bt-empty">' + esc(msgOf(r)) + '</td></tr>'; note($('btPaymentsNote'), '', ''); drawPager('btPaymentsPager', 'payments'); return; }
			if (!rows.length) { body.innerHTML = '<tr><td colspan="7" class="bt-empty">' + esc(W.noPayments) + '</td></tr>'; note($('btPaymentsNote'), '', ''); drawPager('btPaymentsPager', 'payments'); return; }
			body.innerHTML = rows.map(function (p) {
				var stt = p.payment_Status || p.status_payment || '';
				var cls = stt === 'success' || stt === 'paid' ? 'ok' : (stt === 'waiting' ? 'warn' : 'bad');
				return '<tr>' +
					'<td class="bt-num">' + num(p.id) + '</td>' +
					'<td>' + esc(p.id_user || '—') + '</td>' +
					'<td class="bt-num">' + num(p.id_order) + '</td>' +
					'<td class="bt-num">' + num(p.price) + '</td>' +
					'<td>' + esc(p.Payment_Method || '—') + '</td>' +
					'<td><span class="bt-badge ' + cls + '">' + esc(stt || '—') + '</span></td>' +
					'<td class="bt-num">' + num(p.time) + '</td></tr>';
			}).join('');
			note($('btPaymentsNote'), '', '');
			drawPager('btPaymentsPager', 'payments');
		});
	}
	loaders.payments = loadPayments;
	$('btPaySearchBtn').addEventListener('click', function () { var st = pg('payments', loadPayments); st.page = 1; loadPayments(); });
	$('btPayStatus').addEventListener('change', function () { var st = pg('payments', loadPayments); st.page = 1; loadPayments(); });

	/* ---------- discounts ---------- */
	function loadDiscounts() {
		note($('btDiscNote'), W.loading, '');
		act('discounts', {}).then(function (r) {
			var rows = objOf(r).discounts || [], body = $('btDiscountsBody');
			window.__btDiscounts = rows;
			if (!good(r)) { body.innerHTML = '<tr><td colspan="6" class="bt-empty">' + esc(msgOf(r)) + '</td></tr>'; note($('btDiscNote'), '', ''); return; }
			if (!rows.length) { body.innerHTML = '<tr><td colspan="6" class="bt-empty">' + esc(W.noDiscounts) + '</td></tr>'; note($('btDiscNote'), '', ''); return; }
			body.innerHTML = rows.map(function (d) {
				return '<tr>' +
					'<td class="bt-num">' + num(d.id) + '</td>' +
					'<td>' + esc(d.code || d.code_discount || '—') + '</td>' +
					'<td class="bt-num">' + num(d.price != null ? d.price : d.percent) + '</td>' +
					'<td class="bt-num">' + num(d.limituse != null ? d.limituse : d.limit) + '</td>' +
					'<td class="bt-num">' + num(d.limitused != null ? d.limitused : d.used) + '</td>' +
					'<td><div class="bt-row-actions">' +
						'<button type="button" class="bt-btn small" data-dact="edit" data-id="' + esc(d.id) + '"><i class="fa-solid fa-pen"></i> ' + esc(W.edit) + '</button>' +
						'<button type="button" class="bt-btn small danger" data-dact="del" data-id="' + esc(d.id) + '"><i class="fa-solid fa-trash"></i> ' + esc(W.del) + '</button>' +
					'</div></td></tr>';
			}).join('');
			note($('btDiscNote'), '', '');
		});
	}
	loaders.discounts = loadDiscounts;
	$('btDiscSave').addEventListener('click', function () {
		act('discount_save', { id: 0, code: $('btDiscCode').value.trim(), price: $('btDiscPrice').value.trim(), limituse: $('btDiscLimit').value.trim() }).then(function (r) {
			note($('btDiscNote'), good(r) ? msgOf(r, W.saved) : msgOf(r), good(r) ? 'ok' : 'bad');
			if (good(r)) { $('btDiscCode').value = ''; $('btDiscPrice').value = ''; $('btDiscLimit').value = ''; loadDiscounts(); }
		});
	});
	$('btDiscountsBody').addEventListener('click', function (ev) {
		var b = ev.target.closest ? ev.target.closest('[data-dact]') : null;
		if (!b) { return; }
		var id = b.getAttribute('data-id');
		if (b.getAttribute('data-dact') === 'edit') {
			var d = (window.__btDiscounts || []).filter(function (x) { return String(x.id) === String(id); })[0] || {};
			btPrompt(W.edit, [
				{ key: 'code', label: W.code, value: d.code || d.code_discount || '', dir: 'ltr' },
				{ key: 'price', label: W.percent, value: d.price != null ? d.price : d.percent, dir: 'ltr' },
				{ key: 'limituse', label: W.useLimit, value: d.limituse != null ? d.limituse : d.limit, dir: 'ltr' }
			]).then(function (v) {
				if (!v) { return; }
				act('discount_save', { id: id, code: v.code.trim(), price: v.price.trim(), limituse: v.limituse.trim() }).then(function (r) {
					note($('btDiscNote'), good(r) ? msgOf(r, W.saved) : msgOf(r), good(r) ? 'ok' : 'bad');
					loadDiscounts();
				});
			});
			return;
		}
		btConfirm(W.del, W.yesRemove, true).then(function (ok) {
			if (!ok) { return; }
			act('discount_delete', { id: id }).then(function (r) {
				note($('btDiscNote'), good(r) ? msgOf(r, W.removed) : msgOf(r), good(r) ? 'ok' : 'bad');
				loadDiscounts();
			});
		});
	});

	/* ---------- panels ---------- */
	function resetPanelForm() {
		$('btPanelId').value = '0';
		['btPanelName', 'btPanelUrl', 'btPanelKey', 'btPanelPass'].forEach(function (id) { $(id).value = ''; });
		$('btPanelType').value = 'watashi';
		$('btPanelStatus').value = 'active';
		$('btPanelAgent').value = 'f';
		$('btPanelCancel').classList.add('bt-hidden');
	}
	function loadPanels() {
		note($('btPanelNote'), W.loading, '');
		act('panels', {}).then(function (r) {
			var rows = objOf(r).panels || [], body = $('btPanelsBody');
			window.__btPanels = rows;
			if (!good(r)) { body.innerHTML = '<tr><td colspan="7" class="bt-empty">' + esc(msgOf(r)) + '</td></tr>'; note($('btPanelNote'), '', ''); return; }
			if (!rows.length) { body.innerHTML = '<tr><td colspan="7" class="bt-empty">' + esc(W.noPanels) + '</td></tr>'; note($('btPanelNote'), '', ''); return; }
			body.innerHTML = rows.map(function (p) {
				return '<tr>' +
					'<td class="bt-num">' + num(p.id) + '</td>' +
					'<td>' + esc(p.name_panel || '—') + '</td>' +
					'<td>' + esc(p.type || '—') + '</td>' +
					'<td class="bt-url">' + esc(p.url_panel || '—') + '</td>' +
					'<td class="bt-url">' + esc(p.api_key_hint || '—') + '</td>' +
					'<td><span class="bt-badge ' + (p.status === 'disable' ? 'bad' : 'ok') + '">' + esc(p.status || '—') + '</span></td>' +
					'<td><div class="bt-row-actions">' +
						'<button type="button" class="bt-btn small" data-pnact="edit" data-id="' + esc(p.id) + '"><i class="fa-solid fa-pen"></i> ' + esc(W.edit) + '</button>' +
						'<button type="button" class="bt-btn small danger" data-pnact="del" data-id="' + esc(p.id) + '"><i class="fa-solid fa-trash"></i> ' + esc(W.del) + '</button>' +
					'</div></td></tr>';
			}).join('');
			note($('btPanelNote'), '', '');
		});
	}
	loaders.panels = loadPanels;
	$('btPanelSave').addEventListener('click', function () {
		note($('btPanelNote'), W.loading, '');
		act('panel_save', {
			id: $('btPanelId').value || 0,
			name_panel: $('btPanelName').value.trim(),
			type: $('btPanelType').value,
			url_panel: $('btPanelUrl').value.trim(),
			username_panel: $('btPanelKey').value.trim(),
			password_panel: $('btPanelPass').value,
			status: $('btPanelStatus').value,
			agent: $('btPanelAgent').value
		}).then(function (r) {
			note($('btPanelNote'), good(r) ? msgOf(r, W.saved) : msgOf(r), good(r) ? 'ok' : 'bad');
			if (good(r)) { resetPanelForm(); loadPanels(); }
		}).catch(function () { note($('btPanelNote'), W.failed, 'bad'); });
	});
	$('btPanelCancel').addEventListener('click', resetPanelForm);
	$('btPanelsBody').addEventListener('click', function (ev) {
		var b = ev.target.closest ? ev.target.closest('[data-pnact]') : null;
		if (!b) { return; }
		var id = b.getAttribute('data-id');
		if (b.getAttribute('data-pnact') === 'edit') {
			var p = (window.__btPanels || []).filter(function (x) { return String(x.id) === String(id); })[0];
			if (!p) { return; }
			$('btPanelId').value = p.id;
			$('btPanelName').value = p.name_panel || '';
			$('btPanelType').value = p.type || 'watashi';
			$('btPanelUrl').value = p.url_panel || '';
			$('btPanelKey').value = '';
			$('btPanelKey').placeholder = p.api_key_hint || '';
			$('btPanelPass').value = '';
			$('btPanelStatus').value = p.status === 'disable' ? 'disable' : 'active';
			$('btPanelAgent').value = p.agent === 't' ? 't' : 'f';
			$('btPanelCancel').classList.remove('bt-hidden');
			$('btPanelName').focus();
			return;
		}
		btConfirm(W.del, W.yesRemove, true).then(function (ok) {
			if (!ok) { return; }
			act('panel_delete', { id: id }).then(function (r) {
				note($('btPanelNote'), good(r) ? msgOf(r, W.removed) : msgOf(r), good(r) ? 'ok' : 'bad');
				loadPanels();
			});
		});
	});

	/* ---------- services, cancel requests, inbounds ---------- */
	var COL_LABELS = {
		id: 'ID', id_service: 'ID', id_invoice: 'ID', id_user: 'User ID', username: 'User', user: 'User',
		name_product: 'Product', name_service: 'Service', product: 'Product', price_product: 'Price', price: 'Price',
		Volume: 'Volume', volume: 'Volume', value: 'Value', Location: 'Location', location: 'Location',
		Service_location: 'Location', Service_time: 'Days', time: 'Date', time_sell: 'Date', time_service: 'Date',
		status: 'Status', Status: 'Status', status_service: 'Status', name_panel: 'Panel', type: 'Type',
		protocol: 'Protocol', remark: 'Name', name: 'Name', number: 'Number', text: 'Text', description: 'Description',
		output: 'Output', expire: 'Expire', reason: 'Reason', port: 'Port', network: 'Network',
		NameInbound: 'Name'
	};
	var COL_W = {
		'ID': 'id', 'User': 'user', 'User ID': 'userId', 'Product': 'product', 'Service': 'service', 'Price': 'price',
		'Volume': 'volume', 'Value': 'value', 'Location': 'location', 'Days': 'days', 'Date': 'date',
		'Status': 'status', 'Panel': 'panel', 'Type': 'kind', 'Protocol': 'protocol', 'Name': 'name',
		'Number': 'number', 'Text': 'text', 'Description': 'description', 'Output': 'output',
		'Expire': 'expire', 'Reason': 'reason', 'Port': 'port', 'Network': 'network'
	};
	function labelFor(col) {
		var l = COL_LABELS[col];
		if (!l) { return col; }
		var k = COL_W[l];
		return (k && W[k]) || W[l] || l;
	}
	function renderDynamicTable(headId, bodyId, cols, rows, actName, idKey, emptyText) {
		var head = $(headId), body = $(bodyId);
		if (!cols.length) { cols = rows.length ? Object.keys(rows[0]) : []; }
		var withAct = !!actName;
		head.innerHTML = '<tr>' + cols.map(function (c) { return '<th>' + esc(labelFor(c)) + '</th>'; }).join('') + (withAct ? '<th>' + esc(W.rowActions) + '</th>' : '') + '</tr>';
		if (!rows.length) {
			body.innerHTML = '<tr><td colspan="' + (cols.length + (withAct ? 1 : 0)) + '" class="bt-empty">' + esc(emptyText) + '</td></tr>';
			return;
		}
		body.innerHTML = rows.map(function (row) {
			var rid = row[idKey] != null ? row[idKey] : row.id;
			return '<tr>' + cols.map(function (c) {
				var v = row[c];
				if (v == null || v === '') { v = '—'; }
				var isNum = typeof v === 'number' || /^\d+$/.test(String(v));
				return '<td' + (isNum ? ' class="bt-num"' : '') + '>' + (isNum ? num(v) : esc(v)) + '</td>';
			}).join('') + (withAct ? '<td><button type="button" class="bt-btn small danger" data-dynact="' + esc(actName) + '" data-id="' + esc(rid) + '"><i class="fa-solid fa-trash"></i> ' + esc(W.del) + '</button></td>' : '') + '</tr>';
		}).join('');
	}
	function loadServices() {
		var st = pg('services', loadServices);
		note($('btServicesNote'), W.loading, '');
		act('services', { q: $('btSvcSearch').value.trim(), page: st.page, limit: st.limit }).then(function (r) {
			var o = objOf(r), rows = o.services || [];
			if (o.total != null) { st.total = Number(o.total) || 0; }
			if (!good(r)) { note($('btServicesNote'), msgOf(r), 'bad'); renderDynamicTable('btServicesHead', 'btServicesBody', [], [], 'service_delete', 'id', msgOf(r)); drawPager('btServicesPager', 'services'); return; }
			renderDynamicTable('btServicesHead', 'btServicesBody', o.columns || [], rows, 'service_delete', 'id', W.noServices);
			note($('btServicesNote'), '', '');
			drawPager('btServicesPager', 'services');
		});
	}
	function loadCancels() {
		var st = pg('cancels', loadCancels);
		note($('btCancelsNote'), W.loading, '');
		act('cancel_services', { q: $('btCancelSearch').value.trim(), page: st.page, limit: st.limit }).then(function (r) {
			var o = objOf(r), rows = o.items || [];
			if (o.total != null) { st.total = Number(o.total) || 0; }
			if (!good(r)) { note($('btCancelsNote'), msgOf(r), 'bad'); renderDynamicTable('btCancelsHead', 'btCancelsBody', [], [], 'cancel_service_delete', 'id', msgOf(r)); drawPager('btCancelsPager', 'cancels'); return; }
			renderDynamicTable('btCancelsHead', 'btCancelsBody', [], rows, 'cancel_service_delete', 'id', W.noCancels);
			note($('btCancelsNote'), '', '');
			drawPager('btCancelsPager', 'cancels');
		});
	}
	function loadInbounds() {
		note($('btInboundsNote'), W.loading, '');
		act('inbounds', {}).then(function (r) {
			var rows = objOf(r).inbounds || [];
			if (!good(r)) { note($('btInboundsNote'), msgOf(r), 'bad'); renderDynamicTable('btInboundsHead', 'btInboundsBody', [], [], '', 'id', msgOf(r)); return; }
			renderDynamicTable('btInboundsHead', 'btInboundsBody', [], rows, '', 'id', W.noInbounds);
			note($('btInboundsNote'), '', '');
		});
	}
	loaders.services = function () { loadServices(); loadCancels(); loadInbounds(); };
	$('btSvcSearchBtn').addEventListener('click', function () { var st = pg('services', loadServices); st.page = 1; loadServices(); });
	$('btSvcSearch').addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { var st = pg('services', loadServices); st.page = 1; loadServices(); } });
	$('btCancelSearchBtn').addEventListener('click', function () { var st = pg('cancels', loadCancels); st.page = 1; loadCancels(); });
	$('btCancelSearch').addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { var st = pg('cancels', loadCancels); st.page = 1; loadCancels(); } });
	$('btServicesBody').addEventListener('click', function (ev) {
		var b = ev.target.closest ? ev.target.closest('[data-dynact]') : null;
		if (!b) { return; }
		btConfirm(W.del, W.confirmDeleteService, true).then(function (ok) {
			if (!ok) { return; }
			act(b.getAttribute('data-dynact'), { id: b.getAttribute('data-id') }).then(function (r) {
				note($('btServicesNote'), good(r) ? msgOf(r, W.removed) : msgOf(r), good(r) ? 'ok' : 'bad');
				loadServices();
			});
		});
	});
	$('btCancelsBody').addEventListener('click', function (ev) {
		var b = ev.target.closest ? ev.target.closest('[data-dynact]') : null;
		if (!b) { return; }
		btConfirm(W.del, W.confirmDeleteCancel, true).then(function (ok) {
			if (!ok) { return; }
			act(b.getAttribute('data-dynact'), { id: b.getAttribute('data-id') }).then(function (r) {
				note($('btCancelsNote'), good(r) ? msgOf(r, W.removed) : msgOf(r), good(r) ? 'ok' : 'bad');
				loadCancels();
			});
		});
	});

	/* ---------- content: texts, main keyboard, categories ---------- */
	function loadTexts() {
		note($('btTextsNote'), W.loading, '');
		act('texts', {}).then(function (r) {
			var o = objOf(r);
			if (!good(r)) { note($('btTextsNote'), msgOf(r), 'bad'); return; }
			$('btTextsJson').value = o.texts || '';
			note($('btTextsNote'), o.exists === false ? "text.json \u0435\u0449\u0451 \u043d\u0435 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u0435\u0442; \u043f\u0440\u0438 \u0441\u043e\u0445\u0440\u0430\u043d\u0435\u043d\u0438\u0438 \u043e\u043d \u0431\u0443\u0434\u0435\u0442 \u0441\u043e\u0437\u0434\u0430\u043d." : '', '');
		});
	}
	$('btTextsSave').addEventListener('click', function () {
		var raw = $('btTextsJson').value;
		try { JSON.parse(raw); } catch (e) { note($('btTextsNote'), "\u0422\u0435\u043a\u0441\u0442 \u043d\u0435 \u044f\u0432\u043b\u044f\u0435\u0442\u0441\u044f \u043a\u043e\u0440\u0440\u0435\u043a\u0442\u043d\u044b\u043c JSON.", 'bad'); return; }
		note($('btTextsNote'), W.loading, '');
		act('texts_save', { texts: raw }).then(function (r) {
			note($('btTextsNote'), good(r) ? msgOf(r, W.saved) : msgOf(r), good(r) ? 'ok' : 'bad');
		});
	});
	$('btTextsReload').addEventListener('click', loadTexts);

	var kbRows = [];
	function kbCollect() {
		var rows = [];
		Array.prototype.forEach.call(document.querySelectorAll('#btKbRows .bt-kb-row'), function (row) {
			var line = [];
			Array.prototype.forEach.call(row.querySelectorAll('input[data-kb]'), function (inp) {
				var v = inp.value.trim();
				if (v) { line.push(v); }
			});
			if (line.length) { rows.push(line); }
		});
		return rows;
	}
	function kbDraw(rows) {
		kbRows = rows;
		$('btKbRows').innerHTML = rows.length ? rows.map(function (row, ri) {
			return '<div class="bt-kb-row" data-row="' + ri + '"><div class="bt-kb-btns">' + row.map(function (t, bi) {
				return '<span class="bt-kb-btn"><input type="text" data-kb value="' + esc(t) + '" dir="auto" placeholder="' + esc(W.kbText) + '"><button type="button" class="bt-kb-x" data-kb-rm="' + ri + '-' + bi + '" title="' + esc(W.remove) + '"><i class="fa-solid fa-xmark"></i></button></span>';
			}).join('') + '</div><button type="button" class="bt-btn small" data-kb-add="' + ri + '"><i class="fa-solid fa-plus"></i> ' + esc(W.addButton) + '</button><button type="button" class="bt-btn small danger" data-kb-delrow="' + ri + '" title="' + esc(W.removeRow) + '"><i class="fa-solid fa-trash"></i></button></div>';
		}).join('') : '<div class="bt-empty">' + esc(W.noKeyboard) + '</div>';
	}
	function kbFromApi(rows) {
		return (rows || []).map(function (row) {
			if (!Array.isArray(row)) { return []; }
			return row.map(function (b) { return b && b.text != null ? String(b.text) : (typeof b === 'string' ? b : ''); }).filter(function (t) { return t !== ''; });
		}).filter(function (row) { return row.length; });
	}
	function loadKeyboard() {
		note($('btKbNote'), W.loading, '');
		act('keyboard_get', {}).then(function (r) {
			if (!good(r)) { note($('btKbNote'), msgOf(r), 'bad'); return; }
			kbDraw(kbFromApi(objOf(r).keyboard));
			note($('btKbNote'), '', '');
		});
	}
	$('btKbRows').addEventListener('click', function (ev) {
		var add = ev.target.closest ? ev.target.closest('[data-kb-add]') : null;
		var rm = ev.target.closest ? ev.target.closest('[data-kb-rm]') : null;
		var dr = ev.target.closest ? ev.target.closest('[data-kb-delrow]') : null;
		if (add) {
			var rows = kbCollect();
			var ri = parseInt(add.getAttribute('data-kb-add'), 10);
			if (rows[ri]) { rows[ri].push(''); }
			kbDraw(rows);
			return;
		}
		if (rm) {
			var parts = rm.getAttribute('data-kb-rm').split('-');
			var rows2 = kbCollect();
			if (rows2[+parts[0]]) { rows2[+parts[0]].splice(+parts[1], 1); }
			kbDraw(rows2.filter(function (row) { return row.length; }));
			return;
		}
		if (dr) {
			var rows3 = kbCollect();
			rows3.splice(parseInt(dr.getAttribute('data-kb-delrow'), 10), 1);
			kbDraw(rows3);
		}
	});
	$('btKbAddRow').addEventListener('click', function () { var rows = kbCollect(); rows.push(['']); kbDraw(rows); });
	$('btKbSave').addEventListener('click', function () {
		var rows = kbCollect();
		var payload = rows.map(function (row) { return row.map(function (t) { return { text: t }; }); });
		note($('btKbNote'), W.loading, '');
		act('keyboard_save', { keyboard: payload }).then(function (r) {
			note($('btKbNote'), good(r) ? msgOf(r, W.saved) : msgOf(r), good(r) ? 'ok' : 'bad');
			if (good(r)) { kbDraw(kbFromApi(objOf(r).keyboard || payload)); }
		});
	});
	$('btKbReset').addEventListener('click', function () {
		btConfirm(W.kbReset || W.reset || 'Reset', W.confirmResetKb, true).then(function (ok) {
			if (!ok) { return; }
			act('keyboard_reset', {}).then(function (r) {
				note($('btKbNote'), good(r) ? msgOf(r, W.ok) : msgOf(r), good(r) ? 'ok' : 'bad');
				if (good(r)) { loadKeyboard(); }
			});
		});
	});

	function resetCatForm() {
		$('btCatId').value = '0';
		$('btCatRemark').value = '';
		$('btCatCancel').classList.add('bt-hidden');
	}
	function loadCategories() {
		note($('btCatNote'), W.loading, '');
		act('categories', {}).then(function (r) {
			var rows = objOf(r).categories || [], body = $('btCategoriesBody');
			window.__btCats = rows;
			if (!good(r)) { body.innerHTML = '<tr><td colspan="3" class="bt-empty">' + esc(msgOf(r)) + '</td></tr>'; note($('btCatNote'), '', ''); return; }
			if (!rows.length) { body.innerHTML = '<tr><td colspan="3" class="bt-empty">' + esc(W.noCategories) + '</td></tr>'; note($('btCatNote'), '', ''); return; }
			body.innerHTML = rows.map(function (c) {
				return '<tr><td class="bt-num">' + num(c.id) + '</td><td>' + esc(c.remark || '—') + '</td>' +
					'<td><div class="bt-row-actions">' +
					'<button type="button" class="bt-btn small" data-cact="edit" data-id="' + esc(c.id) + '"><i class="fa-solid fa-pen"></i> ' + esc(W.edit) + '</button>' +
					'<button type="button" class="bt-btn small danger" data-cact="del" data-id="' + esc(c.id) + '"><i class="fa-solid fa-trash"></i> ' + esc(W.del) + '</button>' +
					'</div></td></tr>';
			}).join('');
			note($('btCatNote'), '', '');
		});
	}
	$('btCatSave').addEventListener('click', function () {
		var remark = $('btCatRemark').value.trim();
		if (!remark) { return; }
		act('category_save', { id: $('btCatId').value || 0, remark: remark }).then(function (r) {
			note($('btCatNote'), good(r) ? msgOf(r, W.saved) : msgOf(r), good(r) ? 'ok' : 'bad');
			if (good(r)) { resetCatForm(); loadCategories(); }
		});
	});
	$('btCatCancel').addEventListener('click', resetCatForm);
	$('btCategoriesBody').addEventListener('click', function (ev) {
		var b = ev.target.closest ? ev.target.closest('[data-cact]') : null;
		if (!b) { return; }
		var id = b.getAttribute('data-id');
		if (b.getAttribute('data-cact') === 'edit') {
			var c = (window.__btCats || []).filter(function (x) { return String(x.id) === String(id); })[0];
			if (!c) { return; }
			$('btCatId').value = c.id;
			$('btCatRemark').value = c.remark || '';
			$('btCatCancel').classList.remove('bt-hidden');
			$('btCatRemark').focus();
			return;
		}
		btConfirm(W.del, W.confirmCategory, true).then(function (ok) {
			if (!ok) { return; }
			act('category_delete', { id: id }).then(function (r) {
				note($('btCatNote'), good(r) ? msgOf(r, W.removed) : msgOf(r), good(r) ? 'ok' : 'bad');
				loadCategories();
			});
		});
	});
	loaders.content = function () { loadTexts(); loadKeyboard(); loadCategories(); };

	/* ---------- settings and X-UI ---------- */
	function loadSettings() {
		note($('btSetNote'), W.loading, '');
		act('settings', {}).then(function (r) {
			var s = objOf(r).settings || {};
			if (!good(r)) { note($('btSetNote'), msgOf(r), 'bad'); return; }
			$('btSetToken').value = s.bot_token || '';
			$('btSetAdmin').value = s.admin_id || '';
			$('btSetSupport').value = s.support || '';
			$('btSetCard').value = s.card_number || '';
			note($('btSetNote'), '', '');
		});
	}
	function loadXui() {
		note($('btXuiNote'), W.loading, '');
		act('xui_list', {}).then(function (r) {
			var rows = objOf(r).rows || [], body = $('btXuiBody');
			window.__btXui = rows;
			if (!good(r)) { body.innerHTML = '<tr><td colspan="4" class="bt-empty">' + esc(msgOf(r)) + '</td></tr>'; note($('btXuiNote'), '', ''); return; }
			if (!rows.length) { body.innerHTML = '<tr><td colspan="4" class="bt-empty">' + esc(W.noXui) + '</td></tr>'; note($('btXuiNote'), '', ''); return; }
			body.innerHTML = rows.map(function (x) {
				return '<tr><td>' + esc(x.codepanel || '—') + '</td><td>' + esc(x.protocol || '—') + '</td>' +
					'<td class="bt-url" title="' + esc(x.setting || '') + '">' + esc(x.setting || '—') + '</td>' +
					'<td><button type="button" class="bt-btn small" data-xact="edit" data-code="' + esc(x.codepanel || '') + '"><i class="fa-solid fa-pen"></i> ' + esc(W.edit) + '</button></td></tr>';
			}).join('');
			note($('btXuiNote'), '', '');
		});
	}
	loaders.settings = function () { loadSettings(); loadXui(); };
	$('btSetSave').addEventListener('click', function () {
		note($('btSetNote'), W.loading, '');
		act('settings_save', { values: {
			bot_token: $('btSetToken').value.trim(),
			admin_id: $('btSetAdmin').value.trim(),
			support: $('btSetSupport').value.trim(),
			card_number: $('btSetCard').value.trim()
		} }).then(function (r) {
			note($('btSetNote'), good(r) ? msgOf(r, W.saved) : msgOf(r), good(r) ? 'ok' : 'bad');
		}).catch(function () { note($('btSetNote'), W.failed, 'bad'); });
	});
	$('btXuiSave').addEventListener('click', function () {
		var setting = $('btXuiSetting').value.trim();
		if (setting) {
			try { JSON.parse(setting); } catch (e) { note($('btXuiNote'), "\u0422\u0435\u043a\u0441\u0442 \u043d\u0435 \u044f\u0432\u043b\u044f\u0435\u0442\u0441\u044f \u043a\u043e\u0440\u0440\u0435\u043a\u0442\u043d\u044b\u043c JSON.", 'bad'); return; }
		}
		note($('btXuiNote'), W.loading, '');
		act('xui_save', { codepanel: $('btXuiCode').value.trim(), protocol: $('btXuiProto').value.trim(), setting: setting }).then(function (r) {
			note($('btXuiNote'), good(r) ? msgOf(r, W.saved) : msgOf(r), good(r) ? 'ok' : 'bad');
			if (good(r)) { $('btXuiCode').value = ''; $('btXuiProto').value = ''; $('btXuiSetting').value = ''; loadXui(); }
		});
	});
	$('btXuiBody').addEventListener('click', function (ev) {
		var b = ev.target.closest ? ev.target.closest('[data-xact]') : null;
		if (!b) { return; }
		var code = b.getAttribute('data-code');
		var x = (window.__btXui || []).filter(function (row) { return String(row.codepanel) === code; })[0];
		if (!x) { return; }
		$('btXuiCode').value = x.codepanel || '';
		$('btXuiProto').value = x.protocol || '';
		$('btXuiSetting').value = x.setting || '';
		$('btXuiSetting').focus();
	});

	/* ---------- send message ---------- */
	$('btSend').addEventListener('click', function () {
		var chat = $('btSendChat').value.trim(), text = $('btSendText').value.trim();
		if (!chat || !text) { note($('btSendNote'), W.needBoth, 'bad'); return; }
		note($('btSendNote'), W.loading, '');
		post(wsApi('bot/send'), { chat_id: chat, text: text }).then(function (r) {
			if (good(r)) { note($('btSendNote'), r.msg || W.sendOk, 'ok'); $('btSendText').value = ''; }
			else { note($('btSendNote'), msgOf(r), 'bad'); }
		}).catch(function () { note($('btSendNote'), W.failed, 'bad'); });
	});
	loaders.message = function () {};

	/* ---------- server management ---------- */
	function fmtBytes(n) {
		n = Number(n) || 0;
		if (n >= 1073741824) { return (n / 1073741824).toFixed(1) + ' GB'; }
		if (n >= 1048576) { return (n / 1048576).toFixed(1) + ' MB'; }
		if (n >= 1024) { return (n / 1024).toFixed(1) + ' KB'; }
		return n + ' B';
	}
	function kvHtml(pairs) {
		return pairs.map(function (p) {
			return '<div><span>' + esc(p[0]) + '</span><b title="' + esc(p[1]) + '">' + esc(p[1] == null || p[1] === '' ? '—' : p[1]) + '</b></div>';
		}).join('');
	}
	function loadServer() {
		note($('btServerNote'), W.loading, '');
		act('server_info', {}).then(function (r) {
			var o = objOf(r);
			if (!good(r)) { note($('btServerNote'), msgOf(r), 'bad'); return; }
			$('btServerInfo').innerHTML = kvHtml([
				["\u041f\u0443\u0442\u044c \u0443\u0441\u0442\u0430\u043d\u043e\u0432\u043a\u0438", o.install_path],
				["\u0422\u0435\u043a\u0443\u0449\u0438\u0439 \u0434\u043e\u043c\u0435\u043d", o.domain],
				["\u0418\u043c\u044f \u0431\u0430\u0437\u044b \u0434\u0430\u043d\u043d\u044b\u0445", o.db_name],
				["\u0412\u0435\u0440\u0441\u0438\u044f PHP", o.php_version],
				["\u0421\u0432\u043e\u0431\u043e\u0434\u043d\u043e\u0435 \u043c\u0435\u0441\u0442\u043e \u043d\u0430 \u0434\u0438\u0441\u043a\u0435", fmtBytes(o.disk_free)],
				["\u0420\u0435\u0437\u0435\u0440\u0432\u043d\u044b\u0435 \u043a\u043e\u043f\u0438\u0438", String(o.backup_count != null ? o.backup_count : 0)],
				["\u0417\u0430\u0434\u0430\u0447\u0438 cron", String(o.cron_count != null ? o.cron_count : 0)],
				["\u0424\u0430\u0439\u043b \u0437\u0430\u0434\u0430\u0447\u0438 \u0440\u0435\u0437\u0435\u0440\u0432\u043d\u043e\u0433\u043e \u043a\u043e\u043f\u0438\u0440\u043e\u0432\u0430\u043d\u0438\u044f", o.backup_task ? W.yes : W.no],
				["\u041f\u0430\u043f\u043a\u0430 \u0434\u043e\u0441\u0442\u0443\u043f\u043d\u0430 \u0434\u043b\u044f \u0437\u0430\u043f\u0438\u0441\u0438", o.writable ? W.yes : W.no],
				["config.php \u0434\u043e\u0441\u0442\u0443\u043f\u0435\u043d \u0434\u043b\u044f \u0437\u0430\u043f\u0438\u0441\u0438", o.config_writable ? W.yes : W.no],
				["\u0414\u043e\u0441\u0442\u0443\u043f root", o.root ? W.yes : W.no],
				["\u041f\u043e\u0434\u0434\u0435\u0440\u0436\u043a\u0430 zip", o.zip ? W.yes : W.no],
				["\u041f\u043e\u0434\u0434\u0435\u0440\u0436\u043a\u0430 shell", o.shell ? W.yes : W.no],
				["\u0410\u0432\u0442\u043e\u043c\u0430\u0442\u0438\u0447\u0435\u0441\u043a\u043e\u0435 \u0440\u0435\u0437\u0435\u0440\u0432\u043d\u043e\u0435 \u043a\u043e\u043f\u0438\u0440\u043e\u0432\u0430\u043d\u0438\u0435", (o.schedule && o.schedule.freq) || 'off']
			]);
			if (o.schedule) {
				$('btSchedFreq').value = o.schedule.freq || 'off';
				$('btSchedKeep').value = o.schedule.keep != null ? o.schedule.keep : 10;
			}
			note($('btServerNote'), '', '');
		});
	}
	function loadDomains() {
		act('domains', {}).then(function (r) {
			var o = objOf(r);
			if (!good(r)) { note($('btDomainNote'), msgOf(r), 'bad'); return; }
			$('btDomainCurrent').value = o.domain || '';
			var sites = o.sites || [], body = $('btDomainSites');
			if (!sites.length) { body.innerHTML = '<tr><td colspan="3" class="bt-empty">' + esc(W.noDomains) + '</td></tr>'; return; }
			body.innerHTML = sites.map(function (s) {
				return '<tr><td dir="ltr" style="text-align:start">' + esc(s.file) + '</td><td><span class="bt-badge ' + (s.enabled ? 'ok' : '') + '">' + esc(s.enabled ? W.active : W.disabled) + '</span></td>' +
					'<td><button type="button" class="bt-btn small danger" data-site="' + esc(s.file) + '"><i class="fa-solid fa-trash"></i> ' + esc(W.remove) + '</button></td></tr>';
			}).join('');
		});
	}
	function loadBackups() {
		act('backups', {}).then(function (r) {
			var o = objOf(r), rows = o.backups || [], body = $('btBackupsBody');
			if (!good(r)) { body.innerHTML = '<tr><td colspan="4" class="bt-empty">' + esc(msgOf(r)) + '</td></tr>'; note($('btBackupNote'), '', ''); return; }
			if (o.schedule) {
				$('btSchedFreq').value = o.schedule.freq || 'off';
				$('btSchedKeep').value = o.schedule.keep != null ? o.schedule.keep : 10;
			}
			if (!rows.length) { body.innerHTML = '<tr><td colspan="4" class="bt-empty">' + esc(W.noBackups) + '</td></tr>'; return; }
			body.innerHTML = rows.map(function (b) {
				return '<tr><td dir="ltr" style="text-align:start">' + esc(b.name) + '</td><td class="bt-num">' + esc(fmtBytes(b.size)) + '</td><td class="bt-num">' + num(String(b.time || '').replace('T', ' ').slice(0, 19)) + '</td>' +
					'<td><div class="bt-row-actions">' +
					'<button type="button" class="bt-btn small" data-bact="dl" data-name="' + esc(b.name) + '"><i class="fa-solid fa-download"></i> Загрузка</button>' +
					'<button type="button" class="bt-btn small danger" data-bact="del" data-name="' + esc(b.name) + '"><i class="fa-solid fa-trash"></i> ' + esc(W.del) + '</button>' +
					'</div></td></tr>';
			}).join('');
		});
	}
	function loadCrons() {
		act('crons', {}).then(function (r) {
			var o = objOf(r), lines = o.crons || [], body = $('btCronsBody');
			if (!good(r)) { body.innerHTML = '<tr><td colspan="3" class="bt-empty">' + esc(msgOf(r)) + '</td></tr>'; note($('btCronNote'), '', ''); return; }
			if (!lines.length) { body.innerHTML = '<tr><td colspan="3" class="bt-empty">' + esc(W.noCrons) + '</td></tr>'; note($('btCronNote'), '', ''); return; }
			body.innerHTML = lines.map(function (line, i) {
				return '<tr><td class="bt-num">' + (i + 1) + '</td><td dir="ltr" style="text-align:start;white-space:normal;word-break:break-word">' + esc(line) + '</td>' +
					'<td><button type="button" class="bt-btn small danger" data-cron="' + i + '"><i class="fa-solid fa-trash"></i> ' + esc(W.del) + '</button></td></tr>';
			}).join('');
			note($('btCronNote'), o.available === false ? "crontab \u043d\u0435\u0434\u043e\u0441\u0442\u0443\u043f\u0435\u043d \u043d\u0430 \u044d\u0442\u043e\u043c \u0441\u0435\u0440\u0432\u0435\u0440\u0435." : '', o.available === false ? 'bad' : '');
		});
	}
	loaders.server = function () { loadServer(); loadDomains(); loadBackups(); loadCrons(); };
	$('btSrvRefresh').addEventListener('click', function () { loadServer(); loadDomains(); loadBackups(); loadCrons(); });
	$('btSrvUpdateMain').addEventListener('click', function () {
		btConfirm(W.updateMain || 'Update', W.confirmUpdate).then(function (ok) {
			if (!ok) { return; }
			note($('btServerNote'), W.loading, '');
			act('server_update', { channel: 'main' }).then(function (r) {
				note($('btServerNote'), good(r) ? msgOf(r, W.ok) : msgOf(r), good(r) ? 'ok' : 'bad');
				loadServer();
			}).catch(function () { note($('btServerNote'), W.failed, 'bad'); });
		});
	});
	$('btSrvUpdateRelease').addEventListener('click', function () {
		btConfirm(W.updateRelease || 'Update', W.confirmUpdateRelease).then(function (ok) {
			if (!ok) { return; }
			note($('btServerNote'), W.loading, '');
			act('server_update', { channel: 'release' }).then(function (r) {
				note($('btServerNote'), good(r) ? msgOf(r, W.ok) : msgOf(r), good(r) ? 'ok' : 'bad');
				loadServer();
			}).catch(function () { note($('btServerNote'), W.failed, 'bad'); });
		});
	});
	$('btSrvSsl').addEventListener('click', function () {
		btConfirm(W.ssl || 'SSL', W.confirmSsl).then(function (ok) {
			if (!ok) { return; }
			note($('btServerNote'), W.loading, '');
			act('ssl_renew', {}).then(function (r) {
				note($('btServerNote'), good(r) ? msgOf(r, W.ok) : msgOf(r), good(r) ? 'ok' : 'bad');
			}).catch(function () { note($('btServerNote'), W.failed, 'bad'); });
		});
	});
	$('btSrvRemoveFiles').addEventListener('click', function () {
		btConfirm(W.removeFiles || 'Remove', W.confirmRemoveFiles, true).then(function (ok) {
			if (!ok) { return; }
			note($('btServerNote'), W.loading, '');
			act('server_remove', { scope: 'files' }).then(function (r) {
				note($('btServerNote'), good(r) ? msgOf(r, W.removed) : msgOf(r), good(r) ? 'ok' : 'bad');
				loadServer();
			}).catch(function () { note($('btServerNote'), W.failed, 'bad'); });
		});
	});
	$('btSrvRemoveAll').addEventListener('click', function () {
		btDialog({
			title: W.removeAll || 'Remove',
			icon: 'fa-solid fa-triangle-exclamation',
			danger: true,
			html: '<p class="bt-modal-text">' + esc(W.confirmRemoveAll) + '</p>',
			fields: [{ key: 'ack', type: 'checkbox', label: "\u042f \u043f\u043e\u043d\u0438\u043c\u0430\u044e, \u0447\u0442\u043e \u0444\u0430\u0439\u043b\u044b \u0431\u043e\u0442\u0430 \u0438 \u0435\u0433\u043e \u0431\u0430\u0437\u0430 \u0434\u0430\u043d\u043d\u044b\u0445 \u0431\u0443\u0434\u0443\u0442 \u0443\u0434\u0430\u043b\u0435\u043d\u044b." }],
			okText: W.removeAll || 'Remove'
		}).then(function (v) {
			if (!v || !v.ack) { return; }
			note($('btServerNote'), W.loading, '');
			act('server_remove', { scope: 'all' }).then(function (r) {
				note($('btServerNote'), good(r) ? msgOf(r, W.removed) : msgOf(r), good(r) ? 'ok' : 'bad');
				loadServer();
			}).catch(function () { note($('btServerNote'), W.failed, 'bad'); });
		});
	});
	$('btDomainChange').addEventListener('click', function () {
		var d = $('btDomainNew').value.trim();
		if (!d) { return; }
		btConfirm(W.domainChange || 'Domain', W.domainChange + ' — ' + d + ' ?').then(function (ok) {
			if (!ok) { return; }
			note($('btDomainNote'), W.loading, '');
			act('domain_change', { domain: d }).then(function (r) {
				note($('btDomainNote'), good(r) ? msgOf(r, W.ok) : msgOf(r), good(r) ? 'ok' : 'bad');
				if (good(r)) { $('btDomainNew').value = ''; loadDomains(); }
			}).catch(function () { note($('btDomainNote'), W.failed, 'bad'); });
		});
	});
	$('btDomainRemove').addEventListener('click', function () {
		note($('btDomainNote'), "\u0427\u0442\u043e\u0431\u044b \u0443\u0434\u0430\u043b\u0438\u0442\u044c \u043a\u043e\u043d\u0444\u0438\u0433\u0443\u0440\u0430\u0446\u0438\u044e \u0434\u043e\u043c\u0435\u043d\u0430, \u0432\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u0435\u0451 \u0432 \u0442\u0430\u0431\u043b\u0438\u0446\u0435 \u043d\u0438\u0436\u0435.", '');
	});
	$('btDomainSites').addEventListener('click', function (ev) {
		var b = ev.target.closest ? ev.target.closest('[data-site]') : null;
		if (!b) { return; }
		btConfirm(W.remove || 'Remove', W.confirmSite, true).then(function (ok) {
			if (!ok) { return; }
			act('domain_remove', { file: b.getAttribute('data-site') }).then(function (r) {
				note($('btDomainNote'), good(r) ? msgOf(r, W.removed) : msgOf(r), good(r) ? 'ok' : 'bad');
				loadDomains();
			});
		});
	});
	$('btBackupCreate').addEventListener('click', function () {
		note($('btBackupNote'), W.loading, '');
		act('backup_create', { send: 0 }).then(function (r) {
			note($('btBackupNote'), good(r) ? msgOf(r, W.ok) : msgOf(r), good(r) ? 'ok' : 'bad');
			loadBackups();
		}).catch(function () { note($('btBackupNote'), W.failed, 'bad'); });
	});
	$('btBackupSend').addEventListener('click', function () {
		note($('btBackupNote'), W.loading, '');
		act('backup_create', { send: 1 }).then(function (r) {
			note($('btBackupNote'), good(r) ? (W.backupSent + (objOf(r).sent ? '' : ' — ' + "\u043d\u0435 \u043e\u0442\u043f\u0440\u0430\u0432\u043b\u0435\u043d\u043e (\u043f\u0440\u043e\u0432\u0435\u0440\u044c\u0442\u0435 Telegram ID \u0430\u0434\u043c\u0438\u043d\u0438\u0441\u0442\u0440\u0430\u0442\u043e\u0440\u0430 \u0432 \u043d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0430\u0445)")) : msgOf(r), good(r) ? 'ok' : 'bad');
			loadBackups();
		}).catch(function () { note($('btBackupNote'), W.failed, 'bad'); });
	});
	$('btSchedSave').addEventListener('click', function () {
		note($('btBackupNote'), W.loading, '');
		act('backup_schedule', { freq: $('btSchedFreq').value, keep: $('btSchedKeep').value.trim() }).then(function (r) {
			note($('btBackupNote'), good(r) ? msgOf(r, W.saved) : msgOf(r), good(r) ? 'ok' : 'bad');
			loadCrons();
		}).catch(function () { note($('btBackupNote'), W.failed, 'bad'); });
	});
	$('btBackupFile').addEventListener('change', function () {
		var f = this.files && this.files[0];
		if (!f) { return; }
		var rd = new FileReader();
		rd.onload = function () { $('btBackupSql').value = String(rd.result || ''); };
		rd.readAsText(f);
	});
	$('btBackupImport').addEventListener('click', function () {
		var sql = $('btBackupSql').value.trim();
		if (!sql) { note($('btBackupNote'), W.importSql, 'bad'); return; }
		btConfirm(W.importBackup || 'Import', W.confirmImport, true).then(function (ok) {
			if (!ok) { return; }
			note($('btBackupNote'), W.loading, '');
			act('backup_import', { sql: sql }).then(function (r) {
				note($('btBackupNote'), good(r) ? msgOf(r, W.imported) : msgOf(r), good(r) ? 'ok' : 'bad');
				if (good(r)) { $('btBackupSql').value = ''; $('btBackupFile').value = ''; }
			}).catch(function () { note($('btBackupNote'), W.failed, 'bad'); });
		});
	});
	$('btBackupsBody').addEventListener('click', function (ev) {
		var b = ev.target.closest ? ev.target.closest('[data-bact]') : null;
		if (!b) { return; }
		var name = b.getAttribute('data-name');
		if (b.getAttribute('data-bact') === 'dl') {
			note($('btBackupNote'), W.loading, '');
			act('backup_download', { name: name }).then(function (r) {
				var o = objOf(r);
				if (!good(r) || !o.content) { note($('btBackupNote'), msgOf(r), 'bad'); return; }
				var blob = new Blob([o.content], { type: 'application/sql' });
				var a = document.createElement('a');
				a.href = URL.createObjectURL(blob);
				a.download = o.name || name;
				document.body.appendChild(a);
				a.click();
				setTimeout(function () { URL.revokeObjectURL(a.href); if (a.parentNode) { a.parentNode.removeChild(a); } }, 500);
				note($('btBackupNote'), W.ok, 'ok');
			}).catch(function () { note($('btBackupNote'), W.failed, 'bad'); });
			return;
		}
		btConfirm(W.del, W.confirmBackup, true).then(function (ok) {
			if (!ok) { return; }
			act('backup_delete', { name: name }).then(function (r) {
				note($('btBackupNote'), good(r) ? msgOf(r, W.removed) : msgOf(r), good(r) ? 'ok' : 'bad');
				loadBackups();
			});
		});
	});
	$('btCronsBody').addEventListener('click', function (ev) {
		var b = ev.target.closest ? ev.target.closest('[data-cron]') : null;
		if (!b) { return; }
		btConfirm(W.del, W.confirmCron, true).then(function (ok) {
			if (!ok) { return; }
			act('cron_delete', { index: parseInt(b.getAttribute('data-cron'), 10) }).then(function (r) {
				note($('btCronNote'), good(r) ? msgOf(r, W.removed) : msgOf(r), good(r) ? 'ok' : 'bad');
				loadCrons();
			});
		});
	});

	/* ---------- init ---------- */
	function loadAll() {
		loadStatus();
		if (currentTab !== 'overview' && loaders[currentTab]) { loaders[currentTab](); }
	}
	$('btRefreshTop').addEventListener('click', function () {
		post(wsApi('bot/state'), {}).then(function (r) {
			fillState(r && r.state ? r.state : r);
			if (window.__btConnected) { loadAll(); }
		}).catch(function () {});
	});
	get(wsApi('bot/install-status')).then(function (r) {
		if (r && r.local) { drawLocal(r.local, r.state); }
		if (r && r.panel_db) { btPanelDb = r.panel_db; }
		applyDbAuto();
	}).catch(function () { applyDbAuto(); });
	get(wsApi('bot/state')).then(function (r) {
		fillState(r && r.state ? r.state : r);
	}).catch(function () {});
})();
