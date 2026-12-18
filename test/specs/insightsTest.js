import { browser, expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.js'
import SideNav from '../pageobjects/sideNav.js'
import InsightsPage from '../pageobjects/insights.js'
import {TEST_USER, TEST_PASS} from '../pageobjects/creds.js'

const TILE_NAMES = ['Open Cases', 'New Cases', 'Completed', 'Closed']
const BILLABLE_TILE_NAMES = ['Billable Hours', 'Non-billable Hours', 'Time Leakage', 'Billable Utilization Rate']

describe('Insights', () => {
    it('should login with valid credentials and open the Insights page', async () => {
        await browser.maximizeWindow()
        await LoginPage.homePage()
        await LoginPage.login(TEST_USER, TEST_PASS)
        await SideNav.clickInsightsLink()
        await expect(InsightsPage.caseOperationsTab).toBeExisting()
    })

    it('MTQA-6730 should show Case Operations by default with the Cases Overview tiles', async () => {
        await SideNav.clickInsightsLink()
        await expect(InsightsPage.caseOperationsTab).toHaveAttribute(
            'aria-selected', 'true')
        await expect(InsightsPage.casesOverviewTitle).toBeExisting()
        for (const tileName of TILE_NAMES) {
            await expect(InsightsPage.tile(tileName)).toHaveText(
                expect.stringContaining(tileName))
            // stringMatching with ^\d+$ checks the value is only a number
            await expect(InsightsPage.tileValue(tileName)).toHaveText(
                expect.stringMatching(/^\d+$/))
        }
    })

    it('MTQA-6731 should switch to the Billables Insights tab', async () => {
        await InsightsPage.clickBillablesInsightsTab()
        await expect(InsightsPage.billablesInsightsTab).toHaveAttribute(
            'aria-selected', 'true')
        await expect(InsightsPage.caseOperationsTab).toHaveAttribute(
            'aria-selected', 'false')
        for (const tileName of BILLABLE_TILE_NAMES) {
            await expect(InsightsPage.tileTitle(tileName)).toBeDisplayed()
        }
        await expect(InsightsPage.casesOverviewTitle).not.toBeExisting()
        await expect(InsightsPage.errorExpect).not.toBeExisting()
        await InsightsPage.moveMouseAway()
        await InsightsPage.clickCaseOperationsTab()
        await expect(InsightsPage.caseOperationsTab).toHaveAttribute(
            'aria-selected', 'true')
    })

    it('MTQA-6732 should switch to the Financial Performance tab', async () => {
        await InsightsPage.clickFinancialPerformanceTab()
        await expect(InsightsPage.financialPerformanceTab).toHaveAttribute(
            'aria-selected', 'true')
        await expect(InsightsPage.financialSectionTitle).toBeDisplayed()
        await expect(InsightsPage.errorExpect).not.toBeExisting()
        await InsightsPage.moveMouseAway()
        await InsightsPage.clickCaseOperationsTab()
        await expect(InsightsPage.caseOperationsTab).toHaveAttribute(
            'aria-selected', 'true')
    })
})
