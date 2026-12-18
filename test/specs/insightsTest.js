import { browser, expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.js'
import SideNav from '../pageobjects/sideNav.js'
import InsightsPage from '../pageobjects/insights.js'
import {TEST_USER, TEST_PASS} from '../pageobjects/creds.js'

describe('Insights', () => {
    it('should login with valid credentials and open the Insights page', async () => {
        await browser.maximizeWindow()
        await LoginPage.homePage()
        await LoginPage.login(TEST_USER, TEST_PASS)
        await SideNav.clickInsightsLink()
        await expect(InsightsPage.caseOperationsTab).toBeExisting()
    })
})
