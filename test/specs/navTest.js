import { expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.js'
import SideNav from '../pageobjects/sideNav.js'
import {TEST_USER, TEST_PASS} from '../pageobjects/creds.js'

describe('Sidebar navigation', () => {
    it('should login with valid credentials', async () => {
        await LoginPage.homePage()
        await LoginPage.login(TEST_USER, TEST_PASS)
        await expect(SideNav.dashboardLink).toBeExisting()
    })
})
