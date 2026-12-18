import { $ } from '@wdio/globals'
import BasePage from './base.js'

class ClientsPage extends BasePage {

    get searchInput () {
        return $('[data-testid="search-input"]');
    }

    get createButton () {
        return $('[data-testid="parties-create-button"]');
    }

    get importButton () {
        return $('[data-testid="parties-import-button"]');
    }

    get adminActionsButton () {
        return $('[data-testid="parties-admin-actions-button"]');
    }

    get informationButton () {
        return $('[aria-label="information"]');
    }
}

export default new ClientsPage();
