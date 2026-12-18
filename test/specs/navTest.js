import { browser, expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.js'
import SideNav from '../pageobjects/sideNav.js'
import CasesPage from '../pageobjects/cases.js'
import {TEST_USER, TEST_PASS} from '../pageobjects/creds.js'

describe('Sidebar navigation', () => {
    it('should login with valid credentials', async () => {
        await LoginPage.homePage()
        await LoginPage.login(TEST_USER, TEST_PASS)
        await expect(SideNav.dashboardLink).toBeExisting()
    })

    it('MTQA-6715 should open the Cases page from the sidebar', async () => {
        await SideNav.clickCasesLink()
        await expect(browser).toHaveUrl(
            expect.stringContaining('/cases'))
        await expect(CasesPage.pageTitle).toBeExisting()
        await expect(CasesPage.searchInput).toBeExisting()
        await expect(CasesPage.createCaseButton).toBeExisting()
    })
})
