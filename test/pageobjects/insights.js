import { $, $$ } from '@wdio/globals'
import BasePage from './base.js'

class InsightsPage extends BasePage {

    get pageTitle () {
        return $('span=Insights');
    }

    get casesOverviewTitle () {
        return $('span=Cases Overview');
    }

    // The tile is two levels above its name; the first match on the page is the one in Cases Overview
    tile (tileName) {
        return $$(`span=${tileName}`)[0].parentElement().parentElement();
    }

    // The number sits in the div right after the one holding the tile name
    tileValue (tileName) {
        return $$(`span=${tileName}`)[0].parentElement().nextElement();
    }

    // Move the mouse off the tabs so a hover tooltip does not cover the next tab
    async moveMouseAway () {
        await this.pageTitle.moveTo();
    }

    get financialSectionTitle () {
        return $('span=Revenue, Cost, and Margin');
    }

    tileTitle (tileName) {
        return $(`span=${tileName}`);
    }

    get errorExpect () {
        return $('[role="alert"]');
    }

    get caseOperationsTab () {
        return $('[data-testid="tab-insights-tabs-caseInsights"]');
    }

    async clickCaseOperationsTab () {
        await this.caseOperationsTab.click();
    }

    get billablesInsightsTab () {
        return $('[data-testid="tab-insights-tabs-billableInsights"]');
    }

    async clickBillablesInsightsTab () {
        await this.billablesInsightsTab.click();
    }

    get financialPerformanceTab () {
        return $('[data-testid="tab-insights-tabs-financialPerformance"]');
    }

    async clickFinancialPerformanceTab () {
        await this.financialPerformanceTab.click();
    }

    get timePeriodFilter () {
        return $('[data-testid="time-period-filter-menu"]');
    }

    get caseTypeFilter () {
        return $('[data-testid="case-type-filter-menu"]');
    }
}

export default new InsightsPage();
