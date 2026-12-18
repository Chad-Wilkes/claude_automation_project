import { $ } from '@wdio/globals'
import BasePage from './base.js'

class AccountSettingsPage extends BasePage {

    get errorExpect () {
        return $('[role="alert"]');
    }

    get accountInfoTab () {
        return $('[data-testid="account-settings-account-info-tab"]');
    }

    get settingsTab () {
        return $('[data-testid="account-settings-settings-tab"]');
    }

    get caseDataTypesTab () {
        return $('[data-testid="account-settings-case-data-tab"]');
    }

    get usersTab () {
        return $('[data-testid="account-settings-users-tab"]');
    }

    get auditHistoryTab () {
        return $('[data-testid="account-settings-audit-history-tab"]');
    }
}

export default new AccountSettingsPage();
