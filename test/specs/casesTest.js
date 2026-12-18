import { browser, expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.js'
import SideNav from '../pageobjects/sideNav.js'
import CasesPage from '../pageobjects/cases.js'
import {TEST_USER, TEST_PASS} from '../pageobjects/creds.js'

const CASE_NAME = 'Time traveling'
const NO_MATCH_TEXT = 'zzqx-no-match-9999'
const SPECIAL_HTML = '<b>test</b>'
const SPECIAL_SYMBOLS = '@#$%&'

describe('Cases search and views', () => {
    it('should login with valid credentials and open the Cases page', async () => {
        await browser.maximizeWindow()
        await LoginPage.homePage()
        await LoginPage.login(TEST_USER, TEST_PASS)
        await SideNav.clickCasesLink()
        await expect(CasesPage.searchInput).toBeExisting()
    })

    it('MTQA-6725 should show the Cases page controls and table column headers', async () => {
        await expect(CasesPage.pageTitle).toBeExisting()
        await expect(CasesPage.searchInput).toBeExisting()
        await expect(CasesPage.filtersButton).toHaveText(
            expect.stringContaining('Filters'))
        await expect(CasesPage.tableTab).toBeExisting()
        await expect(CasesPage.boardTab).toBeExisting()
        await expect(CasesPage.createCaseButton).toHaveText(
            expect.stringContaining('Create Case'))
        await expect(CasesPage.adminActionsButton).toBeExisting()
        await expect(CasesPage.adminActionsButton).toHaveText('')
        await expect(CasesPage.headerCell('Case')).toBeExisting()
        await expect(CasesPage.headerCell('Retained By')).toBeExisting()
        await expect(CasesPage.headerCell('Status')).toBeExisting()
    })

    it('MTQA-6726 should return a matching case when searching by name', async () => {
        await CasesPage.searchFor(CASE_NAME)
        await expect(CasesPage.firstCaseRow).toHaveText(
            expect.stringContaining(CASE_NAME))
        const rows = await CasesPage.tableRows
        for (let i = 1; i < rows.length; i++) {
            await expect(rows[i]).toHaveText(
                expect.stringContaining(CASE_NAME))
        }
        await CasesPage.clearSearch()
    })

    it('MTQA-6727 should show no case rows when nothing matches the search', async () => {
        await CasesPage.searchFor(NO_MATCH_TEXT)
        await expect(CasesPage.firstCaseRow).not.toBeExisting()
        await expect(CasesPage.errorExpect).not.toBeExisting()
        await CasesPage.clearSearch()
    })

    it('MTQA-6728 should switch from Table to Board and back', async () => {
        await expect(CasesPage.tableTab).toHaveAttribute(
            'aria-selected', 'true')
        await CasesPage.clickBoardTab()
        await expect(CasesPage.boardTab).toHaveAttribute(
            'aria-selected', 'true')
        await expect(CasesPage.board).toBeDisplayed()
        await expect(CasesPage.firstBoardColumn).toBeExisting()
        await expect(CasesPage.headerCell('Case')).not.toBeExisting()
        await expect(CasesPage.headerCell('Retained By')).not.toBeExisting()
        await expect(CasesPage.headerCell('Status')).not.toBeExisting()
        await CasesPage.clickTableTab()
        await expect(CasesPage.tableTab).toHaveAttribute(
            'aria-selected', 'true')
        await expect(CasesPage.board).not.toBeExisting()
        await expect(CasesPage.headerCell('Case')).toBeExisting()
        await expect(CasesPage.headerCell('Retained By')).toBeExisting()
        await expect(CasesPage.headerCell('Status')).toBeExisting()
    })

    it('MTQA-6729 should open and close the Filters panel', async () => {
        await expect(CasesPage.firstCaseRow).toBeExisting()
        const rowsBefore = (await CasesPage.tableRows).length
        await CasesPage.clickFiltersButton()
        await expect(CasesPage.filtersButton).toHaveAttribute(
            'aria-expanded', 'true')
        await expect(CasesPage.clearFiltersButton).toBeDisplayed()
        await expect(CasesPage.filterOptions).toBeElementsArrayOfSize({ gte: 1 })
        await browser.keys('Escape')
        await expect(CasesPage.clearFiltersButton).not.toBeExisting()
        await expect(CasesPage.filtersButton).toHaveAttribute(
            'aria-expanded', 'false')
        await expect(CasesPage.tableRows).toBeElementsArrayOfSize(rowsBefore)
    })

    it('MTQA-6739 should handle special characters in the search safely', async () => {
        await expect(CasesPage.firstCaseRow).toBeExisting()
        const rowsBefore = (await CasesPage.tableRows).length
        await CasesPage.searchFor(SPECIAL_HTML)
        await expect(CasesPage.errorExpect).not.toBeExisting()
        await expect(CasesPage.boldMarkupExpect).not.toBeExisting()
        await CasesPage.clearSearch()
        await CasesPage.searchFor(SPECIAL_SYMBOLS)
        await expect(CasesPage.errorExpect).not.toBeExisting()
        await CasesPage.clearSearch()
        await expect(CasesPage.tableRows).toBeElementsArrayOfSize(rowsBefore)
        await expect(CasesPage.searchInput).toHaveValue('')
    })

    it('MTQA-6740 should open and close the information help text', async () => {
        await expect(CasesPage.firstCaseRow).toBeExisting()
        const rowsBefore = (await CasesPage.tableRows).length
        await CasesPage.clickInformationButton()
        await expect(CasesPage.informationTextExpect).toBeDisplayed()
        await expect(CasesPage.informationTextExpect).toHaveText(
            expect.stringContaining('Search cases by case name or client name.'))
        await browser.keys('Escape')
        await expect(CasesPage.informationTextExpect).not.toBeExisting()
        await expect(CasesPage.tableRows).toBeElementsArrayOfSize(rowsBefore)
    })
})
