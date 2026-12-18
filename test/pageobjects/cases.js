import { $ } from '@wdio/globals'
import BasePage from './base.js'

class CasesPage extends BasePage {

    get pageTitle () {
        return $('span=Cases');
    }

    get searchInput () {
        return $('[data-testid="search-input"]');
    }

    get filtersButton () {
        return $('[data-testid="cases-page-filters-button"]');
    }

    get createCaseButton () {
        return $('[data-testid="cases-page-create-case-button"]');
    }

    get adminActionsButton () {
        return $('[data-testid="cases-page-admin-actions-button"]');
    }

    get informationButton () {
        return $('[aria-label="information"]');
    }

    get tableTab () {
        return $('aria/Table');
    }

    get boardTab () {
        return $('aria/Board');
    }

    headerCell (headerName) {
        return $(`[role="columnheader"]=${headerName}`);
    }
}

export default new CasesPage();
