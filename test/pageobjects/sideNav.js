import { $, $$ } from '@wdio/globals'
import BasePage from './base.js'

class SideNav extends BasePage {

    get collapseButton () {
        return $('[data-testid="vert-nav-collapse-button"]');
    }

    async clickCollapseButton () {
        await this.collapseButton.click();
    }

    get dashboardLink () {
        return $('[data-testid="vert-nav-dashboard"]');
    }

    async clickDashboardLink () {
        await this.dashboardLink.click();
    }

    get casesLink () {
        return $('[data-testid="vert-nav-cases"]');
    }

    async clickCasesLink () {
        await this.casesLink.click();
    }

    get clientsLink () {
        return $('[data-testid="vert-nav-clients-parties"]');
    }

    async clickClientsLink () {
        await this.clientsLink.click();
    }

    get templatesLink () {
        return $('[data-testid="vert-nav-templates"]');
    }

    async clickTemplatesLink () {
        await this.templatesLink.click();
    }

    get insightsLink () {
        return $('[data-testid="vert-nav-insights"]');
    }

    async clickInsightsLink () {
        await this.insightsLink.click();
    }

    async navLabels () {
        const labels = [];
        const links = await $$('[data-testid^="vert-nav-"]:not([data-testid="vert-nav-collapse-button"])');
        for (const link of links) {
            labels.push(await link.getText());
        }
        return labels;
    }

    get accountSettingsLink () {
        return $('[data-testid="vert-nav-account-settings"]');
    }

    async clickAccountSettingsLink () {
        await this.accountSettingsLink.click();
    }
}

export default new SideNav();
