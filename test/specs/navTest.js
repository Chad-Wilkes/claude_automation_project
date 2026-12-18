import { browser, expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.js'
import SideNav from '../pageobjects/sideNav.js'
import CasesPage from '../pageobjects/cases.js'
import ClientsPage from '../pageobjects/clients.js'
import TemplatesPage from '../pageobjects/templates.js'
import InsightsPage from '../pageobjects/insights.js'
import DashboardPage from '../pageobjects/dashboard.js'
import AccountSettingsPage from '../pageobjects/accountSettings.js'
import {TEST_USER, TEST_PASS} from '../pageobjects/creds.js'

const NAV_LABELS = ['Dashboard', 'Cases', 'Recent Cases', 'Clients', 'Templates', 'Insights', 'Account Settings']

describe('Sidebar navigation', () => {
    it('should login with valid credentials', async () => {
        await browser.maximizeWindow()
        await LoginPage.homePage()
        await LoginPage.login(TEST_USER, TEST_PASS)
        await expect(SideNav.dashboardLink).toBeExisting()
    })

    it('MTQA-6715 should open the Cases page from the sidebar', async () => {
        await SideNav.clickCasesLink()
        await expect(browser).toHaveUrl(
            expect.stringMatching(/\/cases$/))
        await expect(CasesPage.pageTitle).toBeExisting()
        await expect(CasesPage.searchInput).toBeExisting()
        await expect(CasesPage.createCaseButton).toBeExisting()
    })

    it('MTQA-6716 should open the Clients / 3rd Parties page from the sidebar', async () => {
        await SideNav.clickClientsLink()
        await expect(browser).toHaveUrl(
            expect.stringContaining('/account/clientsParties'))
        await expect(ClientsPage.pageTitle).toBeExisting()
    })

    it('MTQA-6717 should open the Templates page from the sidebar', async () => {
        await SideNav.clickTemplatesLink()
        await expect(browser).toHaveUrl(
            expect.stringContaining('/templates'))
        await expect(TemplatesPage.pageTitle).toBeExisting()
        await expect(TemplatesPage.caseDataTypesTab).toBeExisting()
        await expect(TemplatesPage.caseDataTypesTab).toHaveText(
            expect.stringContaining('Case Data Types'))
        await expect(TemplatesPage.caseTemplatesTab).toBeExisting()
        await expect(TemplatesPage.caseTemplatesTab).toHaveText(
            expect.stringContaining('Case Templates'))
    })

    it('MTQA-6718 should open the Insights page from the sidebar', async () => {
        await SideNav.clickInsightsLink()
        await expect(browser).toHaveUrl(
            expect.stringContaining('/insights'))
        await expect(InsightsPage.pageTitle).toBeExisting()
        await expect(InsightsPage.caseOperationsTab).toBeExisting()
        await expect(InsightsPage.caseOperationsTab).toHaveText(
            expect.stringContaining('Case Operations'))
    })

    it('MTQA-6719 should collapse and expand the navigation', async () => {
        await expect(SideNav.collapseButton).toHaveAttribute(
            'aria-label', 'Collapse navigation')
        await SideNav.clickCollapseButton()
        await expect(SideNav.collapseButton).toHaveAttribute(
            'aria-label', 'Expand navigation')
        await expect(SideNav.casesLink).not.toHaveText(
            expect.stringContaining('Cases'))
        const collapsedLabels = await SideNav.navLabels()
        await expect(collapsedLabels.length).toBe(NAV_LABELS.length)
        await expect(collapsedLabels.join('')).toBe('')
        await SideNav.clickCollapseButton()
        await expect(SideNav.collapseButton).toHaveAttribute(
            'aria-label', 'Collapse navigation')
        await expect(SideNav.casesLink).toHaveText(
            expect.stringContaining('Cases'))
        const expandedLabels = await SideNav.navLabels()
        for (const label of NAV_LABELS) {
            await expect(expandedLabels).toContain(label)
        }
    })

    it('MTQA-6735 should open the Dashboard page from the sidebar', async () => {
        await SideNav.clickDashboardLink()
        await expect(browser).toHaveUrl('https://app.thecasework.com/')
        await expect(DashboardPage.pageTitle).toBeExisting()
        await expect(DashboardPage.searchInput).toBeExisting()
        await expect(DashboardPage.headerCell('Case')).toBeExisting()
        await expect(DashboardPage.headerCell('Case Type')).toBeExisting()
        await expect(DashboardPage.headerCell('Retained By')).toBeExisting()
        await expect(DashboardPage.headerCell('Status')).toBeExisting()
    })

    it('MTQA-6736 should open the Account Settings page from the sidebar', async () => {
        await SideNav.clickAccountSettingsLink()
        await expect(browser).toHaveUrl(
            expect.stringContaining('/account/settings'))
        await expect(AccountSettingsPage.errorExpect).not.toBeExisting()
        await expect(AccountSettingsPage.accountInfoTab).toBeExisting()
        await expect(AccountSettingsPage.accountInfoTab).toHaveText(
            expect.stringContaining('Account Info'))
        await expect(AccountSettingsPage.settingsTab).toBeExisting()
        await expect(AccountSettingsPage.caseDataTypesTab).toBeExisting()
        await expect(AccountSettingsPage.usersTab).toBeExisting()
        await expect(AccountSettingsPage.auditHistoryTab).toBeExisting()
    })
})
