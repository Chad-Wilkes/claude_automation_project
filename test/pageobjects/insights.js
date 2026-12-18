import { $ } from '@wdio/globals'
import BasePage from './base.js'

class InsightsPage extends BasePage {

    get pageTitle () {
        return $('span=Insights');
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
