import { browser, expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.js'
import SideNav from '../pageobjects/sideNav.js'
import CasesPage from '../pageobjects/cases.js'
import {TEST_USER, TEST_PASS} from '../pageobjects/creds.js'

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
})
