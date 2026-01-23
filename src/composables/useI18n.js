import { ref } from 'vue'
import { loadLocal, saveLocal } from './useLocalStorage.js'

const messages = {
  en: {
    'install.title': 'Add to Home Screen',
    'install.aria-label': 'Add to Home Screen',
    'install.ios': 'To add to home screen:\n1. Tap the Share button (⎙)\n2. Select "Add to Home Screen"',
    'install.mac': 'To bookmark:\nPress Cmd + D',
    'install.edge': 'Edge: Menu (⋯) → Apps → Install this site',
    'install.firefox': 'Firefox (Desktop): no built-in install dialog. For quick access bookmark this page (Ctrl + D) or use system tools to create a shortcut.',
    'install.default': 'To bookmark:\nPress Ctrl + D',
    'clear.title': 'Clear all data',
    'clear.aria-label': 'Clear all data',
    'calculator.title': '💰 Change Calculator',
    'calculator.total': 'Purchase Total',
    'calculator.payment': 'Money Given',
    'calculator.change': 'Change',
    'calculator.or': 'or',
    'calculator.copied': '✓ Copied',
    'converter.title': 'Currency Converter € ⇄ лв.',
    'converter.eur': 'Euro (€)',
    'converter.bgn': 'Leva (лв.)',
    'footer': '💡 JQ © 2026'
  },
  bg: {
    'install.title': 'Добави към началния екран',
    'install.aria-label': 'Добави към началния екран',
    'install.ios': 'За да добавите към началния екран:\n1. Натиснете бутона Споделяне (⎙)\n2. Изберете "Добави към начален екран"',
    'install.mac': 'За запазване като отметка:\nНатиснете Cmd + D',
    'install.edge': 'Edge: Меню (⋯) → Apps → Install this site',
    'install.firefox': 'Firefox (Desktop): няма вграден диалог за инсталиране. За бърз достъп запазете страницата като отметка (Ctrl + D) или използвайте системни инструменти за създаване на пряк път.',
    'install.default': 'За запазване като отметка:\nНатиснете Ctrl + D',
    'clear.title': 'Изчисти всички данни',
    'clear.aria-label': 'Изчисти всички данни',
    'calculator.title': '💰 Калкулатор за ресто',
    'calculator.total': 'Стойност на покупката',
    'calculator.payment': 'Дадени пари',
    'calculator.change': 'Ресто',
    'calculator.or': 'или',
    'calculator.copied': '✓ Копирано',
    'converter.title': 'Конвертор € ⇄ лв.',
    'converter.eur': 'Евро (€)',
    'converter.bgn': 'Лева (лв.)',
    'footer': '💡 JQ © 2026'
  },
  de: {
    'install.title': 'Zum Startbildschirm hinzufügen',
    'install.aria-label': 'Zum Startbildschirm hinzufügen',
    'install.ios': 'Zum Startbildschirm hinzufügen:\n1. Tippen Sie auf die Schaltfläche Teilen (⎙)\n2. Wählen Sie "Zum Startbildschirm hinzufügen"',
    'install.mac': 'Zum Lesezeichen hinzufügen:\nDrücken Sie Cmd + D',
    'install.edge': 'Edge: Menü (⋯) → Apps → Diese Website installieren',
    'install.firefox': 'Firefox (Desktop): kein integrierter Installationsdialog. Fügen Sie diese Seite als Lesezeichen hinzu (Strg + D) oder verwenden Sie Systemtools.',
    'install.default': 'Zum Lesezeichen hinzufügen:\nDrücken Sie Strg + D',
    'clear.title': 'Alle Daten löschen',
    'clear.aria-label': 'Alle Daten löschen',
    'calculator.title': '💰 Wechselgeldrechner',
    'calculator.total': 'Gesamtkaufpreis',
    'calculator.payment': 'Gezahlter Betrag',
    'calculator.change': 'Wechselgeld',
    'calculator.or': 'oder',
    'calculator.copied': '✓ Kopiert',
    'converter.title': 'Währungsumrechner € ⇄ лв.',
    'converter.eur': 'Euro (€)',
    'converter.bgn': 'Lewa (лв.)',
    'footer': '💡 JQ © 2026'
  },
  es: {
    'install.title': 'Añadir a la pantalla de inicio',
    'install.aria-label': 'Añadir a la pantalla de inicio',
    'install.ios': 'Para añadir a la pantalla de inicio:\n1. Toque el botón Compartir (⎙)\n2. Seleccione "Añadir a la pantalla de inicio"',
    'install.mac': 'Para marcar como favorito:\nPresione Cmd + D',
    'install.edge': 'Edge: Menú (⋯) → Aplicaciones → Instalar este sitio',
    'install.firefox': 'Firefox (Escritorio): sin diálogo de instalación integrado. Marque esta página como favorita (Ctrl + D) u use herramientas del sistema.',
    'install.default': 'Para marcar como favorito:\nPresione Ctrl + D',
    'clear.title': 'Borrar todos los datos',
    'clear.aria-label': 'Borrar todos los datos',
    'calculator.title': '💰 Calculadora de cambio',
    'calculator.total': 'Total de compra',
    'calculator.payment': 'Dinero dado',
    'calculator.change': 'Cambio',
    'calculator.or': 'o',
    'calculator.copied': '✓ Copiado',
    'converter.title': 'Conversor de divisas € ⇄ лв.',
    'converter.eur': 'Euro (€)',
    'converter.bgn': 'Leva (лв.)',
    'footer': '💡 JQ © 2026'
  },
  fr: {
    'install.title': 'Ajouter à l\'écran d\'accueil',
    'install.aria-label': 'Ajouter à l\'écran d\'accueil',
    'install.ios': 'Pour ajouter à l\'écran d\'accueil :\n1. Appuyez sur le bouton Partager (⎙)\n2. Sélectionnez "Ajouter à l\'écran d\'accueil"',
    'install.mac': 'Pour ajouter aux favoris :\nAppuyez sur Cmd + D',
    'install.edge': 'Edge : Menu (⋯) → Applications → Installer ce site',
    'install.firefox': 'Firefox (Bureau) : pas de dialogue d\'installation intégré. Ajoutez cette page aux favoris (Ctrl + D) ou utilisez les outils système.',
    'install.default': 'Pour ajouter aux favoris :\nAppuyez sur Ctrl + D',
    'clear.title': 'Effacer tous les données',
    'clear.aria-label': 'Effacer tous les données',
    'calculator.title': '💰 Calculatrice de monnaie',
    'calculator.total': 'Total d\'achat',
    'calculator.payment': 'Argent donné',
    'calculator.change': 'Monnaie',
    'calculator.or': 'ou',
    'calculator.copied': '✓ Copié',
    'converter.title': 'Convertisseur de devises € ⇄ лв.',
    'converter.eur': 'Euro (€)',
    'converter.bgn': 'Leva (лв.)',
    'footer': '💡 JQ © 2026'
  },
  it: {
    'install.title': 'Aggiungi alla schermata home',
    'install.aria-label': 'Aggiungi alla schermata home',
    'install.ios': 'Per aggiungere alla schermata home:\n1. Tocca il pulsante Condividi (⎙)\n2. Seleziona "Aggiungi alla schermata home"',
    'install.mac': 'Per aggiungere ai segnalibri:\nPremi Cmd + D',
    'install.edge': 'Edge: Menu (⋯) → App → Installa questo sito',
    'install.firefox': 'Firefox (Desktop): nessuna finestra di dialogo di installazione integrata. Aggiungi questa pagina ai segnalibri (Ctrl + D) o usa gli strumenti di sistema.',
    'install.default': 'Per aggiungere ai segnalibri:\nPremi Ctrl + D',
    'clear.title': 'Cancella tutti i dati',
    'clear.aria-label': 'Cancella tutti i dati',
    'calculator.title': '💰 Calcolatore di resto',
    'calculator.total': 'Totale acquisto',
    'calculator.payment': 'Denaro dato',
    'calculator.change': 'Resto',
    'calculator.or': 'o',
    'calculator.copied': '✓ Copiato',
    'converter.title': 'Convertitore di valute € ⇄ лв.',
    'converter.eur': 'Euro (€)',
    'converter.bgn': 'Leva (лв.)',
    'footer': '💡 JQ © 2026'
  },
  ru: {
    'install.title': 'Добавить на главный экран',
    'install.aria-label': 'Добавить на главный экран',
    'install.ios': 'Чтобы добавить на главный экран:\n1. Нажмите кнопку Поделиться (⎙)\n2. Выберите "Добавить на главный экран"',
    'install.mac': 'Чтобы добавить в закладки:\nНажмите Cmd + D',
    'install.edge': 'Edge: Меню (⋯) → Приложения → Установить этот сайт',
    'install.firefox': 'Firefox (ПК): нет встроенного диалога установки. Добавьте эту страницу в закладки (Ctrl + D) или используйте системные инструменты.',
    'install.default': 'Чтобы добавить в закладки:\nНажмите Ctrl + D',
    'clear.title': 'Очистить все данные',
    'clear.aria-label': 'Очистить все данные',
    'calculator.title': '💰 Калькулятор сдачи',
    'calculator.total': 'Сумма покупки',
    'calculator.payment': 'Полученная сумма',
    'calculator.change': 'Сдача',
    'calculator.or': 'или',
    'calculator.copied': '✓ Скопировано',
    'converter.title': 'Конвертер валют € ⇄ лв.',
    'converter.eur': 'Евро (€)',
    'converter.bgn': 'Лева (лв.)',
    'footer': '💡 JQ © 2026'
  }
}

// Detect language from HTML lang attribute or browser preference
function detectLanguage() {
  const htmlLang = document.documentElement.lang || 'en'
  const savedLang = loadLocal('language', null)
  
  if (savedLang && messages[savedLang]) {
    return savedLang
  }
  
  const langCode = htmlLang.split('-')[0]
  return messages[langCode] ? langCode : 'en'
}

const currentLanguage = ref(detectLanguage())

export function useI18n() {
  function t(key) {
    return messages[currentLanguage.value][key] || messages.en[key] || key
  }

  function setLanguage(lang) {
    if (messages[lang]) {
      currentLanguage.value = lang
      saveLocal('language', lang)
      document.documentElement.lang = lang
      return true
    }
    return false
  }

  function getLanguage() {
    return currentLanguage.value
  }

  return {
    t,
    setLanguage,
    getLanguage,
    currentLanguage
  }
}
