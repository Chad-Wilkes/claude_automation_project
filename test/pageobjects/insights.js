import { $, $$, browser } from '@wdio/globals'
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

    get totalCasesExpect () {
        return $('span*=Total:');
    }

    // The total text reads "Total: 17 Cases", so the number is the second word
    async totalCases () {
        const text = await this.totalCasesExpect.getText();
        return Number(text.split(' ')[1]);
    }

    // Each legend entry reads "2 - Active"; this collects the number before the dash from every entry
    async statusCounts () {
        const counts = [];
        const entries = await $$('svg text');
        for (const entry of entries) {
            const parts = (await entry.getText()).split(' - ');
            if (parts.length === 2 && !isNaN(Number(parts[0]))) {
                counts.push(Number(parts[0]));
            }
        }
        return counts;
    }

    // These tiles hold the name, the number and the unit; the tile is three levels above its name
    timeTile (tileName) {
        return $(`span=${tileName}`).parentElement().parentElement().parentElement();
    }

    get combinedStatusesToggle () {
        return $('label=Show Combined Statuses');
    }

    async clickCombinedStatusesToggle () {
        await this.combinedStatusesToggle.click();
    }

    // Waits until the legend is shown (true) or hidden (false), because the chart redraws after the click
    async waitForLegend (shown) {
        await browser.waitUntil(async () => {
            const counts = await this.statusCounts();
            return (counts.length > 0) === shown;
        });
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

    // The page has two elements with this test id and only the first one opens the list
    get caseTypeFilter () {
        return $$('[data-testid="case-type-filter-menu"]')[0];
    }

    async clickCaseTypeFilter () {
        await this.caseTypeFilter.click();
    }

    get allCaseTypesOption () {
        return $('[role="option"]=All Case Types');
    }

    get caseTypeOptions () {
        return $$('[role="option"]');
    }
}

export default new InsightsPage();
