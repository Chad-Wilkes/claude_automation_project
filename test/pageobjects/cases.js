import { $, $$, browser } from '@wdio/globals'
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

    async searchFor (text) {
        await this.searchInput.setValue(text);
    }

    async clearSearch () {
        await this.searchInput.click();
        await browser.keys(['Control', 'a']);
        await browser.keys('Backspace');
    }

    get errorExpect () {
        return $('[role="alert"]');
    }

    get boldMarkupExpect () {
        return $('b');
    }

    get tableRows () {
        return $$('[role="row"]');
    }

    get firstCaseRow () {
        return $$('[role="row"]')[1];
    }

    async clickFiltersButton () {
        await this.filtersButton.click();
    }

    get clearFiltersButton () {
        return $('[data-testid="case-filter-clear-filters-button"]');
    }

    get filterOptions () {
        return $$('[data-testid^="case-filter-add-user-filter-button"]');
    }

    get board () {
        return $('[data-testid="cases-board"]');
    }

    get firstBoardColumn () {
        return $$('[data-testid^="cases-board-column"]')[0];
    }

    async clickBoardTab () {
        await this.boardTab.click();
    }

    async clickTableTab () {
        await this.tableTab.click();
    }

    async clickInformationButton () {
        await this.informationButton.click();
    }

    get informationTextExpect () {
        return $('[role="note"]');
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
