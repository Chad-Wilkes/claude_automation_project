import { $, $$, browser } from '@wdio/globals'
import BasePage from './base.js'

class InsightsPage extends BasePage {

    get pageTitle () {
        return $('span=Insights');
    }

    get casesOverviewTitle () {
        return $('span=Cases Overview');
    }

    tile (tileName) {
        return $$(`span=${tileName}`)[0].parentElement().parentElement();
    }

    tileValue (tileName) {
        return $$(`span=${tileName}`)[0].parentElement().nextElement();
    }

    get totalCasesExpect () {
        return $('span*=Total:');
    }

    async totalCases () {
        const text = await this.totalCasesExpect.getText();
        return Number(text.split(' ')[1]);
    }

    async legendEntries () {
        const legend = [];
        const entries = await $$('svg text');
        for (const entry of entries) {
            const text = await entry.getText();
            const parts = text.split(' - ');
            if (parts.length === 2 && !isNaN(Number(parts[0]))) {
                legend.push(text);
            }
        }
        return legend;
    }

    async statusCounts () {
        const counts = [];
        const legend = await this.legendEntries();
        for (const text of legend) {
            counts.push(Number(text.split(' - ')[0]));
        }
        return counts;
    }

    timeTile (tileName) {
        return $(`span=${tileName}`).parentElement().parentElement().parentElement();
    }

    get combinedStatusesToggle () {
        return $('label=Show Combined Statuses');
    }

    async clickCombinedStatusesToggle () {
        await this.combinedStatusesToggle.click();
    }

    async waitForLegend (shown) {
        await browser.waitUntil(async () => {
            const counts = await this.statusCounts();
            return (counts.length > 0) === shown;
        });
    }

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
