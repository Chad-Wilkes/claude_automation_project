import { expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.js'
import SideNav from '../pageobjects/sideNav.js'
import CasesPage from '../pageobjects/cases.js'
import {TEST_USER, TEST_PASS} from '../pageobjects/creds.js'

describe('Cases search and views', () => {
    it('should login with valid credentials and open the Cases page', async () => {
        await LoginPage.homePage()
        await LoginPage.login(TEST_USER, TEST_PASS)
        await SideNav.clickCasesLink()
        await expect(CasesPage.searchInput).toBeExisting()
    })
})
