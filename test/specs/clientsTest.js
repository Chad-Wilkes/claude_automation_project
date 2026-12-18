import { expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.js'
import SideNav from '../pageobjects/sideNav.js'
import ClientsPage from '../pageobjects/clients.js'
import {TEST_USER, TEST_PASS} from '../pageobjects/creds.js'

describe('Clients / 3rd Parties search', () => {
    it('should login with valid credentials and open the Clients page', async () => {
        await LoginPage.homePage()
        await LoginPage.login(TEST_USER, TEST_PASS)
        await SideNav.clickClientsLink()
        await expect(ClientsPage.searchInput).toBeExisting()
    })
})
