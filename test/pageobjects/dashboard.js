import { $ } from '@wdio/globals'
import BasePage from './base.js'

class DashboardPage extends BasePage {

    get pageTitle () {
        return $('span=My Cases');
    }

    get searchInput () {
        return $('[data-testid="search-input"]');
    }

    headerCell (headerName) {
        return $(`[role="columnheader"]=${headerName}`);
    }
}

export default new DashboardPage();
