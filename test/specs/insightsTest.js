import { browser, expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.js'
import SideNav from '../pageobjects/sideNav.js'
import InsightsPage from '../pageobjects/insights.js'
import {TEST_USER, TEST_PASS} from '../pageobjects/creds.js'

const TILE_NAMES = ['Open Cases', 'New Cases', 'Completed', 'Closed']
const STATUS_NAMES = ['New', 'Active', 'Completed', 'Removed', 'Unknown']
const TIME_TILE_NAMES = ['Lead Time', 'Cycle Time']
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

    it('MTQA-6733 should show a Cases by Status total equal to the sum of its statuses', async () => {
        await expect(InsightsPage.totalCasesExpect).toBeDisplayed()
        const legend = (await InsightsPage.legendEntries()).join(', ')
        for (const statusName of STATUS_NAMES) {
            await expect(legend).toContain(` - ${statusName}`)
        }
        const counts = await InsightsPage.statusCounts()
        await expect(counts.length).toBeGreaterThan(0)
        let sum = 0
        for (const count of counts) {
            sum = sum + count
        }
        await expect(await InsightsPage.totalCases()).toBe(sum)
    })

    it('MTQA-6734 should hide and show the status legend with the Show Combined Statuses toggle', async () => {
        await expect(InsightsPage.combinedStatusesToggle).toBeDisplayed()
        const totalBefore = await InsightsPage.totalCases()
        await InsightsPage.clickCombinedStatusesToggle()
        await InsightsPage.waitForLegend(false)
        await expect((await InsightsPage.statusCounts()).length).toBe(0)
        await expect(await InsightsPage.totalCases()).toBe(totalBefore)
        await InsightsPage.clickCombinedStatusesToggle()
        await InsightsPage.waitForLegend(true)
        await expect((await InsightsPage.statusCounts()).length).toBeGreaterThan(0)
        await expect(await InsightsPage.totalCases()).toBe(totalBefore)
    })

    it('MTQA-6741 should show the Lead Time and Cycle Time tiles with a number and Avg Days', async () => {
        for (const tileName of TIME_TILE_NAMES) {
            await expect(InsightsPage.timeTile(tileName)).toBeDisplayed()
            await expect(InsightsPage.timeTile(tileName)).toHaveText(
                expect.stringMatching(/\d+(\.\d+)?\s+Avg Days/))
        }
    })

    it('MTQA-6742 should open and close the Filter By Case Type control without changing the total', async () => {
        const totalBefore = await InsightsPage.totalCases()
        await InsightsPage.clickCaseTypeFilter()
        await expect(InsightsPage.caseTypeFilter).toHaveAttribute(
            'aria-expanded', 'true')
        await expect(InsightsPage.allCaseTypesOption).toBeDisplayed()
        await expect(InsightsPage.caseTypeOptions).toBeElementsArrayOfSize({ gte: 2 })
        await browser.keys('Escape')
        await expect(InsightsPage.caseTypeFilter).toHaveAttribute(
            'aria-expanded', 'false')
        await expect(InsightsPage.caseTypeFilter).toHaveText(
            expect.stringContaining('All Case Types'))
        await expect(await InsightsPage.totalCases()).toBe(totalBefore)
    })
})
