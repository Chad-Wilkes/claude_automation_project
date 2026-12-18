import { $, $$, browser } from '@wdio/globals'
import BasePage from './base.js'

class ClientsPage extends BasePage {

    get pageTitle () {
        return $('span=Clients / 3rd Parties');
    }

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

    async searchFor (text) {
        await this.searchInput.setValue(text);
    }

    async clickInformationButton () {
        await this.informationButton.click();
    }

    get informationTextExpect () {
        return $('[role="note"]');
    }

    // Select all and delete, because clearValue() does not refresh the list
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

    get firstClientRow () {
        return $$('[role="row"]')[1];
    }

    clientRow (clientName) {
        return $(`[role="row"]*=${clientName}`);
    }

    headerCell (headerName) {
        return $(`[role="columnheader"]=${headerName}`);
    }
}

export default new ClientsPage();
